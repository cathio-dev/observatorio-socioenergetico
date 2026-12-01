# Relatório analítico — versão consolidada

**Observatório de Vulnerabilidade Socioenergética de Salvador**  
**Recorte principal:** Beiru / Tancredo Neves (`2927408018`) e Pernambués (`2927408117`)  
**Referência principal:** Censo Demográfico 2022 (IBGE), complementado por IVS Municipal (IPEA, 2000/2010) e Anuário Estatístico de Energia Elétrica (EPE, Bahia, 2011–2025)

## Síntese

O Censo 2022 registra 38.329 moradores em Beiru / Tancredo Neves e 52.564 em Pernambués. Pernambués tem 14.235 residentes a mais; Beiru / Tancredo Neves, apesar da população menor, tem maior densidade média porque sua área oficial é menor. Os indicadores agregados de água pela rede geral, esgoto em rede geral/pluvial, pavimentação e iluminação pública são altos nos dois bairros. O entorno mostra presença de calçadas em cerca de 39% das faces ponderadas por domicílios e ausência de árvores em 65% a 74% delas.

Essas estatísticas ajudam a orientar perguntas sobre calor, habitabilidade e serviços urbanos. Não permitem afirmar que uma família específica enfrenta pobreza energética: o Censo não traz gasto de energia em proporção à renda, interrupções vividas, conforto térmico ou estratégias de restrição de consumo.

## Comparação dos bairros

| Indicador | Beiru / Tancredo Neves | Pernambués | Leitura possível |
|---|---:|---:|---|
| População residente | 38.329 | 52.564 | Pernambués registra 14.235 pessoas a mais (37,1% acima de Beiru / TN). |
| Área oficial | 1,636 km² | 3,207 km² | O recorte do Beiru / TN é menor. |
| Densidade populacional | 23.426 pessoas/km² | 16.388 pessoas/km² | A média do Beiru / TN é 42,9% maior; não descreve concentração dentro do bairro. |
| Domicílios particulares ocupados | 15.458 | 21.568 | Pernambués tem mais unidades ocupadas em termos absolutos. |
| Moradores por domicílio ocupado (média IBGE) | 2,5 | 2,4 | Valores agregados próximos; não mostram superlotação por domicílio. |
| Rendimento médio nominal mensal do responsável com rendimento | R$ 2.035,87 | R$ 2.316,25 | Valor médio maior em Pernambués; não é renda per capita nem mede capacidade de pagar energia. |
| Rendimento mediano nominal mensal do responsável com rendimento | R$ 1.212,00 | R$ 1.212,00 | A mediana coincide; valores são nominais de 2022. |
| DPO com água pela rede geral | 99,82% | 99,74% | Cobertura observada semelhante; não mede continuidade nem qualidade da água. |
| DPO com esgoto em rede geral/pluvial | 97,98% | 98,45% | Percentuais próximos; não abrangem toda a qualidade sanitária da moradia. |
| DPO com coleta por serviço de limpeza | 97,33% | 95,44% | Conta coleta no domicílio e em caçamba; a categoria e o denominador estão documentados no ETL. |
| Domicílios sem banheiro ou sanitário | 0,00% | 0,00% | A tabela agregada não registrou casos nessa categoria; não é um diagnóstico de outras condições sanitárias. |
| Face com iluminação pública | 96,51% | 98,51% | Mede a presença reportada no entorno; não mede iluminação dentro da residência nem continuidade elétrica. |
| Face com calçada | 39,46% | 38,57% | A presença de calçada é minoritária no agregado ponderado por domicílios. |
| Face sem árvores | 74,37% | 65,07% | Indica baixa arborização do entorno reportado; não substitui medição de temperatura ou sombra. |

Os percentuais de água, esgoto, coleta e ausência de banheiro usam como denominador `V00001`, domicílios particulares permanentes ocupados. As medidas de entorno usam `V05000`, o total de domicílios particulares permanentes ocupados considerado na tabela de entorno. As fórmulas e os códigos estão em `docs/fontes-e-indicadores.md` e `etl/prepare_census.py`.

