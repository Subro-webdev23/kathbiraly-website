import React, { useEffect, useState } from "react";
import { campaignsData } from "../api/campaignPopup";
import CampaignForm from "../components/Campaign/CampaignForm";
import BannerSlider from "../components/Home/BannerSlider";
import OfferProduct from "../components/Campaign/OfferProduct";

const Campaign = () => {

  const [campaigns, setCampaigns] = useState({});

  useEffect(() => {
      const fetchCampaignsPopup = async () => {
        try {
          const res = await campaignsData(); 
          const allCampaign = res.data;
          const lastCampaign = allCampaign.length > 0 ? allCampaign[allCampaign.length - 1] : null;
  
          setCampaigns(lastCampaign); //
        } catch (error) {
          console.error("Error fetching campaigns:", error);
        }
      };
      fetchCampaignsPopup();
    }, []);
console.log(campaigns)
  return (
    <div>
      <CampaignForm campaigns={campaigns}/>
      <BannerSlider />
      <OfferProduct campaigns={campaigns}/>
    </div>
  );
};

export default Campaign;
