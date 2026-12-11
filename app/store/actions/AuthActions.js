export const LOGIN_STARTED = 'LOGIN_STARTED';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';
export const LOGOUT = 'LOGOUT';
export const SESSION_RESTORED = 'SESSION_RESTORED'; // havia sessão guardada no telemóvel
export const SESSION_CHECKED = 'SESSION_CHECKED';   // não havia sessão guardada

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
export function sessionRestored(user, token) {
  return { type: SESSION_RESTORED, payload: { user, token } };
}
export function sessionChecked() {
  return { type: SESSION_CHECKED };
}