## Contexto estadual e municipal

- **EPE, Bahia:** o consumo residencial observado foi 5.367,10 GWh em 2011 e 8.048,81 GWh em 2025. A série sobe 50,0% entre esses anos, com oscilação no percurso e queda de 1,4% de 2024 para 2025. São valores estaduais, não dos bairros.
- **IPEA, Salvador município:** o IVS geral publicado foi 0,449 em 2000 e 0,350 em 2010. As dimensões também recuaram nesse intervalo. É uma referência histórica de escala municipal e não mede Beiru / TN ou Pernambués no Censo 2022.

## Respostas ao desafio analítico obrigatório

1. **Qual é o perfil demográfico de Beiru / Tancredo Neves e Pernambués?**  
   No Censo 2022 (IBGE), Beiru / Tancredo Neves soma **38.329 moradores** em **1,636 km²**, enquanto Pernambués registra **52.564 moradores** em **3,207 km²** (37,1% mais habitantes). Apesar de menos populoso, Beiru / Tancredo Neves apresenta densidade média **42,9% maior** (**23.426** vs. **16.388 pessoas/km²**). A média de moradores por domicílio ocupado é próxima nos dois bairros (**2,5** vs. **2,4**).

2. **Como se distribuem os indicadores de rendimento?**  
   O rendimento nominal médio mensal do responsável com rendimento em 2022 é de **R$ 2.035,87** em Beiru / Tancredo Neves e **R$ 2.316,25** em Pernambués (diferença de R$ 280,38). Já o rendimento **mediano** é idêntico nos dois territórios: **R$ 1.212,00** (equivalente ao salário mínimo vigente em 2022), indicando concentração de responsáveis em faixas de menor renda em ambos os bairros. Ressalva: não representa renda per capita nem inclui responsáveis sem rendimento.

3. **Quais condições habitacionais podem representar vulnerabilidade?**  
   Os agregados censitários mostram alta cobertura nominal de água pela rede geral (**99,82%** e **99,74%**), esgoto na rede geral/pluvial (**97,98%** e **98,45%**) e coleta de lixo (**97,33%** e **95,44%**), além de 0,00% na categoria sem banheiro/sanitário. A potencial vulnerabilidade habitacional aparece principalmente na **alta densidade populacional** (sobretudo em Beiru / Tancredo Neves) e na ausência de dados censitários sobre qualidade construtiva, ventilação, irregularidade do abastecimento ou desigualdades internas por setor censitário.

4. **Quais diferenças existem na infraestrutura urbana?**  
   Pavimentação e iluminação pública na face do domicílio superam 96% nos dois bairros (iluminação pública: **96,51%** em Beiru / TN e **98,51%** em Pernambués). Os principais gargalos estão na **baixa presença de calçadas** (**39,46%** e **38,57%**) e na **alta proporção de faces sem árvores** — **74,37%** em Beiru / Tancredo Neves contra **65,07%** em Pernambués (diferença de **9,3 pontos percentuais**), apontando menor sombreamento urbano sobretudo em Beiru / Tancredo Neves.

5. **Quais indicadores permitem discutir riscos de vulnerabilidade energética?**  
   Nenhum indicador publicado no Censo 2022 mede pobreza energética diretamente, mas a combinação de **rendimento mediano próximo a 1 salário mínimo** (`income_median`), **alta densidade urbana** (`population_density`), **baixa arborização de entorno** (`urban_no_trees_share`) e **cobertura de iluminação pública** (`urban_lighting_share`) permite levantar hipóteses fundamentadas sobre exposição ao calor urbano e possível pressão orçamentária para climatização e serviços elétricos — sempre classificados como sinais indiretos, nunca como diagnóstico conclusivo.

