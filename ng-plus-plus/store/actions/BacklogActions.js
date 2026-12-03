export const FETCH_BACKLOG_STARTED = 'FETCH_BACKLOG_STARTED';
export const FETCH_BACKLOG_SUCCESS = 'FETCH_BACKLOG_SUCCESS';
export const FETCH_BACKLOG_FAILURE = 'FETCH_BACKLOG_FAILURE';
export const BACKLOG_ADDED = 'BACKLOG_ADDED';
export const BACKLOG_UPDATED = 'BACKLOG_UPDATED';
export const BACKLOG_REMOVED = 'BACKLOG_REMOVED';

// estados possíveis de um jogo
export const STATUS = {
  BACKLOG: 'backlog',
  PLAYING: 'playing',
  COMPLETED: 'completed',
  DROPPED: 'dropped',
};

export function fetchBacklogStarted() {
  return { type: FETCH_BACKLOG_STARTED };
}
export function fetchBacklogSuccess(items) {
  return { type: FETCH_BACKLOG_SUCCESS, payload: { data: [...items] } };
}
export function fetchBacklogFailure(message) {
  return { type: FETCH_BACKLOG_FAILURE, payload: { error: message } };
}
export function backlogAdded(item) {
  return { type: BACKLOG_ADDED, payload: { item } };
}
export function backlogUpdated(item) {
  return { type: BACKLOG_UPDATED, payload: { item } };
}
export function backlogRemoved(id) {
  return { type: BACKLOG_REMOVED, payload: { id } };
}
