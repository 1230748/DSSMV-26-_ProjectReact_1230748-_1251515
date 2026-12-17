export const FETCH_REVIEWS_STARTED = 'FETCH_REVIEWS_STARTED';
export const FETCH_REVIEWS_SUCCESS = 'FETCH_REVIEWS_SUCCESS';
export const FETCH_REVIEWS_FAILURE = 'FETCH_REVIEWS_FAILURE';
export const REVIEW_ADDED = 'REVIEW_ADDED';
export const REVIEW_UPDATED = 'REVIEW_UPDATED';
export const REVIEW_DELETED = 'REVIEW_DELETED';
export const REVIEWS_ERROR = 'REVIEWS_ERROR';
export const REVIEWS_ERROR_CLEARED = 'REVIEWS_ERROR_CLEARED';

export function fetchReviewsStarted() {
  return { type: FETCH_REVIEWS_STARTED };
}
export function fetchReviewsSuccess(reviews) {
  return { type: FETCH_REVIEWS_SUCCESS, payload: { data: [...reviews] } };
}
export function fetchReviewsFailure(message) {
  return { type: FETCH_REVIEWS_FAILURE, payload: { error: message } };
}
export function reviewAdded(review) {
  return { type: REVIEW_ADDED, payload: { review } };
}
export function reviewUpdated(review) {
  return { type: REVIEW_UPDATED, payload: { review } };
}
export function reviewDeleted(id) {
  return { type: REVIEW_DELETED, payload: { id } };
}
// Erro de uma operação (create/update/delete). NÃO mexe nas reviews já carregadas.
export function reviewsError(message) {
  return { type: REVIEWS_ERROR, payload: { error: message } };
}
export function reviewsErrorCleared() {
  return { type: REVIEWS_ERROR_CLEARED };
}