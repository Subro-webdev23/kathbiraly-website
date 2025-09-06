import { ADD_TO_CART, DECREAMENT_QTY_FROM_CART, INCREMENT_QTY_FROM_CART, REMOVE_CART, REMOVE_FROM_CART } from "./cartTypes"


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

export const removeCart = () => {
    return {
        type: REMOVE_CART
    }
}

export const decreamentQtyFromCart = product => {
    return {
        type: DECREAMENT_QTY_FROM_CART,
        payload: product
    }
}

export const incrementQtyFromCart = product => {
    return {
        type: INCREMENT_QTY_FROM_CART,
        payload: product
    }
}