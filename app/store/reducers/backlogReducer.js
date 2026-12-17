import {
  FETCH_BACKLOG_STARTED, FETCH_BACKLOG_SUCCESS, FETCH_BACKLOG_FAILURE,
  BACKLOG_ADDED, BACKLOG_UPDATED, BACKLOG_REMOVED, BACKLOG_ERROR, BACKLOG_ERROR_CLEARED,
} from '../actions/BacklogActions';
import { LOGOUT } from '../actions/AuthActions';


export const initialBacklog = { loading: false, error: null, opError: null, data: [] };

function backlogReducer(state = initialBacklog, action) {
  switch (action.type) {
    case FETCH_BACKLOG_STARTED:
      return { ...state, loading: true, error: null };
    case FETCH_BACKLOG_SUCCESS:
      return { ...state, loading: false, error: null, data: action.payload.data };
    case FETCH_BACKLOG_FAILURE:
      return { ...state, loading: false, error: action.payload.error };
    case BACKLOG_ADDED:

      return state.data.some((i) => i.id === action.payload.item.id)
          ? state
          : { ...state, data: [action.payload.item, ...state.data] };
    case BACKLOG_UPDATED:
      return {
        ...state,
        data: state.data.map((i) => (i.id === action.payload.item.id ? action.payload.item : i)),
      };
    case BACKLOG_REMOVED:
      return { ...state, data: state.data.filter((i) => i.id !== action.payload.id) };
    case BACKLOG_ERROR:
      return { ...state, opError: action.payload.error };
    case BACKLOG_ERROR_CLEARED:
      return { ...state, opError: null };
    case LOGOUT:
      return initialBacklog;
    default:
      return state;
  }
}
export default backlogReducer;