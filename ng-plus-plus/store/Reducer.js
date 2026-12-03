import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './reducers/authReducer';
import gamesReducer from './reducers/gamesReducer';
import reviewsReducer from './reducers/reviewsReducer';
import backlogReducer from './reducers/backlogReducer';

const reducer = combineReducers({
  auth: authReducer,
  games: gamesReducer,
  reviews: reviewsReducer,
  backlog: backlogReducer,
});

export default reducer;
