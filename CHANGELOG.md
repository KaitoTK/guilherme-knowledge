# Changelog

## v0.7 — development workflow

- Criada a skill **Development Workflow** para orquestrar implementação, Code Review, QA e Learning Curator.
- Definidos gates explícitos de qualidade para impedir que código apenas escrito seja tratado como concluído.
- Definida preferência por Reviewer e QA em contextos independentes do implementador quando a plataforma suportar subagentes.
- Definido ciclo de correção com nova revisão e regressão proporcional ao risco.
- Adicionado limite de três ciclos de correção sem convergência antes de escalar para decisão humana.
- Definido relatório final com estados `READY FOR HUMAN APPROVAL`, `READY WITH RESERVATIONS`, `CHANGES REQUIRED` e `BLOCKED`.
- Mantido o **Professor de Programação** fora dos gates automáticos; ele entra sob demanda para transformar mudanças, bugs e testes em aprendizado.
- A conclusão do workflow não autoriza automaticamente merge, deploy ou ações destrutivas.

## v0.6 — learning system and lessons learned

- Criada a skill **Learning Curator** para transformar incidentes e bugs resolvidos em conhecimento reutilizável sem promover hipóteses a fatos.
- Criada a base `knowledge/lessons-learned/` como memória técnica versionada separada das skills.
- Adicionado `TEMPLATE.md` com estrutura padrão para sintoma, evidência, causa, diagnóstico, solução, validação, prevenção e aplicabilidade.
- Separados os metadados de `verification`, `confidence`, `lifecycle` e `solution_status` para não confundir certeza, validade temporal e validação da correção.
- Definida separação entre **Skills** (como trabalhar), **Lessons Learned** (o que foi aprendido) e **Project Knowledge** (conhecimento específico de cada sistema).
- Criada a documentação `knowledge/projects/README.md`, deixando explícito que estruturas específicas de projeto só devem existir quando houver conteúdo real.
- Registrada a primeira lição real da Athena sobre permissões efetivas de diretórios de Skills bloquearem atualizações do processo não-root.
- A primeira lição foi generalizada para não tratar ownership `root` isoladamente como causa suficiente e passou a distinguir causa confirmada de solução apenas recomendada.
- Mantida a regra de que uma ocorrência isolada não deve alterar automaticamente uma Skill global; mudanças metodológicas devem ser explícitas e versionadas.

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
- Criar adapters/orientações específicas do `development-workflow` para Athena, Codex e ChatGPT conforme necessário.
