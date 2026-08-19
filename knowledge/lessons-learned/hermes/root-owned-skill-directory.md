---
title: "Root-owned skill directory blocks Athena updates"
status: confirmed
confidence: high
scope: technology
category: hermes
technology: "Hermes Agent / Docker"
project: "Athena"
environment: "Hermes Agent running in Docker"
version_context: "Observed in Athena environment in August 2026"
date_recorded: "2026-08-19"
---

# Root-owned skill directory blocks Athena updates

## Sintoma
Athena consegue localizar uma Skill, mas falha ao tentar alterar arquivos dentro do diretório da Skill e informa falta de permissão.

## Contexto
O Hermes Agent roda dentro de um container com um usuário não-root. O diretório da Skill estava pertencendo ao usuário `root`.

## Impacto
A Skill pode ser lida e usada, mas não pode ser atualizada pelo próprio processo da Athena. Tentativas de manutenção falham e podem gerar a impressão errada de que a Skill ou a ferramenta de edição está quebrada.

## Evidência
Foi observado que o diretório da Skill pertencia ao usuário `root` e a Athena informou explicitamente que não possuía privilégios administrativos para alterar esse conteúdo.

## Causa
Permissões e ownership incompatíveis entre o usuário que executa o Hermes Agent e o diretório onde a Skill estava armazenada.

## Diagnóstico
Antes de investigar falha de ferramenta ou de Skill, verificar:

```bash
id
ls -ld /home/hermes/.hermes/skills
ls -ld /home/hermes/.hermes/skills/<categoria>/<skill>
```

Confirmar qual usuário executa o processo e qual usuário/grupo possui o diretório.

## Solução validada
A solução depende do objetivo:

- para Skills locais que a Athena realmente precisa editar, garantir ownership/permissões compatíveis com o usuário do Hermes;
- para a biblioteca canônica compartilhada `guilherme-knowledge`, preferir montagem somente leitura e realizar atualizações por um fluxo Git explícito fora do processo da Athena.

Não conceder root à Athena apenas para contornar o problema.

## Validação
A causa foi confirmada pela combinação entre ownership `root` no diretório e a mensagem de permissão negada apresentada pela Athena ao tentar editar a Skill.

## Prevenção
Ao criar ou copiar Skills para o ambiente Hermes:

1. verificar o usuário efetivo do container;
2. conferir ownership e permissões dos diretórios;
3. decidir explicitamente se a Skill deve ser editável ou somente leitura;
4. manter a fonte canônica versionada separada de áreas mutáveis de runtime.

## Aplicabilidade
Aplica-se a instalações do Hermes Agent em que Skills ou outros arquivos persistentes estejam em volumes, bind mounts ou diretórios criados por usuários diferentes do processo do agente.

Não significa que toda falha de edição seja causada por ownership; permissões ACL, filesystem read-only e opções de mount também devem ser verificadas.

## Relações
- `skills/learning-curator/SKILL.md`
- `knowledge/lessons-learned/README.md`

## Histórico
- 2026-08-19: primeira versão registrada a partir de incidente real no projeto Athena.