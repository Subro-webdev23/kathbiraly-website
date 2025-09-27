import axios from 'axios';
import { FETCH_CATEGORIES_SUCCESS, SEARCH_CATEGORIES } from './categoryTypes';
import domain from '../../api/domain';
import { fetchBrowserIp } from '../../api/gtagApi';

export const fetchCategories = () => {
    return (dispatch) => {
        axios
            .get(`${domain}/categories`)
            .then(response => {
                dispatch(fetchCategoriesSuccess(response.data.data))
            })
            .catch(error => {
            })
        fetchBrowserIp();
    }
}


export const fetchCategoriesSuccess = categories => {
    return {
        type: FETCH_CATEGORIES_SUCCESS,
        payload: categories
    }
}

export const searchCategories = categoryName => {
    return {
        type: SEARCH_CATEGORIES,
        payload: categoryName
    }
}
