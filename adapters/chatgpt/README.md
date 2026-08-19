# Adaptação dos agentes para ChatGPT

Esta pasta contém configurações prontas para transformar as skills do repositório em **GPTs personalizados** no ChatGPT.

## Arquitetura recomendada

- `skills/.../SKILL.md` = fonte oficial e completa da metodologia.
- `adapters/chatgpt/.../GPT.md` = configuração específica do GPT personalizado.
- Projetos do ChatGPT = contexto persistente de cada projeto real (Hamburgueria, Perfumaria, Athena, Oxson etc.).
- GPTs personalizados = papéis reutilizáveis (Contador, Code Reviewer, QA, Professor).

A intenção é separar **papel** de **contexto**. O mesmo Code Reviewer pode trabalhar em qualquer projeto; o projeto mantém arquivos, histórico e instruções daquele sistema.

## Agentes

- `contador-empresarial/GPT.md`
- `code-reviewer/GPT.md`
- `qa/GPT.md`
- `professor-programacao/GPT.md`

## Fonte de verdade

Sempre que existir divergência entre o adaptador e a skill, prevalece o arquivo `skills/<agente>/SKILL.md`.

Quando o app GitHub estiver disponível no GPT, permitir acesso ao repositório privado `KaitoTK/guilherme-knowledge` e usar a skill atual como fonte viva. Se o GitHub não estiver disponível, usar a cópia/configuração presente no GPT e atualizar manualmente quando a skill mudar.

## Regra de segurança

Não adicionar aos GPTs ou ao repositório senhas, tokens, certificados privados, chaves de API, dados bancários completos ou outros segredos.
