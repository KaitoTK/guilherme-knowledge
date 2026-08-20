# guilherme-knowledge

Repositório privado de conhecimento pessoal e diretrizes reutilizáveis para **ChatGPT, Athena, Codex e Obsidian**.

## Objetivo

Este repositório funciona como a **fonte persistente e versionada** das skills, metodologias, notas estruturadas e decisões que devem ser reutilizadas pelos assistentes.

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
- **Code Reviewer Universal** — revisão de código, bugs, regressões, segurança, arquitetura e testes faltantes.
- **QA Universal** — testes funcionais, regressão, casos-limite, validação e registro de bugs.
- **Professor de Programação** — ensino prático usando os projetos reais como laboratório.
- **Curadoria de E-mail** — aprende preferências persistentes e classifica os resumos diários de Gmail e Outlook.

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
