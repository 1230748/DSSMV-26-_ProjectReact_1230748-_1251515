# NG++ — esqueleto (React Native CLI + Redux, Flux)

## Como usar
```bash
npx @react-native-community/cli init NGPlusPlus --version 0.88.1
cd NGPlusPlus
npm i @reduxjs/toolkit react-redux @react-navigation/native @react-navigation/native-stack \
      @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context
# copiar para a raiz do projeto: App.js, config/, service/, store/, hooks/, navigation/, screens/, components/
# editar config/api.js com o IP do PC (telemóvel e PC na mesma rede)
npm run android   # com o telemóvel ligado por USB
```

## Fluxo Flux
View (screen/component) -> hook (useX) -> dispatch(action) -> reducer -> store -> useSelector -> View

## Contrato esperado do backend (JSON)
- POST /auth/login, /auth/register  -> { user:{id,username}, token }
- GET  /games/search?q=             -> [{ id, name, cover, releaseYear }]
- GET  /games/:id                   -> { id, name, cover, summary, genres[], platforms[], rating }
- GET  /games/:id/reviews           -> [{ id, userId, username, gameId, rating, text }]
- POST /reviews | PUT /reviews/:id | DELETE /reviews/:id
- GET  /backlog | POST /backlog | PUT /backlog/:id | DELETE /backlog/:id
  item: { id, gameId, name, cover, status: backlog|playing|completed|dropped }
