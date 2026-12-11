import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeHTTPRequest, buildRequest } from '../service/Service';
import { ENDPOINTS } from '../config/api';
import { haptics } from '../utils/haptics';
import {
  fetchBacklogStarted, fetchBacklogSuccess, fetchBacklogFailure,
  backlogAdded, backlogUpdated, backlogRemoved, STATUS,
} from '../store/actions/BacklogActions';

// CRUD completo do backlog / estados de jogo
export function useBacklog() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const { loading, error, data } = useSelector((state) => state.backlog);
  const onError = (message) => dispatch(fetchBacklogFailure(message));

  const fetchBacklog = useCallback(() => {
    dispatch(fetchBacklogStarted());
    makeHTTPRequest(
        ENDPOINTS.BACKLOG,
        buildRequest('GET', token),
        (res) => dispatch(fetchBacklogSuccess(res)),
        onError,
    );
  }, [dispatch, token]);

  const addToBacklog = useCallback((game) => {
    makeHTTPRequest(
        ENDPOINTS.BACKLOG,
        buildRequest('POST', token, { gameId: game.id, name: game.name, cover: game.cover, status: STATUS.BACKLOG }),
        (res) => dispatch(backlogAdded(res)),
        onError,
    );
  }, [dispatch, token]);

  const changeStatus = useCallback((id, status) => {
    makeHTTPRequest(
        ENDPOINTS.BACKLOG_ITEM(id),
        buildRequest('PUT', token, { status }),
        (res) => {
          dispatch(backlogUpdated(res));
          if (status === STATUS.COMPLETED) {
            haptics.success(); // feedback ao completar um jogo
          }
        },
        onError,
    );
  }, [dispatch, token]);

  const removeFromBacklog = useCallback((id) => {
    makeHTTPRequest(
        ENDPOINTS.BACKLOG_ITEM(id),
        buildRequest('DELETE', token),
        () => dispatch(backlogRemoved(id)),
        onError,
    );
  }, [dispatch, token]);

  return { loading, error, data, fetchBacklog, addToBacklog, changeStatus, removeFromBacklog };
}