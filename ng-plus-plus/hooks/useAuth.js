import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeHTTPRequest, buildRequest } from '../service/Service';
import { saveSession, loadSession, clearSession } from '../service/Storage';
import { ENDPOINTS } from '../config/api';
import {
  loginStarted, loginSuccess, loginFailure, logout as logoutAction, sessionRestored, sessionChecked,
} from '../store/actions/AuthActions';

export function useAuth() {
  const dispatch = useDispatch();
  const { user, token, loading, error, restoring } = useSelector((state) => state.auth);

  const authenticate = useCallback((url, credentials) => {
    dispatch(loginStarted());
    const success = (res) => {
      saveSession(res.user, res.token); // guarda no telemóvel
      dispatch(loginSuccess(res.user, res.token));
    };
    const failure = (message) => dispatch(loginFailure(message));
    makeHTTPRequest(url, buildRequest('POST', null, credentials), success, failure);
  }, [dispatch]);

  const login = useCallback((email, password) => authenticate(ENDPOINTS.LOGIN, { email, password }), [authenticate]);
  const register = useCallback((username, email, password) =>
      authenticate(ENDPOINTS.REGISTER, { username, email, password }), [authenticate]);

  const logout = useCallback(() => {
    clearSession();
    dispatch(logoutAction());
  }, [dispatch]);

  // chamado uma vez ao arrancar a app
  const restoreSession = useCallback(() => {
    loadSession().then((session) => {
      if (session && session.token) {
        dispatch(sessionRestored(session.user, session.token));
      } else {
        dispatch(sessionChecked());
      }
    });
  }, [dispatch]);

  return { user, token, loading, error, restoring, login, register, logout, restoreSession };
}