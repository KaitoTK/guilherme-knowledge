# Integração com Codex

As skills deste repositório seguem o padrão aberto **Agent Skills** e usam um `SKILL.md` com frontmatter YAML.

## Fonte oficial

A fonte oficial continua sendo:

```text
guilherme-knowledge/skills/<skill>/SKILL.md
```

Não criar cópias divergentes por ferramenta.

## Instalação pessoal recomendada

Disponibilizar as skills ao Codex no diretório pessoal de Agent Skills e apontar esse diretório para o clone local deste repositório, preferencialmente com links simbólicos.

Exemplo conceitual:

```text
~/.agents/skills/code-reviewer -> ~/guilherme-knowledge/skills/code-reviewer
~/.agents/skills/qa -> ~/guilherme-knowledge/skills/qa
~/.agents/skills/professor-programacao -> ~/guilherme-knowledge/skills/professor-programacao
~/.agents/skills/contador-empresarial -> ~/guilherme-knowledge/skills/contador-empresarial
```

Assim, a atualização é:

```text
git pull
```

sem copiar manualmente os arquivos.

## Uso

As descrições no frontmatter devem permitir ativação automática quando a tarefa for compatível. Quando necessário, chamar explicitamente a skill pelo nome suportado pela interface Codex em uso.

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

## Observação sobre agentes/subagentes

Não manter neste repositório uma configuração proprietária de subagentes sem documentação oficial confirmada para a versão do Codex utilizada. Code Reviewer e QA já funcionam como skills reutilizáveis; uma camada de orquestração multiagente pode ser adicionada depois, sem alterar a fonte oficial das skills.
