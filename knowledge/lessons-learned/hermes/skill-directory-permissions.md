---
title: "Skill directory permissions can block Athena updates"
verification: confirmed
confidence: high
lifecycle: active
solution_status: recommended
scope: technology
category: hermes
technology: "Hermes Agent / Docker"
project: "Athena"
environment: "Hermes Agent running in Docker"
version_context: "Observed in Athena environment in August 2026"
date_recorded: "2026-08-19"
---

# Skill directory permissions can block Athena updates

## Sintoma
Athena consegue localizar uma Skill, mas falha ao tentar alterar arquivos dentro do diretório da Skill e informa falta de permissão.

## Contexto
O Hermes Agent roda dentro de um container com um usuário não-root. No incidente observado, o diretório da Skill pertencia ao usuário `root` e as permissões efetivas disponíveis ao processo da Athena não permitiam a escrita necessária.

## Impacto
A Skill pode ser lida e usada, mas não pode ser atualizada pelo próprio processo da Athena. Isso pode gerar a impressão errada de que a Skill ou a ferramenta de edição está quebrada.

## Evidência
Foi observado que o diretório da Skill pertencia ao usuário `root` e a Athena informou explicitamente que não possuía privilégio suficiente para alterar o conteúdo. O ponto relevante não é o ownership `root` isoladamente, e sim a combinação entre usuário efetivo, ownership, permissões, ACLs e modo de montagem do filesystem.

## Causa
As permissões efetivas do processo da Athena eram incompatíveis com a escrita no diretório da Skill.

Ownership `root:root` pode ser um forte indício nesse contexto, mas não é, por si só, prova suficiente: permissões de grupo/outros, ACLs e mounts read-only também influenciam o resultado.

## Diagnóstico
Antes de concluir que a ferramenta de Skill está com defeito, verificar:

```bash
id
ls -ld /home/hermes/.hermes/skills
ls -ld /home/hermes/.hermes/skills/<categoria>/<skill>
```

Quando necessário, também verificar ACLs e mounts efetivos do container.

Confirmar:

1. qual usuário/grupo executa o processo;
2. ownership do diretório;
3. bits de permissão aplicáveis;
4. ACLs, se houver;
5. se o filesystem ou bind mount está em modo somente leitura.

## Solução
Para Skills locais que a Athena realmente precisa editar, a recomendação é garantir permissões efetivas compatíveis com o usuário do Hermes, sem conceder privilégios maiores do que o necessário.

Para a biblioteca canônica compartilhada `guilherme-knowledge`, a recomendação arquitetural é mantê-la somente leitura no runtime e realizar atualizações por um fluxo Git explícito e versionado fora do processo da Athena.

Não conceder root à Athena apenas para contornar o problema.

## Validação da solução
Neste incidente, a causa do bloqueio foi identificada, mas não há neste registro evidência de uma correção específica aplicada e testada posteriormente. Por isso `solution_status` permanece `recommended`.

Quando uma das correções for aplicada e validada em ambiente real, esta lição deve ser atualizada com a evidência e, se apropriado, mudar para `solution_status: validated`.

## Prevenção
Ao criar, copiar ou montar Skills no ambiente Hermes:

1. verificar o usuário efetivo do container;
2. conferir ownership, permissões e ACLs dos diretórios;
3. decidir explicitamente se a Skill deve ser editável ou somente leitura;
4. verificar o modo do mount;
5. manter a fonte canônica versionada separada de áreas mutáveis de runtime.

## Aplicabilidade
Aplica-se a instalações do Hermes Agent em que Skills ou outros arquivos persistentes estejam em volumes, bind mounts ou diretórios cujo controle de acesso não corresponda ao usuário efetivo do agente.

Não significa que toda falha de edição seja causada por ownership; filesystem read-only, ACLs e opções de mount também devem ser investigados.

## Relações
- `skills/learning-curator/SKILL.md`
- `knowledge/lessons-learned/README.md`

## Histórico
- 2026-08-19: primeira versão registrada a partir de incidente real no projeto Athena.
- 2026-08-19: generalizado o diagnóstico para permissões efetivas e separado causa confirmada de solução recomendada.
