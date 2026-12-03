export const LOGIN_STARTED = 'LOGIN_STARTED';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';
export const LOGOUT = 'LOGOUT';

export function loginStarted() {
  return { type: LOGIN_STARTED };
}
export function loginSuccess(user, token) {
  return { type: LOGIN_SUCCESS, payload: { user, token } };
}
export function loginFailure(message) {
  return { type: LOGIN_FAILURE, payload: { error: message } };
}
export function logout() {
  return { type: LOGOUT };
}
