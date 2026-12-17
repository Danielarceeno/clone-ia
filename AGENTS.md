# clone-ia

## Tecnologia

- Next.js com App Router
- React
- JavaScript puro

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: inicia o servidor de produção
- `npm test`: faz o build, sobe o servidor em uma porta livre, roda os testes e desliga o servidor

## Banco de dados local

Postgres 19.0 no Docker, com as credenciais em `.env.development` (fora do Git).
Para criar esse arquivo, copie o `.env.example`.

- `docker compose up -d --wait`: liga o banco e espera ficar pronto
- `docker compose down`: desliga o banco e mantém os dados
