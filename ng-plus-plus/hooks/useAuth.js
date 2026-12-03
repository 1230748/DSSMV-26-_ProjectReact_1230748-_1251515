import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeHTTPRequest, buildRequest } from '../service/Service';
import { ENDPOINTS } from '../config/api';
import { loginStarted, loginSuccess, loginFailure, logout as logoutAction } from '../store/actions/AuthActions';

export function useAuth() {
  const dispatch = useDispatch();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  const authenticate = useCallback((url, credentials) => {
    dispatch(loginStarted());
    const success = (res) => dispatch(loginSuccess(res.user, res.token));
    const failure = (message) => dispatch(loginFailure(message));
    makeHTTPRequest(url, buildRequest('POST', null, credentials), success, failure);
  }, [dispatch]);

  const login = useCallback((email, password) => authenticate(ENDPOINTS.LOGIN, { email, password }), [authenticate]);
  const register = useCallback((username, email, password) =>
    authenticate(ENDPOINTS.REGISTER, { username, email, password }), [authenticate]);
  const logout = useCallback(() => dispatch(logoutAction()), [dispatch]);

  return { user, token, loading, error, login, register, logout };
}
