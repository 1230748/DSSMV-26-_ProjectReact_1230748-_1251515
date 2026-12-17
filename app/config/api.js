const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://172.20.10.2:3000';
export const URL_API = `${BASE_URL}/api`;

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