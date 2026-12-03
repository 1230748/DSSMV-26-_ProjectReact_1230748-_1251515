// Android emulador: 10.0.2.2 | telemóvel real: IP do PC na rede local (ex.: 192.168.1.20)
export const URL_API = 'http://192.168.1.20:3000/api';

export const ENDPOINTS = {
  LOGIN: `${URL_API}/auth/login`,
  REGISTER: `${URL_API}/auth/register`,
  SEARCH_GAMES: (q) => `${URL_API}/games/search?q=${encodeURIComponent(q)}`,
  GAME: (id) => `${URL_API}/games/${id}`,
  GAME_REVIEWS: (gameId) => `${URL_API}/games/${gameId}/reviews`,
  REVIEWS: `${URL_API}/reviews`,
  REVIEW: (id) => `${URL_API}/reviews/${id}`,
  BACKLOG: `${URL_API}/backlog`,
  BACKLOG_ITEM: (id) => `${URL_API}/backlog/${id}`,
};
