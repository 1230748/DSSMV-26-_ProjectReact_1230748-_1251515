# NG++

Aplicação móvel em React Native (Expo) para reviews, classificações e organização de videojogos: diário, backlog e partilha entre utilizadores. Não tem componente de venda.

Projeto M2 (ProjectReact) de DSSMV, LETI/ISEP 2026/27.
Números: 1230748 e 1251515.

## Estrutura

- `app/`: aplicação React Native (Expo), com o padrão Flux (Redux)
- `backend/`: API REST em Node.js (Express + SQLite)

## Requisitos

- Node.js (versão LTS) e Git
- Telemóvel com a app Expo Go
- Conta de programador na Twitch (dev.twitch.tv/console), para o IGDB

## Backend

```bash
cd backend
npm install
cp .env.example .env    # no PowerShell: Copy-Item .env.example .env
npm start
```

Preencher o `backend/.env`:

| Variável | O que é |
|---|---|
| `JWT_SECRET` | Texto aleatório longo, usado para assinar os tokens |
| `TWITCH_CLIENT_ID` | Client ID da aplicação criada na Twitch |
| `TWITCH_CLIENT_SECRET` | Client Secret dessa aplicação |

O servidor fica em `http://localhost:3000`. A base de dados (`ngpp.db`) é criada automaticamente no primeiro arranque.

## App

```bash
cd app
npm install
npx expo start
```

Em `app/.env`, definir `EXPO_PUBLIC_API_URL` com o endereço do backend (o IP do PC na rede ou o URL do túnel). Ler o QR code com o Expo Go.

## API REST

Todas as rotas, exceto registo e login, exigem o cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/register` | Regista um utilizador |
| POST | `/api/auth/login` | Faz login e devolve o token |
| DELETE | `/api/auth/me` | Apaga a própria conta |
| GET | `/api/games/search?q=` | Pesquisa jogos (IGDB) |
| GET | `/api/games/:id` | Detalhe de um jogo (IGDB) |
| GET | `/api/games/:id/reviews` | Reviews de um jogo |
| GET | `/api/reviews` | Reviews do utilizador |
| POST | `/api/reviews` | Cria uma review |
| PUT | `/api/reviews/:id` | Edita uma review |
| DELETE | `/api/reviews/:id` | Apaga uma review |
| GET | `/api/backlog` | Backlog do utilizador |
| POST | `/api/backlog` | Adiciona um jogo |
| PUT | `/api/backlog/:id` | Muda o estado do jogo |
| DELETE | `/api/backlog/:id` | Remove um jogo |

Estados do backlog: `backlog`, `playing`, `completed`, `platinumed`, `dropped`.