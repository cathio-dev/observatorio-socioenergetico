import { readFile } from 'node:fs/promises'
import process from 'node:process'

const SEED_URL = new URL('../src/data/seed.json', import.meta.url)

const ALLOWED_DIMENSIONS = new Set([
  'demográfica',
  'econômica',
  'social',
  'habitacional',
  'urbana',
  'energética',
  'socioenergética',
])

const ALLOWED_CLASSIFICATIONS = new Set([
  'observado',
  'derivado',
  'proxy',
])

const ALLOWED_GEOGRAPHIES = new Set([
  'bairro',
  'município',
  'estado',
  'país',
  'setor censitário',
])

const NEIGHBORHOOD_CODES = new Set(['2927408018', '2927408117'])

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidHttpUrl(value) {
  if (!isNonEmptyString(value)) return false
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

async function main() {
  let dataset
  try {
    const content = await readFile(SEED_URL, 'utf8')
    dataset = JSON.parse(content)
  } catch (err) {
    console.error(`[ERRO] Falha ao ler src/data/seed.json: ${err.message}`)
    process.exit(1)
  }

  const errors = []

  if (!Array.isArray(dataset?.territories) || dataset.territories.length === 0) {
    errors.push('Lista "territories" ausente ou vazia.')
  }
  if (!Array.isArray(dataset?.observations) || dataset.observations.length === 0) {
    errors.push('Lista "observations" ausente ou vazia.')
  }
  if (errors.length > 0) {
    for (const err of errors) console.error(`  - ${err}`)
    process.exit(1)
  }

  // 1. Validar territórios e construir mapa de referência
  const territoriesByCode = new Map()
  for (const [idx, t] of dataset.territories.entries()) {
    const ctx = `Território #${idx} (${t?.code ?? 'sem_codigo'})`
    if (!isNonEmptyString(t?.code)) errors.push(`${ctx}: "code" obrigatório ausente.`)
    if (!isNonEmptyString(t?.name)) errors.push(`${ctx}: "name" obrigatório ausente.`)
    if (!isNonEmptyString(t?.parent)) errors.push(`${ctx}: "parent" obrigatório ausente.`)
    if (!ALLOWED_GEOGRAPHIES.has(t?.geography_level)) {
      errors.push(`${ctx}: "geography_level" inválido ("${t?.geography_level}").`)
    }
    if (t?.geography_level === 'bairro' && (typeof t?.area_km2 !== 'number' || !Number.isFinite(t.area_km2) || t.area_km2 <= 0)) {
      errors.push(`${ctx}: território de bairro exige "area_km2" numérico positivo.`)
    }
    if (isNonEmptyString(t?.code)) {
      if (territoriesByCode.has(t.code)) {
        errors.push(`${ctx}: código de território duplicado ("${t.code}").`)
      }
      territoriesByCode.set(t.code, t)
    }
  }

  // 2. Validar observações
  const seenKeys = new Set()
  const indicatorMeta = new Map()
  const valuesByTerritoryYear = new Map()

  for (const [idx, obs] of dataset.observations.entries()) {
    const ctx = `Observação #${idx} (${obs?.indicator_code ?? 'sem_indicador'} | ${obs?.territory_code ?? 'sem_territorio'} | ${obs?.year ?? 'sem_ano'})`

    // Metadados obrigatórios
    const requiredStrings = [
      'territory_code',
      'indicator_code',
      'indicator_name',
      'unit',
      'dimension',
      'source_code',
      'source',
      'classification',
      'definition',
      'geography',
      'limitations',
    ]
    for (const field of requiredStrings) {
      if (!isNonEmptyString(obs?.[field])) {
        errors.push(`${ctx}: metadado obrigatório "${field}" ausente ou vazio.`)
      }
    }
    if (!isValidHttpUrl(obs?.source_url)) {
      errors.push(`${ctx}: "source_url" inválido ("${obs?.source_url}").`)
    }
    if (!Number.isInteger(obs?.year) || obs.year < 1990 || obs.year > 2030) {
      errors.push(`${ctx}: "year" inválido (${obs?.year}).`)
    }

    // Valores finitos e faixas coerentes
    if (typeof obs?.value !== 'number' || !Number.isFinite(obs.value)) {
      errors.push(`${ctx}: "value" deve ser um número finito (recebido: ${obs?.value}).`)
    } else {
      if (obs.value < 0) {
        errors.push(`${ctx}: "value" negativo inesperado (${obs.value}).`)
      }
      if (obs.unit === '%' && (obs.value < 0 || obs.value > 100)) {
        errors.push(`${ctx}: percentual fora do intervalo [0, 100] (${obs.value}).`)
      }
      if (obs.unit === 'índice (0–1)' && (obs.value < 0 || obs.value > 1)) {
        errors.push(`${ctx}: índice fora do intervalo [0, 1] (${obs.value}).`)
      }
    }

    // Dimensão e classificação válidas
    if (!ALLOWED_DIMENSIONS.has(obs?.dimension)) {
      errors.push(`${ctx}: "dimension" inválida ("${obs?.dimension}").`)
    }
    if (!ALLOWED_CLASSIFICATIONS.has(obs?.classification)) {
      errors.push(`${ctx}: "classification" inválida ("${obs?.classification}").`)
    }

    // Consistência de metadados por indicator_code
    if (isNonEmptyString(obs?.indicator_code)) {
      const prev = indicatorMeta.get(obs.indicator_code)
      if (!prev) {
        indicatorMeta.set(obs.indicator_code, {
          dimension: obs.dimension,
          classification: obs.classification,
          unit: obs.unit,
          indicator_name: obs.indicator_name,
        })
      } else {
        if (prev.dimension !== obs.dimension) {
          errors.push(`${ctx}: dimensão inconsistente para "${obs.indicator_code}" ("${obs.dimension}" vs "${prev.dimension}").`)
        }
        if (prev.classification !== obs.classification) {
          errors.push(`${ctx}: classificação inconsistente para "${obs.indicator_code}" ("${obs.classification}" vs "${prev.classification}").`)
        }
        if (prev.unit !== obs.unit) {
          errors.push(`${ctx}: unidade inconsistente para "${obs.indicator_code}" ("${obs.unit}" vs "${prev.unit}").`)
        }
      }
    }

    // Ausência de duplicatas (chave única da tabela observations no Supabase)
    const compositeKey = `${obs?.territory_code}::${obs?.indicator_code}::${obs?.source_code}::${obs?.year}`
    if (seenKeys.has(compositeKey)) {
      errors.push(`${ctx}: registro duplicado para chave (${compositeKey}).`)
    }
    seenKeys.add(compositeKey)

    // Fórmula obrigatória para indicadores derivados e justificativa para proxy
    if (obs?.classification === 'derivado') {
      const hasFormula = isNonEmptyString(obs?.definition) && (obs.definition.includes('Fórmula:') || obs.definition.includes('/'))
      if (!hasFormula) {
        errors.push(`${ctx}: indicador "derivado" exige fórmula explícita em "definition".`)
      }
    }
    if (obs?.classification === 'proxy' && !isNonEmptyString(obs?.limitations)) {
      errors.push(`${ctx}: indicador "proxy" exige limitações/justificativa documentadas.`)
    }

    // Escala geográfica correta
    if (!ALLOWED_GEOGRAPHIES.has(obs?.geography)) {
      errors.push(`${ctx}: "geography" inválida ("${obs?.geography}").`)
    }
    const territory = territoriesByCode.get(obs?.territory_code)
    if (!territory) {
      errors.push(`${ctx}: "territory_code" não cadastrado em "territories" ("${obs?.territory_code}").`)
    } else if (territory.geography_level !== obs?.geography) {
      errors.push(`${ctx}: "geography" ("${obs?.geography}") diverge de "geography_level" do território ("${territory.geography_level}").`)
    }

    if (String(obs?.source_code ?? '').startsWith('epe_') && (obs?.geography !== 'estado' || obs?.territory_code !== 'BA')) {
      errors.push(`${ctx}: dados da EPE devem ter escala "estado" e territory_code "BA".`)
    }
    if (String(obs?.source_code ?? '').startsWith('ipea_') && (obs?.geography !== 'município' || obs?.territory_code !== '2927408')) {
      errors.push(`${ctx}: dados do IPEA devem ter escala "município" e territory_code "2927408".`)
    }
    if (String(obs?.source_code ?? '').startsWith('ibge_censo_') && (obs?.geography !== 'bairro' || !NEIGHBORHOOD_CODES.has(obs?.territory_code))) {
      errors.push(`${ctx}: dados censitários por bairro devem ter escala "bairro" e código de bairro alvo.`)
    }

    const groupKey = `${obs?.territory_code}::${obs?.year}`
    if (!valuesByTerritoryYear.has(groupKey)) valuesByTerritoryYear.set(groupKey, new Map())
    valuesByTerritoryYear.get(groupKey).set(obs?.indicator_code, { value: obs?.value, ctx })
  }

  // 3. Checagem aritmética de indicador derivado reproduzível a partir do próprio snapshot
  for (const [groupKey, map] of valuesByTerritoryYear.entries()) {
    const [territoryCode] = groupKey.split('::')
    const territory = territoriesByCode.get(territoryCode)
    const pop = map.get('population')?.value
    const density = map.get('population_density')
    if (density && typeof pop === 'number' && typeof territory?.area_km2 === 'number' && territory.area_km2 > 0) {
      const expected = Math.round((pop / territory.area_km2) * 10) / 10
      if (Math.abs(density.value - expected) > 0.1) {
        errors.push(`${density.ctx}: valor (${density.value}) diverge da fórmula population / area_km2 (${expected}).`)
      }
    }
  }

  if (errors.length > 0) {
    console.error(`\n[FALHA NA VALIDAÇÃO] ${errors.length} erro(s) encontrado(s):\n`)
    for (const err of errors) console.error(`  - ${err}`)
    process.exit(1)
  }

  console.log(`[OK] Snapshot validado com sucesso (${dataset.territories.length} territórios, ${dataset.observations.length} observações).`)
}

main()