6. **Como os dados energéticos da Bahia contextualizam os territórios?**  
   Segundo a EPE (Tabela 4.17, Anuário 2026), o consumo residencial de eletricidade na Bahia cresceu **50,0%** entre 2011 (**5.367,10 GWh**) e 2025 (**8.048,81 GWh**), acompanhando a expansão da base de consumidores residenciais no estado. Essa série oferece o pano de fundo macroeconômico e de demanda elétrica estadual, sem jamais ser desagregada ou atribuída aos dois bairros. Complementarmente, o IVS municipal de Salvador (IPEA) caiu de **0,449** (2000) para **0,350** (2010), servindo apenas como referência histórica municipal.

7. **Que informações adicionais seriam necessárias para medir vulnerabilidade energética familiar diretamente?**  
   Seriam necessários microdados ou pesquisa domiciliar específica contemplando: comprometimento da renda familiar com a conta de energia elétrica; inadimplência, cortes e frequência/duração de interrupções no fornecimento; posse e eficiência energética de eletrodomésticos; condições térmicas internas e ventilação das moradias; acesso à Tarifa Social de Energia Elétrica (TSEE); e estratégias de restrição forçada de consumo.

8. **Que intervenções poderiam ser priorizadas, considerando evidências e limitações?**  
   Com base estritamente no que os dados sustentam, as ações prioritárias de menor risco metodológico incluem: (a) **levantamento domiciliar e por setor censitário** para localizar bolsões intrabairro de maior vulnerabilidade; (b) **arborização urbana e requalificação de calçadas**, priorizando microáreas de Beiru / Tancredo Neves e Pernambués com maior déficit de cobertura vegetal (65% a 74% sem árvores); e (c) **busca ativa para inscrição na Tarifa Social e programas de eficiência energética** (troca de geladeiras e lâmpadas), condicionados à validação prévia das condições reais das famílias em campo.

## O que é possível concluir

1. A diferença populacional e de densidade é clara, mas densidade média sozinha não descreve as condições internas do território.
2. Os indicadores agregados de água, esgoto, coleta, pavimentação e iluminação pública não apontam grande distância entre os bairros. Eles não comprovam regularidade, qualidade ou custo acessível.
3. A baixa cobertura relativa de calçadas e a proporção de faces sem árvores justificam investigar mobilidade a pé, sombra e exposição ao calor, sem tratar esses indicadores como medição direta de desconforto térmico.
4. Os valores de rendimento são médias/medianas dos responsáveis que recebem rendimento; sem despesas com eletricidade ou renda familiar completa, não é possível estimar comprometimento do orçamento.
5. As séries do IPEA e da EPE contextualizam município e estado, respectivamente. Nenhuma delas é distribuída pelos bairros.

## Próxima evidência necessária

Para medir vulnerabilidade energética domiciliar, a equipe precisaria de dados ou pesquisa sobre: despesa de energia e renda do domicílio; atrasos e interrupções; acesso e estado de equipamentos; ventilação e temperatura interna; restrição voluntária ou forçada do consumo; e percepção de conforto e segurança. Uma pesquisa amostral por bairro, protegendo informações pessoais, seria um complemento direto ao Censo.

Como hipóteses de planejamento, os resultados podem justificar investigar eficiência de equipamentos, estratégias de conforto térmico e cobertura vegetal em microáreas priorizadas. A priorização deve vir depois de medições locais e escuta dos moradores, não de um diagnóstico conclusivo produzido pelos dados atuais.

## Fontes primárias

- IBGE, [agregados por bairro do Censo 2022](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios/Agregados_por_Bairro_csv/).
- IBGE, [rendimento do responsável](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios_Rendimento_do_Responsavel/).
- IBGE, [características urbanísticas do entorno](https://ftp.ibge.gov.br/Censos/Censo_Demografico_2022/Agregados_por_Setores_Censitarios_Caracteristicas_urbanisticas_do_entorno_dos_domicilios/).
- IPEA, [Base IVS Municipal](https://www.ipea.gov.br/redeipea/images/excel/dados-ivs-municipal.zip).
- EPE, [Anuário Estatístico de Energia Elétrica](https://www.epe.gov.br/pt/publicacoes-dados-abertos/publicacoes/anuario-estatistico-de-energia-eletrica).
