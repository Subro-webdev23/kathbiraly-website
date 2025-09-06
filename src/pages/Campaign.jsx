import React from "react";
import CampaignForm from "../components/Campaign/CampaignForm";
import BannerSlider from "../components/Home/BannerSlider";
import OfferProduct from "../components/Campaign/OfferProduct";

const Campaign = () => {
  return (
    <div>
      <CampaignForm />
      <BannerSlider />
      <OfferProduct />
    </div>
  );
};

export default Campaign;
