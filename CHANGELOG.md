# Changelog

## v0.11 — consultor financeiro operacional (skill v0.6.0)

- Adiciona conciliação financeira familiar, orçamento e fluxo projetado, evitando duplicação de transferências, faturas e reembolsos.
- Formaliza política de carteira por horizonte, liquidez, capacidade de risco e limites de exposição; separa preço, qualidade e retorno esperado.
- Introduz revisão de tese, critérios de redução/saída, cenários de valuation, custos e tributos, alertas condicionados e exemplos sintéticos de validação.
- Preserva orientações da v0.5, usa fontes oficiais atuais e não promete lucro nem executa ordens.

## v0.10 — qualidade empresarial e diversificação por ETFs

- Atualizada a skill **Consultor Financeiro e de Investimentos** para a versão metodológica **v0.5**.
- Incorporados os seis pilares de qualidade empresarial: negócio, moat, lucratividade, geração de caixa, estrutura de capital, gestão/alocação de capital e horizonte de crescimento.
- Adicionado checklist de 12 perguntas para avaliar empresas, separando qualidade do negócio e preço pago.
- Incluídas diretrizes para avaliar moat, poder de precificação, owner earnings, capex de manutenção/crescimento, resiliência e margem de segurança.
- Adicionadas orientações para considerar ETFs como complemento de diversificação, com checagem de índice, concentração, sobreposição, custos, liquidez, domicílio, moeda e tributação.
- Reforçado que empresas, tickers, ETFs, taxas e dados do PDF são exemplos educacionais/históricos, não recomendações nem informações necessariamente atuais.

## v0.9 — protocolo de pesquisa e acompanhamento de RIs

- Evoluída a skill **Consultor Financeiro e de Investimentos** para a versão metodológica **v0.4**.
- Definida hierarquia explícita de fontes para análises de ações, FIIs e demais ativos: RI/documentos oficiais e reguladores em primeiro lugar; Fundamentus e AUVP Analítica como principais agregadores; Investidor10 como conferência complementar.
- Adicionada conferência cruzada obrigatória entre Fundamentus e AUVP Analítica para métricas relevantes, com validação em RI/documento oficial quando houver divergência material.
- Selos, rankings e classificações da AUVP Analítica passam a ser tratados como insumo de triagem e investigação, nunca como ordem automática de compra ou venda.
- Adicionado protocolo obrigatório de leitura de RI para ações e FIIs, cobrindo resultados, guidance, dívida, margens, capex, contratos, vacância, inadimplência, emissões, riscos e estratégia.
- Toda análise relevante passa a incluir resumo do estado do negócio, o que melhorou/piorou, motores de crescimento/renda, riscos, perspectivas, mudanças de tese e o que monitorar no próximo resultado.
- Projeções devem distinguir guidance oficial, consenso de mercado, estimativa do Consultor e cenário hipotético.
- Convicção alta passa a exigir pesquisa atualizada em fontes primárias quando disponíveis.

## v0.8 — learning system and development workflow

- Criada a skill **Learning Curator** para transformar incidentes e bugs investigados em conhecimento reutilizável sem promover hipóteses a fatos.
- Criada a base `knowledge/lessons-learned/` com template versionado e separação entre `verification`, `confidence`, `lifecycle` e `solution_status`.
- Criada a documentação `knowledge/projects/README.md` para conhecimento específico de cada sistema.
- Registrada a primeira lição real da Athena sobre permissões efetivas de diretórios de Skills.
- Criada a skill **Development Workflow** para orquestrar implementação, Code Review, QA e Learning Curator.
- O workflow consome os vereditos atuais do Reviewer (`Aprovar`, `Aprovar com observações`, `Solicitar alterações`, `Bloquear`) e do QA (`Aprovado`, `Aprovado com ressalvas`, `Reprovado`, `Bloqueado`).
- Reviewer permanece read-only; QA respeita isolamento para testes mutantes e evidência dinâmica.
- Adicionado limite de três ciclos sem convergência antes de escalar para decisão humana.
- Estados finais do workflow: `READY FOR HUMAN APPROVAL`, `READY WITH RESERVATIONS`, `CHANGES REQUIRED` e `BLOCKED`.
- O **Professor de Programação** permanece fora dos gates automáticos e entra sob demanda para transformar o trabalho real em aprendizado.
- A conclusão do workflow não autoriza automaticamente merge, deploy ou ações destrutivas.

