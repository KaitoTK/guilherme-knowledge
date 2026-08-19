# Integração com Athena (Hermes Agent)

A Athena usa o **Hermes Agent**, cujo sistema de skills é compatível com o padrão aberto Agent Skills e com arquivos `SKILL.md` com frontmatter YAML.

## Fonte oficial

A fonte oficial continua sendo:

```text
guilherme-knowledge/skills/<skill>/SKILL.md
```

## Opção recomendada: diretório externo

O Hermes permite configurar diretórios externos de skills em `config.yaml`:

```yaml
skills:
  external_dirs:
    - /caminho/para/guilherme-knowledge/skills
```

As skills externas entram no índice normal do Hermes, aparecem em `skills_list`, podem ser carregadas por `skill_view` e ficam disponíveis como comandos de skill, sem precisar duplicá-las em `~/.hermes/skills/`.

## No Docker da Athena

Como a Athena roda em container, o clone do repositório precisa existir em um caminho persistente e visível dentro do container, ou ser montado como volume.

Arquitetura recomendada:

```text
host/VPS
  clone privado guilherme-knowledge
        |
        | volume read-only preferencialmente
        v
container athena
  /opt/knowledge/guilherme-knowledge
        |
        v
  /opt/knowledge/guilherme-knowledge/skills
```

E no `config.yaml` da Athena:

```yaml
skills:
  external_dirs:
    - /opt/knowledge/guilherme-knowledge/skills
```

## Segurança

Para a fonte oficial compartilhada, preferir montar o repositório como **somente leitura** dentro da Athena. O Hermes pode modificar skills em `external_dirs` quando o processo tem permissão de escrita. Isso evita que a Athena altere acidentalmente a fonte versionada.

Mudanças permanentes devem seguir:

```text
ChatGPT/Codex/Athena propõe mudança
        ↓
revisão
        ↓
commit no GitHub
        ↓
git pull no clone usado pela Athena
```

## Atualização

Depois de `git pull`, novas skills ou alterações podem exigir nova sessão/reset para atualizar o índice/prompt cache do Hermes.

## Alternativa

Também é possível copiar as skills para `$HERMES_HOME/skills/`, mas isso criaria cópias separadas e maior risco de divergência. Para este projeto, `external_dirs` é preferível.
