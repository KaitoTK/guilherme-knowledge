# Lessons Learned

Esta pasta é a memória técnica acumulada do repositório `guilherme-knowledge`.

Ela guarda problemas reais, causas confirmadas ou prováveis claramente rotuladas, soluções validadas ou recomendações técnicas explícitas, formas de diagnóstico e medidas de prevenção que possam reduzir a chance de repetirmos os mesmos erros.

## O que entra aqui

- bugs reproduzidos e corrigidos;
- falhas de configuração com causa identificada;
- regressões confirmadas;
- problemas de infraestrutura;
- problemas recorrentes de stack, framework ou ferramenta;
- técnicas de diagnóstico que provaram ser úteis;
- soluções validadas reutilizáveis entre projetos;
- recomendações técnicas ainda não testadas, desde que estejam explicitamente classificadas como `solution_status: recommended`.

## O que não entra aqui

- hipóteses não verificadas apresentadas como fatos;
- palpites;
- tentativas que não resolveram o problema;
- notas temporárias de troubleshooting;
- segredos ou credenciais;
- regras de negócio específicas de um único projeto.

Conhecimento específico de projeto deve ficar em `knowledge/projects/<projeto>/lessons/`.

## Modelo de metadados

Cada lição separa quatro dimensões:

- `verification`: `confirmed` ou `probable`;
- `confidence`: `high`, `medium` ou `low`;
- `lifecycle`: `active`, `historical` ou `deprecated`;
- `solution_status`: `validated`, `recommended` ou `not_applicable`.

Reviewer e QA devem priorizar lições com `verification: confirmed`, confiança adequada e `lifecycle: active`. Uma solução marcada como `recommended` nunca deve ser apresentada como solução comprovada.

## Fonte e atualização

As lições são versionadas no Git. A Skill `learning-curator` decide se uma experiência merece ser registrada e como classificá-la.

O repositório pode ser consumido em modo somente leitura por Athena, Codex e outros agentes; gravações devem ocorrer por fluxo explícito e versionado.
