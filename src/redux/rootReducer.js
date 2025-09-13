import { combineReducers } from "redux";
import categoryReducer from "./category/categoryReducer";
import cartReducer from "./cart/cartReducer";
import userReducer from "./user/userReducer";
import sidebarReducer from "./sidebarSlice/sidebarSlice";

const rootReducer = combineReducers({
  category: categoryReducer,
  cart: cartReducer,
  sidebar: sidebarReducer,
  // user: userReducer
});

export default rootReducer;
