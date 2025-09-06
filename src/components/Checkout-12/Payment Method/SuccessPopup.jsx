import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import domain from "../../../api/domain";
import { useNavigate } from "react-router-dom";

const SuccessPopup = ({ data }) => {
  // console.log("Popup data:", data);
  const navigate = useNavigate();

  const handleCheckoutProduct = () => {
    console.log("Checkout Product ID:", data?.orderProducts[0]?.productId);

    window.location.href = `/product-details/${data?.orderProducts[0]?.productId}`;
  };
  const name = data?.product?.name || "Product";
  const image = data?.orderProducts[0]?.product?.CheckoutDiscountImage;
  // console.log("Popup data:", data);
  console.log("Popup image:", image);
  Swal.fire({
    html: `
      <div style="position:relative; display:inline-block; width:500px; height:300px; object-fit: cover; margin:0; padding:0;">
        <img 
          onClick="${handleCheckoutProduct}"
          src="${domain}/${image}"
          alt="${name}"
          style="width:500px; cursor: pointer; height:300px; object-fit: cover; display:block; margin:0; padding:0; border-radius:12px;"
        />
      </div>
    `,
    showConfirmButton: false,
    showCloseButton: true,
    background: "transparent", // pure image look
    customClass: {
      popup:
        "!p-0 !m-0 !shadow-none !bg-transparent !rounded-none !w-auto !h-auto",
      htmlContainer: "!p-0 !m-0",
      closeButton: "!text-red-600 !text-[40px]",
    },
    willOpen: () => {
      // এখানে inline CSS দিয়ে close button কে image-এর বাইরে সেট করলাম
      const closeBtn = document.querySelector(".swal2-close");
      if (closeBtn) {
        closeBtn.style.position = "absolute";
        closeBtn.style.top = "-10px";
        closeBtn.style.right = "-10px";
        closeBtn.style.background = "#fff";
        closeBtn.style.borderRadius = "50%";
        closeBtn.style.width = "40px";
        closeBtn.style.height = "40px";
        closeBtn.style.display = "flex";
        closeBtn.style.alignItems = "center";
        closeBtn.style.justifyContent = "center";
        closeBtn.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
      }
    },
    backdrop: "rgba(0,0,0,0.7)",
  });
};

export default SuccessPopup;
