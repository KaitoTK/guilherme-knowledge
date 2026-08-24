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
Athena localiza a Skill, mas falha ao alterar arquivos e informa falta de permissão.

## Contexto
O Hermes roda em container com usuário não-root. No incidente observado, o diretório pertencia a `root` e as permissões efetivas não permitiam escrita pelo processo da Athena.

## Evidência
Ownership `root` foi observado junto da falha de permissão. O ponto relevante é a combinação entre usuário efetivo, ownership, bits de permissão, ACLs e modo do mount.

## Causa
As permissões efetivas do processo da Athena eram incompatíveis com a escrita no diretório.

`root:root` é indício possível, não prova suficiente isoladamente.

## Diagnóstico

```bash
id
ls -ld /home/hermes/.hermes/skills
ls -ld /home/hermes/.hermes/skills/<categoria>/<skill>
```

Quando necessário, verificar também ACLs e mounts efetivos.

## Solução
Para Skills locais editáveis, garantir permissões compatíveis com o usuário do Hermes. Para `guilherme-knowledge`, preferir consumo read-only e atualização por Git explícito.

Não conceder root à Athena apenas para contornar a permissão.

## Validação da solução
A causa foi identificada, mas este incidente não registra uma correção específica aplicada e retestada. Por isso `solution_status: recommended`.

## Prevenção
Verificar usuário efetivo, ownership, permissões, ACLs e modo do mount; decidir explicitamente o que é editável e o que é somente leitura.

## Aplicabilidade
Aplica-se a Skills e arquivos persistentes em volumes, bind mounts ou diretórios cujo controle de acesso não corresponda ao usuário efetivo do agente.

## Relações
- `skills/learning-curator/SKILL.md`
- `knowledge/lessons-learned/README.md`
