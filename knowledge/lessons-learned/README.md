# Lessons Learned

Esta pasta é a memória técnica acumulada do repositório `guilherme-knowledge`.

Ela guarda problemas reais, causas confirmadas, soluções validadas, formas de diagnóstico e medidas de prevenção que possam reduzir a chance de repetirmos os mesmos erros.

## O que entra aqui

- bugs reproduzidos e corrigidos;
- falhas de configuração com causa identificada;
- regressões confirmadas;
- problemas de infraestrutura;
- problemas recorrentes de stack, framework ou ferramenta;
- técnicas de diagnóstico que provaram ser úteis;
- soluções validadas que são reutilizáveis entre projetos.

## O que não entra aqui

- hipóteses não verificadas;
- palpites;
- tentativas que não resolveram o problema;
- notas temporárias de troubleshooting;
- segredos ou credenciais;
- regras de negócio específicas de um único projeto.

Conhecimento específico de projeto deve ficar em:

`knowledge/projects/<projeto>/lessons/`

## Estrutura sugerida

```text
knowledge/lessons-learned/
  docker/
  linux/
  git/
  web/
  php/
  python/
  databases/
  security/
  testing/
  hermes/
  codex/
```

Crie categorias somente quando houver conteúdo real para registrar.

## Regra de confiança

Cada lição deve declarar um estado:

- `confirmed`
- `probable`
- `historical`
- `deprecated`

Reviewer e QA devem dar preferência às lições `confirmed`.

## Fonte e atualização

As lições são versionadas no Git. A Skill `learning-curator` é responsável por decidir se uma experiência merece ser registrada e como classificá-la.

O repositório pode ser consumido em modo somente leitura por Athena, Codex e outros agentes; gravações devem ocorrer por fluxo explícito e versionado.