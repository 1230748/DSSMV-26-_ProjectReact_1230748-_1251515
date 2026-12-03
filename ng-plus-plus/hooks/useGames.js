import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeHTTPRequest, buildRequest } from '../service/Service';
import { ENDPOINTS } from '../config/api';
import {
  searchGamesStarted, searchGamesSuccess, searchGamesFailure,
  fetchGameStarted, fetchGameSuccess, fetchGameFailure,
} from '../store/actions/GameActions';

// lista de resultados da pesquisa (Read)
export function useGames() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const { query, loading, error, data } = useSelector((state) => state.games.search);

  const searchGames = useCallback((text) => {
    if (!text || text.trim().length < 2) {
      return;
    }
    dispatch(searchGamesStarted(text));
    makeHTTPRequest(
      ENDPOINTS.SEARCH_GAMES(text),
      buildRequest('GET', token),
      (res) => dispatch(searchGamesSuccess(res)),
      (message) => dispatch(searchGamesFailure(message)),
    );
  }, [dispatch, token]);

  return { query, loading, error, data, searchGames };
}

// detalhe de um jogo (Read)
export function useGame() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);
  const { loading, error, data } = useSelector((state) => state.games.detail);

  const fetchGame = useCallback((id) => {
    dispatch(fetchGameStarted());
    makeHTTPRequest(
      ENDPOINTS.GAME(id),
      buildRequest('GET', token),
      (res) => dispatch(fetchGameSuccess(res)),
      (message) => dispatch(fetchGameFailure(message)),
    );
  }, [dispatch, token]);

  return { loading, error, data, fetchGame };
}
