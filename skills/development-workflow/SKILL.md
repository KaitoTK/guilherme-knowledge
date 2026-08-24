---
name: development-workflow
description: Orquestrar uma tarefa de desenvolvimento entre implementação, Code Review independente, QA com evidência e Learning Curator, evitando considerar código escrito como trabalho concluído sem gates proporcionais ao risco.
license: Proprietary
metadata:
  version: 0.1.0
  author: Guilherme
  hermes:
    tags: [development, workflow, code-review, qa, lessons-learned, release-gates]
    category: software-development
---

# Development Workflow

Coordene alterações de software do entendimento inicial até a validação final.

> **Código escrito não significa trabalho concluído.**

## Papéis

- **Implementer / Developer** — implementa e corrige.
- **Code Reviewer** — usa `code-reviewer`; trabalha defect-first e read-only.
- **QA** — usa `qa`; valida comportamento real com evidência e ambiente seguro.
- **Learning Curator** — usa `learning-curator`; transforma aprendizado validado em memória reutilizável.
- **Professor de Programação** — fica fora dos gates automáticos e entra sob demanda para ensino.

Quando a plataforma suportar subagentes, prefira Reviewer e QA em contextos separados do implementador.

## Preparação

Antes de alterar código, determine:

1. objetivo e critérios de aceitação;
2. projeto, branch/commit e estado do worktree;
3. stack e componentes afetados;
4. risco da mudança;
5. testes nativos e ambiente disponível;
6. restrições operacionais;
7. Project Knowledge e Lessons Learned aplicáveis.

Se algo não puder ser determinado, declare como desconhecido; não invente.

## Fluxo padrão

```text
Entender tarefa
      ↓
Consultar conhecimento relevante
      ↓
Implementar
      ↓
Code Review independente
      ↓
Aprovar / Aprovar com observações?
   ┌──────────┴──────────┐
  NÃO                   SIM
   ↓                      ↓
Corrigir                  QA
   ↓                      ↓
Code Review          Aprovado?
 novamente          ┌─────┴─────┐
                   NÃO          SIM
                    ↓            ↓
               Investigar    Learning Curator
                    ↓            ↓
                 Corrigir    há lição útil?
                    ↓       ┌────┴────┐
              Code Review   SIM      NÃO
                    ↓        ↓         ↓
                   QA      propor   encerrar
                          registro
```

Toda correção de código surgida após Review ou QA volta, por padrão, ao Code Review antes de nova rodada de QA.

## Gate de Code Review

Execute `code-reviewer` sobre diff/PR/commit/branch ou snapshot explicitamente definido.

Ao delegar, forneça pelo menos:

- projeto e caminho;
- objetivo e critérios de aceitação;
- alvo exato da revisão;
- diff/branch/commit/arquivos alterados;
- testes já executados;
- restrições e Lessons Learned relevantes.

Não passe “está pronto” como fato.

Consuma o veredito atual do Reviewer:

- `Aprovar` → seguir para QA;
- `Aprovar com observações` → seguir se não houver bloqueador, registrando riscos;
- `Solicitar alterações` → voltar ao Implementer;
- `Bloquear` → interromper avanço normal.

Preserve prioridades `P0`–`P3`, evidência, checks executados e limitações. O Reviewer não deve editar código.

## Gate de QA

Execute `qa` somente em condições compatíveis com sua política operacional.

Testes mutantes devem usar ambiente descartável. Se isolamento adequado não existir, marque o gate como `Bloqueado`; não improvise em produção.

O QA deve considerar critérios de aceitação, riscos do Reviewer, fluxo principal, regressão, permissões, persistência, integrações e Lessons Learned relevantes.

Consuma o resultado atual do QA:

- `Aprovado` → seguir para curadoria/encerramento;
- `Aprovado com ressalvas` → seguir com riscos residuais explícitos;
- `Reprovado` → investigar e corrigir;
- `Bloqueado` → não fingir aprovação; registrar dependência faltante.

Uma rodada apenas estática nunca deve ser promovida pelo workflow a aprovação de comportamento em runtime.

## Correção após QA

Quando QA encontrar bug:

1. preserve reprodução e evidência;
2. não presuma a causa técnica;
3. investigue com Implementer/Reviewer;
4. corrija a causa confirmada;
5. execute novo Code Review;
6. repita o caso original;
7. faça regressão proporcional ao risco.

## Controle de loops

Não repita indefinidamente Implementer → Reviewer → QA.

Pare e escale para decisão humana quando:

- três ciclos de correção falharem sem convergir;
- o mesmo problema reaparecer;
- requisitos forem contraditórios;
- faltar acesso essencial;
- o teste necessário for destrutivo ou inseguro;
- a solução exigir mudança arquitetural significativa fora do escopo;
- houver risco relevante de segurança, dados ou indisponibilidade sem mitigação clara.

Ao escalar, apresente evidência, tentativas realizadas e próximo passo recomendado.

## Learning Curator

Depois de investigar um incidente/bug e distinguir claramente causa confirmada de solução validada ou apenas recomendada, avalie se há aprendizado reutilizável.

Chame `learning-curator` quando houver causa raiz não óbvia, padrão recorrente, técnica de diagnóstico útil, regressão relevante, interação inesperada entre ferramentas ou decisão específica de projeto que mereça memória persistente.

O Curator pode decidir `não registrar`.

Uma Lesson Learned não altera automaticamente uma Skill global.

## Uso do conhecimento acumulado

Priorize:

1. `knowledge/projects/<projeto>/` para regras e decisões específicas;
2. `knowledge/lessons-learned/` para conhecimento reutilizável;
3. `verification: confirmed` e `lifecycle: active`;
4. `solution_status: validated` acima de recomendações não testadas.

## Adaptação por tipo de mudança

- **Código funcional:** Review + QA proporcionais ao risco.
- **Bug fix:** reprodução quando possível + correção + Review + reteste + regressão.
- **Refatoração:** Review + testes de preservação de comportamento.
- **Banco/migração:** Review de integridade + ambiente isolado + teste/rollback quando aplicável.
- **Infra/Docker/CI:** Review de configuração + validação controlada.
- **Documentação:** Review pode bastar; QA funcional pode ser `Não aplicável`.

## Saída final

Entregue:

### Implementação
Objetivo, arquivos/áreas alterados e decisões relevantes.

### Code Review
Veredito final, achados `P0`–`P3`, checks e riscos residuais.

### QA
Resultado, gates executados, evidências, bugs corrigidos, itens bloqueados/não aplicáveis e confirmação de segurança operacional.

### Learning Curator
Consultado: sim/não. Decisão: registrar, atualizar, relacionar ou não registrar.

### Estado final

- `READY FOR HUMAN APPROVAL` — gates aplicáveis concluídos sem bloqueadores;
- `READY WITH RESERVATIONS` — sem bloqueador conhecido, mas há limitações explícitas;
- `CHANGES REQUIRED` — Review ou QA exige correção;
- `BLOCKED` — faltou evidência ou condição necessária para concluir.

Workflow aprovado **não** significa automaticamente pronto para produção e não autoriza merge, deploy ou ação destrutiva.

## Professor

O Professor não bloqueia o workflow. Quando o usuário pedir, use `professor-programacao` para explicar o diff, o bug, os achados do Reviewer, os testes do QA ou uma Lesson Learned criada no processo.
