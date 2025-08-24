import { FETCH_CATEGORIES_SUCCESS, SEARCH_CATEGORIES } from './categoryTypes';

const initialState = {
    categories: [],
    searchCategories: null
}

const categoryReducer = (state = initialState, action) => {
    switch (action.type) {
        case FETCH_CATEGORIES_SUCCESS:
            return {
                ...state,
                categories: action.payload
            }
        case SEARCH_CATEGORIES:
            let result = getSearchCategory(state.categories, action.payload);
            return {
                ...state,
                searchCategories: result
            }
        default: return state
    }
};

function getSearchCategory(currentSearchList, categoryName) {//receive array and return object
    let value = null;
    if (currentSearchList.length) {
        let res = search(currentSearchList, categoryName);
        if (res.length) {
            value = res[0];
            value['subList'] = res[0]['subCategory'];
            // delete value['subCategory'];
        } else {
            value = null;
        }
    }

    // For SubCategory Search
    if (!value && currentSearchList.length) {
        let res = searchSubCategory(currentSearchList, categoryName);
        if (res.length) {
            value = res[0];
            value['subList'] = res[0]['innerSubCategory'];
            // delete value['innerSubCategory'];
        }
    }
    return value;
}

function searchSubCategory(currentSearchList, categoryName) {
    let res;
    currentSearchList.every(category => {
        res = search(category.subCategory, categoryName);
        if (res.length) {
            return false;
        };
        return true;
    })
    return res;
}

// function searchInnerSubCategory(currentSearchList, categoryName) {
//     return search(currentSearchList, categoryName);
// }

function search(list, name) {
    let data = list.filter(category => {
        return category.name === name;
    })
    return data;
}

export default categoryReducer
