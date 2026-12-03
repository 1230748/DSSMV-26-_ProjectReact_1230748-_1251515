import { LOGIN_STARTED, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT } from '../actions/AuthActions';

export const initialAuth = { loading: false, error: null, user: null, token: null };

function authReducer(state = initialAuth, action) {
  switch (action.type) {
    case LOGIN_STARTED:
      return { ...state, loading: true, error: null };
    case LOGIN_SUCCESS:
      return { loading: false, error: null, user: action.payload.user, token: action.payload.token };
    case LOGIN_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case LOGOUT:
      return initialAuth;
    default:
      return state;
  }
}
export default authReducer;
