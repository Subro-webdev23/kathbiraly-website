import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import ShoppingCart from "../pages/ShoppingCart";
import CheckoutPage from "../pages/CheckoutPage";
import Products from "../pages/Products";
import ThankYouPage from "../pages/ThankYouPage";
import CartItem from "../components/cart/CartItem";
import Checkout from "../components/Checkout-12/Checkout";
import PaymentMethod from "../components/Checkout-12/Payment Method/PaymentMethod";
import PaymentSuccess from "../components/Checkout-12/Payment Success/PaymentSuccess";
import Discounted from "../components/Checkout-12/Discounted/Discounted";
import ProductDetails from "../components/ProductDetails/ProductDetails";
import ShippingAddress from "../components/Checkout-12/ShippingAddress/ShippingAddress";
import AboutUs from "../pages/AboutUs";
import ReturnRefund from "../pages/ReturnRefund";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import ContactUs from "../pages/ContactUs";
import TermsCondition from "../pages/TermsConditions";
import DeliveryPolicy from "../pages/DeliveryPolicy";
import CampaignForm from "../pages/Campaign";
import Combo from "../pages/Combo";
import ProductNotFound from "../pages/ProductNotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/cart",
        element: <ShoppingCart />,
      },
      {
        path: "/checkout",
        element: <CheckoutPage />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/thank-you",
        element: <ThankYouPage />,
      },
      // {
      //     path: '/cart',
      //     element: <CartItem />
      // },
      {
        path: "/shipping",
        element: (
          <Checkout>
            <ShippingAddress />
          </Checkout>
        ),
      },
      {
        path: "/payment-method",
        element: (
          <Checkout>
            <PaymentMethod />
          </Checkout>
        ),
      },
      {
        path: "/payment-success",
        element: (
          <Checkout>
            <PaymentSuccess />
            {/* <Discounted /> */}
          </Checkout>
        ),
      },
      {
        path: "/product-details/:id/:category?/:name?",
        element: (
          <Checkout>
            <ProductDetails />
          </Checkout>
        ),
      },
      {
        path: "/product-details",
        element: (
          <Checkout>
            <ProductDetails />
          </Checkout>
        ),
      },
      {
        path: "/about-us",
        element: <AboutUs />,
      },
      {
        path: "/return-refund",
        element: <ReturnRefund />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/contact-us",
        element: <ContactUs />,
      },
      {
        path: "/terms-conditions",
        element: <TermsCondition />,
      },
      {
        path: "/delivery-policy",
        element: <DeliveryPolicy />,
      },
      {
        path: "/campaign",
        element: <CampaignForm />,
      },
      {
        path: "/combo-products",
        element: <Combo />
      },
      {
        path: "/not-found",
        element: <ProductNotFound />,
      }
    ],
  },
]);

export default router;
