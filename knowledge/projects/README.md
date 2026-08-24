# Project Knowledge

Esta pasta guarda conhecimento que depende de um projeto específico e não deve ser promovido automaticamente para conhecimento universal.

Use a estrutura:

```text
knowledge/projects/<projeto>/
  README.md
  architecture/
  decisions/
  lessons/
  operations/
```

Crie apenas as subpastas necessárias quando houver conteúdo real.

## O que entra aqui

- regras de negócio;
- arquitetura específica;
- convenções internas;
- decisões técnicas daquele sistema;
- procedimentos operacionais;
- lições que só fazem sentido naquele projeto.

## O que não entra aqui

- segredos ou credenciais;
- conhecimento genérico que se aplica a vários projetos;
- conteúdo duplicado de `knowledge/lessons-learned/`.

Quando uma lição específica de projeto se mostrar reutilizável em vários sistemas, o Learning Curator pode propor promovê-la para `knowledge/lessons-learned/`, com revisão explícita.
