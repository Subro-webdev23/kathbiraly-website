import { incrementQtyFromCart } from "./cartActions";
import { ADD_TO_CART, DECREAMENT_QTY_FROM_CART, REMOVE_FROM_CART, REMOVE_CART, INCREMENT_QTY_FROM_CART } from "./cartTypes";

const cartProducts = JSON.parse(localStorage.getItem('cartProducts')) || {};
const initialState = {
    cartProducts
}

const cartReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            let products = productCartAdd(state.cartProducts, action.payload);
            localStorage.setItem('cartProducts', JSON.stringify(products))
            return {
                ...state,
                cartProducts: products
            }

        case DECREAMENT_QTY_FROM_CART:
            let finalProducts = productCartQtyDecrement(state.cartProducts, action.payload);
            localStorage.setItem('cartProducts', JSON.stringify(finalProducts))
            return {
                ...state,
                cartProducts: finalProducts
            }
        
        case INCREMENT_QTY_FROM_CART:
            let increamentProducts = productCartQtyIncrement(state.cartProducts, action.payload);
            localStorage.setItem('cartProducts', JSON.stringify(increamentProducts))
            return {
                ...state,
                cartProducts: increamentProducts
            }

        case REMOVE_FROM_CART:
            let totalProducts = productCartRemove(state.cartProducts, action.payload);
            localStorage.setItem('cartProducts', JSON.stringify(totalProducts))
            return {
                ...state,
                cartProducts: totalProducts
            }
        
        case REMOVE_CART:
            // localStorage.setItem('cartProducts', JSON.stringify(""))
            localStorage.removeItem("cartProducts");
            return {
                ...state,
                cartProducts: {}
            }

        default: return state

    }
}

function productCartAdd(products, product) {
    let cartQuantity = 1;
    if (products[product.name]) {
        cartQuantity = products[product.name].cartQuantity + cartQuantity;
    }
    let obj = {
        [product.name]: {
            productId: product.id,
            name: product.name,
            price: product.price,
            discountPrice: product.discountPrice,
            finalPrice: product.discountPrice ?? product.price,
            image: product.image,
            stock: product.stock,
            quantity: product.quantity,
            order_id: product?.order_id,
            campaign_id: product?.campaign_id,
            category: product.category?.name,
            cartQuantity
        }
    }
    Object.assign(products, obj)
    return { ...products }

}

function productCartQtyDecrement(products, product) {
    if (products[product.name]) {
        products[product.name].cartQuantity = products[product.name].cartQuantity - 1;
        if (!products[product.name].cartQuantity) {
            delete products[product.name];
        }
    }
    return { ...products };

}

function productCartQtyIncrement(products, product) {
    if (products[product.name]) {
        products[product.name].cartQuantity = products[product.name].cartQuantity + 1;
        if (!products[product.name].cartQuantity) {
            delete products[product.name];
        }
    }
    return { ...products };

}

function productCartRemove(products, product) {
    if (products[product.name]) {
        delete products[product.name];
    }
    return { ...products };

}

export default cartReducer;