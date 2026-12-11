import {
  LOGIN_STARTED, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT, SESSION_RESTORED, SESSION_CHECKED,
} from '../actions/AuthActions';

// restoring = true enquanto a app ainda está a ler a sessão guardada (evita piscar o ecrã de login)
export const initialAuth = { restoring: true, loading: false, error: null, user: null, token: null };
const loggedOut = { ...initialAuth, restoring: false };

function authReducer(state = initialAuth, action) {
  switch (action.type) {
    case LOGIN_STARTED:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return { restoring: false, loading: false, error: null, user: action.payload.user, token: action.payload.token };
    case LOGIN_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case SESSION_RESTORED:
      return { restoring: false, loading: false, error: null, user: action.payload.user, token: action.payload.token };
    case SESSION_CHECKED:
      return { ...state, restoring: false };
    case LOGOUT:
      return loggedOut;
    default:
      return state;
  }
}
export default authReducer;