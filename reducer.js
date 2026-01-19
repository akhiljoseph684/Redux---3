const { combineReducers } = window.Redux;

import countReducer from "./countReducer.js";
import increseBy10 from "./increseBy10.js";

const reducer = combineReducers({
    count: countReducer,
    count10: increseBy10
})

export default reducer