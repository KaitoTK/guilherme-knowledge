# Integração com Codex

As skills deste repositório seguem o padrão aberto **Agent Skills** e usam um `SKILL.md` com frontmatter YAML.

## Fonte oficial

A fonte oficial continua sendo:

```text
guilherme-knowledge/skills/<skill>/SKILL.md
```

Não criar cópias divergentes por ferramenta.

## Instalação pessoal recomendada

O Codex carrega skills pessoais em:

```text
$HOME/.codex/skills
```

Ele também suporta pastas de skill por link simbólico. Portanto, o clone local deste repositório pode continuar como fonte versionada e `$HOME/.agents/skills` apenas apontar para ele.

Exemplo conceitual:

```text
~/.codex/skills/code-reviewer -> ~/guilherme-knowledge/skills/code-reviewer
~/.codex/skills/qa -> ~/guilherme-knowledge/skills/qa
~/.codex/skills/professor-programacao -> ~/guilherme-knowledge/skills/professor-programacao
~/.codex/skills/contador-empresarial -> ~/guilherme-knowledge/skills/contador-empresarial
```

Assim, a atualização da fonte é apenas:

```text
git pull
```

## Uso das skills

As descrições no frontmatter permitem que o Codex descubra e use skills aplicáveis. As skills também podem ser chamadas explicitamente quando a interface em uso oferecer esse fluxo.

## Regras por projeto

Use `AGENTS.md` dentro de cada projeto para instruções específicas daquele repositório. Não duplicar ali a metodologia completa das skills universais.

Exemplos de contexto específico:

- stack do projeto;
- comandos de teste;
- regras de banco de dados;
- política de migrations;
- requisitos de segurança;
- fluxo de deploy;
- limites de autonomia.

## Subagentes

Codex suporta agentes personalizados em:

```text
~/.codex/agents/
```

para agentes pessoais, ou:

```text
.codex/agents/
```

para agentes específicos de um projeto.

Este repositório contém templates universais em:

```text
adapters/codex/agents/code-reviewer.toml
adapters/codex/agents/qa.toml
```

O Code Reviewer usa sandbox somente leitura. O QA usa workspace-write para permitir caches/logs/artefatos em ambientes descartáveis, mas não pode editar código de aplicação nem testar sobre dados, containers ou integrações operacionais.

A configuração herda o modelo do agente principal e fixa somente esforço de raciocínio alto para priorizar qualidade. Se o modelo escolhido não suportar esse esforço, ajuste ou remova `model_reasoning_effort`.

## Fluxo recomendado

```text
Codex principal implementa
        ↓
code_reviewer revisa independentemente
        ↓
qa valida comportamento e regressão
        ↓
Codex principal corrige se necessário
        ↓
QA revalida
```

As skills continuam sendo a metodologia reutilizável; os subagentes são a camada de execução independente/paralela.
