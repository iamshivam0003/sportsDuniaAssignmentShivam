import { combineReducers, configureStore } from '@reduxjs/toolkit';
import matchSliceReducer from './slices/matchSlice';
const rootReducer = combineReducers({
  match: matchSliceReducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;
