import {
  FETCH_REVIEWS_STARTED, FETCH_REVIEWS_SUCCESS, FETCH_REVIEWS_FAILURE,
  REVIEW_ADDED, REVIEW_UPDATED, REVIEW_DELETED, REVIEWS_ERROR, REVIEWS_ERROR_CLEARED,
} from '../actions/ReviewActions';
import { LOGOUT } from '../actions/AuthActions';


export const initialReviews = { loading: false, error: null, opError: null, data: [] };

function reviewsReducer(state = initialReviews, action) {
  switch (action.type) {
    case FETCH_REVIEWS_STARTED:

      return { ...state, loading: true, error: null, data: [] };
    case FETCH_REVIEWS_SUCCESS:
      return { ...state, loading: false, error: null, data: action.payload.data };
    case FETCH_REVIEWS_FAILURE:
      return { ...state, loading: false, error: action.payload.error, data: [] };
    case REVIEW_ADDED:
      return { ...state, data: [action.payload.review, ...state.data] };
    case REVIEW_UPDATED:
      return {
        ...state,
        data: state.data.map((r) => (r.id === action.payload.review.id ? action.payload.review : r)),
      };
    case REVIEW_DELETED:
      return { ...state, data: state.data.filter((r) => r.id !== action.payload.id) };
    case REVIEWS_ERROR:
      return { ...state, opError: action.payload.error };
    case REVIEWS_ERROR_CLEARED:
      return { ...state, opError: null };
    case LOGOUT:
      return initialReviews;
    default:
      return state;
  }
}
export default reviewsReducer;