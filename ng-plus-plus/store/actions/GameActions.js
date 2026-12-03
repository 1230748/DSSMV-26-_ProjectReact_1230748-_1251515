export const SEARCH_GAMES_STARTED = 'SEARCH_GAMES_STARTED';
export const SEARCH_GAMES_SUCCESS = 'SEARCH_GAMES_SUCCESS';
export const SEARCH_GAMES_FAILURE = 'SEARCH_GAMES_FAILURE';
export const FETCH_GAME_STARTED = 'FETCH_GAME_STARTED';
export const FETCH_GAME_SUCCESS = 'FETCH_GAME_SUCCESS';
export const FETCH_GAME_FAILURE = 'FETCH_GAME_FAILURE';

export function searchGamesStarted(query) {
  return { type: SEARCH_GAMES_STARTED, payload: { query } };
}
export function searchGamesSuccess(games) {
  return { type: SEARCH_GAMES_SUCCESS, payload: { data: [...games] } };
}
export function searchGamesFailure(message) {
  return { type: SEARCH_GAMES_FAILURE, payload: { error: message } };
}
export function fetchGameStarted() {
  return { type: FETCH_GAME_STARTED };
}
export function fetchGameSuccess(game) {
  return { type: FETCH_GAME_SUCCESS, payload: { data: game } };
}
export function fetchGameFailure(message) {
  return { type: FETCH_GAME_FAILURE, payload: { error: message } };
}
