import { combineReducers } from 'redux';
import categoryReducer from './category/categoryReducer';
import cartReducer from './cart/cartReducer';
import userReducer from './user/userReducer';

const rootReducer = combineReducers({
    category: categoryReducer,
    cart: cartReducer,
    // user: userReducer
});


export default rootReducer
