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
      lessons/
      architecture/
      decisions/

financas/
  README.md
  carteira/
  organizacao-financeira/
  matematica-financeira/
  renda-fixa/
  fiis/
  acoes/

adapters/
CHANGELOG.md
```

## Agentes / Skills ativas

- **Consultor Financeiro e de Investimentos** — organização financeira, investimentos, carteira, reserva, dívidas e decisões patrimoniais.
- **Contador Empresarial** — tributação, fiscal, MEI/Simples, contabilidade gerencial, planejamento tributário lícito, hamburgueria e perfumaria.
- **Code Reviewer Universal** — revisão de código, bugs, regressões, segurança, arquitetura e testes faltantes.
- **QA Universal** — testes funcionais, regressão, casos-limite, validação e registro de bugs.
- **Professor de Programação** — ensino prático usando os projetos reais como laboratório.
- **Learning Curator** — transforma problemas resolvidos e validados em conhecimento reutilizável sem confundir hipótese com fato.
- **Development Workflow** — orquestra implementação, Code Review, QA e curadoria de aprendizado, com gates e evidência explícitos.

## Modelo de conhecimento

O repositório separa três tipos de informação:

### Skills
Definem **como trabalhar**. Devem permanecer relativamente estáveis e versionadas.

### Lessons Learned
Registram **o que aprendemos com problemas reais**, incluindo sintoma, causa, diagnóstico, solução, validação e prevenção.

### Project Knowledge
Registra conhecimento que depende de um projeto específico, como arquitetura, decisões e regras de negócio. A estrutura de cada projeto só deve ser criada quando houver conteúdo real.

Uma falha isolada não deve modificar automaticamente uma skill. O fluxo recomendado é:

```text
erro real -> investigação -> solução validada -> Learning Curator -> Lesson Learned -> padrão recorrente -> proposta de mudança na Skill
```

## Fluxo de desenvolvimento

Quando `development-workflow` for solicitado, o fluxo padrão é:

```text
entender -> implementar -> Code Review -> corrigir se necessário -> QA -> corrigir/regredir se necessário -> Learning Curator -> aprovação humana
```

O **Professor de Programação** fica fora dos gates automáticos e pode ser chamado quando o objetivo for transformar o trabalho real em aprendizado.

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
