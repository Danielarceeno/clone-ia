# clone-ia

## Tecnologia

- Next.js com App Router
- React
- JavaScript puro

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: inicia o servidor de produção
- `npm test`: liga o banco, faz o build, sobe o servidor em uma porta livre, roda os testes e desliga o servidor

## Banco de dados local

Postgres 19.0 no Docker, com as credenciais em `.env.development` (fora do Git).
Para criar esse arquivo, copie o `.env.example`.

Nos deploys, a `DATABASE_URL` tem prioridade sobre as credenciais separadas e usa SSL.

- `docker compose up -d --wait`: liga o banco e espera ficar pronto
- `docker compose down`: desliga o banco e mantém os dados

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade, sem mocks. Uma rota nova só está pronta quando o teste dela existe e passa no `npm test`.
- O teste fica em `tests/`, no mesmo caminho da rota: `/api/v1/status` é testada em `tests/api/v1/status.test.js`.

## Fluxo de trabalho no Git

Siga o GitHub Flow. Nunca faça commit direto na `main`.

1. Atualize a `main` antes de começar: `git switch main && git pull --ff-only`
2. Crie um branch a partir dela: `git switch -c <tipo>/<descricao-curta>`
3. Faça os commits, envie o branch e abra um PR para a `main`.
4. Faça o merge somente com o CI verde.
5. Depois do merge, volte para a `main`, atualize-a e apague o branch local e o remoto.
