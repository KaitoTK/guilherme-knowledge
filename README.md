# guilherme-knowledge

Repositório privado de conhecimento pessoal e diretrizes reutilizáveis para **ChatGPT, Athena, Codex e Obsidian**.

## Objetivo

Este repositório funciona como a **fonte persistente e versionada** das skills, metodologias, notas estruturadas, decisões e lições aprendidas que devem ser reutilizadas pelos assistentes.

A regra é simples: quando existir uma skill aqui, este repositório é a **fonte oficial** dela. Mudanças importantes devem ser registradas no `CHANGELOG.md`.

## Estrutura

```text
skills/
  consultor-financeiro/
    SKILL.md
  contador-empresarial/
    SKILL.md
  code-reviewer/
    SKILL.md
  qa/
    SKILL.md
  professor-programacao/
    SKILL.md
  curadoria-email/
    SKILL.md
    scripts/preferences.py
  learning-curator/
    SKILL.md
  development-workflow/
    SKILL.md

knowledge/
  lessons-learned/
    README.md
    TEMPLATE.md
  projects/
    README.md
    <projeto>/
      architecture/
      decisions/
      lessons/
      operations/

financas/
  README.md
  carteira/
  organizacao-financeira/
  matematica-financeira/
  renda-fixa/
  fiis/
  acoes/

projetos/
  athena/
  oxson/
  hamburgueria/
  perfumaria/

CHANGELOG.md
```

## Agentes / Skills ativas

- **Consultor Financeiro e de Investimentos** — organização financeira, investimentos, carteira, reserva, dívidas e decisões patrimoniais.
- **Contador Empresarial** — tributação, fiscal, MEI/Simples, contabilidade gerencial, planejamento tributário lícito, hamburgueria e perfumaria.
- **Code Reviewer Universal** — revisão defect-first e read-only de diffs, branches, PRs e snapshots.
- **QA Universal** — validação funcional, regressão e release gates com evidência e segurança operacional.
- **Professor de Programação** — ensino prático usando os projetos reais como laboratório.
- **Curadoria de E-mail** — aprende preferências persistentes e classifica os resumos diários de Gmail e Outlook.
- **Learning Curator** — transforma problemas investigados em conhecimento reutilizável sem promover hipótese a fato.
- **Development Workflow** — orquestra implementação, Code Review, QA e curadoria de aprendizado com gates explícitos.

## Modelo de conhecimento

### Skills
Definem **como trabalhar** e permanecem relativamente estáveis e versionadas.

### Lessons Learned
Registram **o que aprendemos com problemas reais**, separando evidência, confiança, ciclo de vida e validação da solução.

### Project Knowledge
Registra conhecimento específico de um projeto, como arquitetura, decisões, operações e lições locais.

Uma falha isolada não modifica automaticamente uma Skill:

```text
erro real -> investigação -> evidência -> Learning Curator -> Lesson Learned -> recorrência/padrão -> proposta explícita de mudança na Skill
```

## Fluxo de desenvolvimento

Quando `development-workflow` for solicitado:

```text
entender -> implementar -> Code Review -> corrigir -> QA -> regressão/correção -> Learning Curator -> aprovação humana
```

O Professor fica fora dos gates automáticos e entra quando o objetivo for aprendizado.

A conclusão do workflow não autoriza automaticamente merge, deploy ou ações destrutivas.

## Segurança

**Nunca salvar neste repositório:**

- senhas;
- tokens;
- chaves de API;
- cookies ou sessões;
- números completos de cartão;
- credenciais bancárias;
- documentos pessoais completos;
- arquivos `.env` reais;
- qualquer segredo que permita acesso a sistemas.

Documentos financeiros pesados ou sensíveis devem ficar fora do Git e podem ser mantidos em armazenamento apropriado, como Google Drive.

## Obsidian

Este repositório pode ser clonado no computador e a pasta raiz pode ser aberta diretamente como um **Vault do Obsidian**. Assim, as notas continuam sendo arquivos Markdown normais, mas com histórico e versionamento pelo Git.
