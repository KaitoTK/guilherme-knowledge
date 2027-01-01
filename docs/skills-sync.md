# Biblioteca portátil de skills

## Uma fonte, várias máquinas

Este repositório privado é a fonte das suas skills pessoais. O Codex descobre skills globais em `~/.agents/skills` (Windows: `%USERPROFILE%\.agents\skills`). O instalador copia somente pastas de skills com `SKILL.md` e arquivos auxiliares, nunca a pasta inteira do Codex, sessões, tokens ou configurações de conta.

Requisitos: Git e Node.js 22+ instalados; acesso GitHub para clonar este repositório. Não é necessário instalar npm packages ou executar scripts das coleções durante a instalação.

## Começar de uma máquina nova

Clone o repositório e entre nele (durante a revisão, especifique a branch `skills-sync`):

```sh
git clone --branch skills-sync https://github.com/KaitoTK/guilherme-knowledge.git
cd guilherme-knowledge
node scripts/sync-skills.mjs --dry-run
node scripts/sync-skills.mjs
```

O mesmo comando Node funciona no PowerShell, CMD, Linux, WSL e macOS. Também há wrappers opcionais:

- PowerShell: `./install.ps1 -DryRun`, depois `./install.ps1` (se a política local permitir execução de scripts);
- Linux: `sh install.sh --dry-run`, depois `sh install.sh`.

Abra uma nova sessão Codex e confira `/skills`. Se não aparecer, reinicie o Codex. Após aprovação/merge, use a branch main nas máquinas novas.

## Manutenção

- `git pull --ff-only` e `node scripts/sync-skills.mjs --dry-run`: revise a mudança; então rode sem dry-run.
- Os commits específicos das coleções estão em `skills-manifest.json`. Para atualizar uma coleção, confira os novos caminhos/nomes no repositório oficial, fixe o commit novo e revise/teste a alteração do manifesto. O instalador NÃO baixa a versão mais recente automaticamente.
- Cada nome é instalado apenas uma vez. `tdd` e `teach` estão em Matt Pocock e Pstack; a preferência inicial fica com Matt Pocock. Não modifica os SKILL.md dos autores. Alterar a preferência é uma decisão explícita no manifesto.
- O instalador nunca sobrescreve um arquivo local não gerenciado, nem uma skill editada depois da instalação. Um conflito aparece como PRESERVADO (código de saída 2). Skills idênticas permanecem intactas; atualizações de cópias gerenciadas, cujo hash ainda corresponde ao registrado, preservam a versão anterior numa pasta de backups FORA da pasta de skills.
- Skills removidas do manifesto ou do repositório não são apagadas nas máquinas. Verifique e remova separadamente se realmente quiser; não reativamos as skills pessoais que Guilherme excluiu de propósito.
- Para instalar só uma coleção, exemplo: `node scripts/sync-skills.mjs --pack obra/superpowers`. Inclui também as skills pessoais atuais. Use `--dry-run` para conferir.
- Para inventariar as skills que já existem: `node scripts/sync-skills.mjs --inventory`. Inspeciona as pastas pessoais `.agents/skills` e `.codex/skills` legada, sem enviar arquivos; não lê sessões nem credenciais. O inventário antigo da VPS está abaixo. Se houver uma skill diferente ou personalizada em outra máquina, compare antes de acrescentá-la: não faça push automático de pastas indiscriminadas.

## Coleções fixadas (2027-01-01)

| Coleção | Origem | Seleção |
| --- | --- | --- |
| Matt Pocock | https://github.com/mattpocock/skills | 27 skills de engineering e productivity; exclui experimentais e misc |
| Superpowers | https://github.com/obra/superpowers | 15 skills |
| Ponytail | https://github.com/DietrichGebert/ponytail | 7 skills |
| Pstack | https://github.com/backnotprop/pstack | 60 skills, incluindo princípios; 2 nomes resolvidos pelo manifesto |
| Security Audit | https://github.com/cloudflare/security-audit-skill | 1 skill, diretório completo |

Total externo: 108 nomes únicos. Skills pessoais são descobertas do diretório `skills/` do **checkout atual**; NÃO são recuperadas de commits antigos. Os plugins completos, hooks, MCPs, dependências opcionais e arquivos de configuração específicos de projetos não são instalados — são apenas as skills. Os pacotes podem oferecer etapas adicionais de setup por projeto; verifique no README de cada coleção antes de executar. As cinco origens são públicas e as versões ficam fixadas.

**Atenção:** instalar `security-audit` não executa auditoria. Ao utilizá-la, siga a recomendação do autor de executar código não confiável em ambiente descartável e isolado, sem credenciais locais. Não instale duas versões da mesma coleção (plugin gerenciado e skills soltas).

## Inventário de recuperação

Lista de nomes observados na VPS em conversa anterior. Não implica que a versão original ou sua origem exata tenham sido recuperadas.

Já incluídas no manifesto de 2027-01-01: improve-codebase-architecture, ponytail, ponytail-help, ponytail-debt, ponytail-audit, ponytail-gain, ponytail-review, security-audit, reflect.

Ainda precisam de verificação de origem/versão antes de incluir: playwright-cli, ai-memory-handoff, ai-memory-messaging, ai-memory-retrieval, ai-memory-learning-maintenance, ai-memory-durable-pages, ai-memory-routing-install, pr-bump, effect, simplify, verification-planning, pr-post-audit, release, playwright, fact-check, agent-browser, graphify, loop-engineering, clonedeps, release-smoke-test, codemap, blog-cost-charts, deepwork, humanizer, github-resolution, pr-audit, worktrees, post-refactor, iss-audit.

Skills pessoais excluídas deliberadamente não são reativadas. O Git preserva o histórico, caso Guilherme decida alguma vez recuperar uma delas.

## Verificação

```sh
node --test tests/sync-skills.test.mjs
```

Documentação do Codex: https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills
