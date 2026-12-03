import {
  SEARCH_GAMES_STARTED, SEARCH_GAMES_SUCCESS, SEARCH_GAMES_FAILURE,
  FETCH_GAME_STARTED, FETCH_GAME_SUCCESS, FETCH_GAME_FAILURE,
} from '../actions/GameActions';
import { LOGOUT } from '../actions/AuthActions';

export const initialGames = {
  search: { query: '', loading: false, error: null, data: [] },
  detail: { loading: false, error: null, data: null },
};

function gamesReducer(state = initialGames, action) {
  switch (action.type) {
    case SEARCH_GAMES_STARTED:
      return { ...state, search: { query: action.payload.query, loading: true, error: null, data: [] } };
    case SEARCH_GAMES_SUCCESS:
      return { ...state, search: { ...state.search, loading: false, error: null, data: action.payload.data } };
    case SEARCH_GAMES_FAILURE:
      return { ...state, search: { ...state.search, loading: false, error: action.payload.error, data: [] } };
    case FETCH_GAME_STARTED:
      return { ...state, detail: { loading: true, error: null, data: null } };
    case FETCH_GAME_SUCCESS:
      return { ...state, detail: { loading: false, error: null, data: action.payload.data } };
    case FETCH_GAME_FAILURE:
      return { ...state, detail: { loading: false, error: action.payload.error, data: null } };
    case LOGOUT:
      return initialGames;
    default:
      return state;
  }
}
export default gamesReducer;
