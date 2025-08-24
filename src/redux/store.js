import { createStore, applyMiddleware } from 'redux'
import thunk from 'redux-thunk'
import rootReducer from './rootReducer'
import { fetchCategories } from './category/categoryActions'

const store = createStore(
    rootReducer, applyMiddleware(thunk)
)

// store.dispatch(fetchCategories());

export default store