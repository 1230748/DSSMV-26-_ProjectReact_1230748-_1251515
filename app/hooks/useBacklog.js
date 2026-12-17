import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeHTTPRequest, buildRequest } from '../service/Service';
import { ENDPOINTS } from '../config/api';
import { haptics } from '../utils/haptics';
import {
  fetchBacklogStarted, fetchBacklogSuccess, fetchBacklogFailure,
  backlogAdded, backlogUpdated, backlogRemoved, backlogError, backlogErrorCleared, STATUS,
} from '../store/actions/BacklogActions';


export function useBacklog() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const { loading, error, opError, data } = useSelector((state) => state.backlog);


  const onError = useCallback((message) => dispatch(backlogError(message)), [dispatch]);
  const clearOpError = useCallback(() => dispatch(backlogErrorCleared()), [dispatch]);

  const fetchBacklog = useCallback(() => {
    dispatch(fetchBacklogStarted());
    makeHTTPRequest(
        ENDPOINTS.BACKLOG,
        buildRequest('GET', token),
        (res) => dispatch(fetchBacklogSuccess(res)),
        (message) => dispatch(fetchBacklogFailure(message)),
    );
  }, [dispatch, token]);

  const addToBacklog = useCallback((game) => {
    makeHTTPRequest(
        ENDPOINTS.BACKLOG,
        buildRequest('POST', token, { gameId: game.id, name: game.name, cover: game.cover, status: STATUS.BACKLOG }),
        (res) => {
          dispatch(backlogAdded(res));
          haptics.light();
        },
        onError,
    );
  }, [dispatch, token, onError]);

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
  }, [dispatch, token, onError]);

  const removeFromBacklog = useCallback((id) => {
    makeHTTPRequest(
        ENDPOINTS.BACKLOG_ITEM(id),
        buildRequest('DELETE', token),
        () => dispatch(backlogRemoved(id)),
        onError,
    );
  }, [dispatch, token, onError]);


  const isInBacklog = useCallback(
      (gameId) => data.some((item) => String(item.gameId) === String(gameId)),
      [data],
  );

  return {
    loading, error, opError, data,
    fetchBacklog, addToBacklog, changeStatus, removeFromBacklog, clearOpError, isInBacklog,
  };
}