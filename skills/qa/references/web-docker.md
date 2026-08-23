# QA para aplicações web em Docker

Leia esta referência somente quando o alvo usar Docker ou expuser uma interface HTTP.

## Isolar

- Registre o hash dos dados operacionais antes e depois da rodada.
- Use nome de projeto, container, porta e volume/diretório exclusivos.
- Não pare, recrie ou monte o container/volume operacional.
- Prefira fixture sanitizada; nunca incorpore o banco real à imagem de teste.

## Gates recomendados

1. Valide `docker compose config` e faça build limpo.
2. Suba o ambiente descartável e aguarde health/readiness com limite de tempo.
3. Verifique processo, logs, timezone, usuário, volumes e bind de rede.
4. Faça smoke de HTML, assets, API e console do navegador.
5. Teste rotas sensíveis: diretórios de dados, `.env`, backups, temporários e listagem.
6. Execute CRUD e regras de negócio com fixture descartável.
7. Teste concorrência, idempotência e ações repetidas quando houver escrita compartilhada.
8. Simule JSON/banco inválido, storage não gravável e falha de persistência sem tocar em dados reais.
9. Reinicie e reconstrua preservando apenas o volume temporário; confirme persistência e migração idempotente.
10. Verifique responsividade nos breakpoints relevantes, erros de console e mensagens ao usuário.
11. Examine logs e respostas para segredos, paths internos e dados comerciais desnecessários.
12. Destrua somente recursos temporários criados pela rodada e confirme o hash dos dados operacionais.

## Evidência mínima

Registre comando, exit code, status HTTP, estado/health do container e trecho mínimo de logs. Para concorrência, informe tentativas, sucessos HTTP, registros realmente persistidos, unicidade de IDs e validade do armazenamento.

Sem daemon ou navegador, marque os gates correspondentes como bloqueados. Inspeção de Dockerfile, Compose e código pode produzir riscos estáticos, mas não substitui build, startup e smoke.
