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
  code-reviewer/
  qa/
  professor-programacao/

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

CHANGELOG.md
```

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
