import { createStore, combineReducers } from "redux";
import reducer from "./reducer";

const rootReducer = combineReducers({
  board: reducer
});

const store = createStore(rootReducer);

export default store;