## v0.7 — QA e Code Review com gates e isolamento

- Revisadas as skills **QA Universal** e **Code Reviewer Universal** para a versão 0.2.0.
- Corrigido o frontmatter para manter `version` e `author` dentro de `metadata`.
- Adicionados metadados `agents/openai.yaml` para descoberta e interface no Codex.
- QA agora exige ambiente descartável para testes mutantes, evidência mínima, gates objetivos e critérios claros de veredito.
- Adicionada referência progressiva para testes web/Docker, incluindo exposição de dados, concorrência, healthcheck e persistência.
- Code Reviewer agora diferencia diff de snapshot, aplica gate anti-falso-positivo, usa prioridades P0-P3 e permanece estritamente read-only.
- Endurecidos os templates de agentes Codex e corrigido o caminho pessoal de skills para `~/.codex/skills`.

## v0.6 — curadoria persistente de e-mails

- Adicionada a skill **Curadoria de E-mail** para aprender regras confirmadas de prioridade e aplicá-las aos resumos diários de Gmail e Outlook.
- Adicionado armazenamento local auditável, fora do Git, com permissões restritas e sem conteúdo integral de mensagens ou credenciais.
- Adicionados critérios para urgentes, importantes, informativos, suspeitos e resultados parciais quando uma conta falhar.
- Preparado o carregamento pela Athena diretamente de `skills/curadoria-email` usando `skills.external_dirs`.

## v0.5 — compatibilidade Agent Skills, Codex e Athena

- Adicionado frontmatter compatível com o padrão Agent Skills às skills **Contador Empresarial**, **Code Reviewer Universal**, **QA Universal** e **Professor de Programação**.
- Adicionados metadados Hermes para facilitar descoberta e categorização na Athena.
- Criada documentação de integração com **Codex**, mantendo `skills/*/SKILL.md` como fonte oficial e usando `AGENTS.md` apenas para regras específicas de cada projeto.
- Criados templates de subagentes Codex para **Code Reviewer** e **QA**, seguindo o esquema oficial de agentes personalizados em TOML.
- Criada documentação de integração com **Athena/Hermes Agent** usando `skills.external_dirs`, permitindo consumir diretamente a mesma árvore de skills do repositório.
- Definida preferência por montar o repositório compartilhado como somente leitura na Athena para evitar alterações acidentais da fonte versionada.

## v0.4 — agentes universais e contador empresarial

- Criada a skill **Contador Empresarial** para tributação, fiscal, MEI/Simples, contabilidade gerencial, planejamento tributário lícito, auditoria e integração com os projetos de hamburgueria e perfumaria.
- Criada a skill **Code Reviewer Universal** para revisar código de qualquer projeto, com foco em bugs, regressões, segurança, dados, arquitetura e testes ausentes.
- Criada a skill **QA Universal** para testes funcionais, regressão, casos-limite, permissões, dados e registro reproduzível de bugs.
- Criada a skill **Professor de Programação** para ensinar programação a partir dos projetos reais do usuário, com explicações em camadas, debugging didático e exercícios práticos.
- Atualizado o README para registrar os agentes/skills ativos e incluir o projeto de perfumaria.

## v0.3 — base integrada

- Consolidada a metodologia original do Consultor de Investimentos.
- Incorporados princípios de organização financeira das anotações do curso de Nathalia Arcuri.
- Incorporados fundamentos de matemática financeira.
- Incorporadas diretrizes de renda fixa, reserva de emergência, marcação a mercado, LCI/LCA/CDB e laddering.
- Reforçada a metodologia de análise de FIIs.
- Mantido o módulo de Ações e Negócios como pendente de aprofundamento.
- Definida hierarquia para decisões entre dívidas, reserva, metas e investimentos.
- Definida exigência de verificar regras tributárias e regulatórias em fontes oficiais atuais.
- Definidos formatos de análise, notas, convicção, tese e impacto na carteira.

## Próximas evoluções

- Ações e Negócios.
- CRI/CRA diretos.
- Debêntures e FI-Infra.
- LCI/LCA avançado.
- ETFs e exposição internacional.
- Tributação por classe de ativo.
- Especializações do Contador Empresarial para emissão fiscal por município/UF conforme os negócios evoluírem.
- Checklists específicos de Code Review e QA por stack/projeto.
- Trilha prática do Professor de Programação por projeto.
- Adapters específicos do `development-workflow` para Athena, Codex e ChatGPT conforme necessário.
