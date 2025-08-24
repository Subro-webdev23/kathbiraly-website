import { ADD_TO_CART, DECREAMENT_QTY_FROM_CART, REMOVE_FROM_CART } from "./cartTypes"


export const cartAddProduct = (product) => {
    return {
        type: ADD_TO_CART,
        payload: product
    }
}

export const removeFromCart = product => {
    return {
        type: REMOVE_FROM_CART,
        payload: product
    }
}

export const decreamentQtyFromCart = product => {
    return {
        type: DECREAMENT_QTY_FROM_CART,
        payload: product
    }
}