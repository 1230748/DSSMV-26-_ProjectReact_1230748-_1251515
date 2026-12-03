import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { makeHTTPRequest, buildRequest } from '../service/Service';
import { ENDPOINTS } from '../config/api';
import {
  fetchReviewsStarted, fetchReviewsSuccess, fetchReviewsFailure,
  reviewAdded, reviewUpdated, reviewDeleted,
} from '../store/actions/ReviewActions';

// CRUD completo de reviews
export function useReviews() {
  const dispatch = useDispatch();
  const { token, user } = useSelector((state) => state.auth);
  const { loading, error, data } = useSelector((state) => state.reviews);
  const onError = (message) => dispatch(fetchReviewsFailure(message));

  // Read
  const fetchReviews = useCallback((gameId) => {
    dispatch(fetchReviewsStarted());
    makeHTTPRequest(
      ENDPOINTS.GAME_REVIEWS(gameId),
      buildRequest('GET', token),
      (res) => dispatch(fetchReviewsSuccess(res)),
      (message) => dispatch(fetchReviewsFailure(message)),
    );
  }, [dispatch, token]);

  // Create
  const createReview = useCallback((gameId, rating, text) => {
    makeHTTPRequest(
      ENDPOINTS.REVIEWS,
      buildRequest('POST', token, { gameId, rating, text }),
      (res) => dispatch(reviewAdded(res)),
      onError,
    );
  }, [dispatch, token]);

  // Update
  const updateReview = useCallback((id, rating, text) => {
    makeHTTPRequest(
      ENDPOINTS.REVIEW(id),
      buildRequest('PUT', token, { rating, text }),
      (res) => dispatch(reviewUpdated(res)),
      onError,
    );
  }, [dispatch, token]);

  // Delete
  const deleteReview = useCallback((id) => {
    makeHTTPRequest(
      ENDPOINTS.REVIEW(id),
      buildRequest('DELETE', token),
      () => dispatch(reviewDeleted(id)),
      onError,
    );
  }, [dispatch, token]);

  return { userId: user ? user.id : null, loading, error, data, fetchReviews, createReview, updateReview, deleteReview };
}
