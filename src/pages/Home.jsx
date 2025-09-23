import Banner from "../components/Home/Banner";
import BannerSlider from "../components/Home/BannerSlider";
import Category from "../components/Home/Category";
import DiscountProducts from "../components/Home/DiscountProducts";
import HomeCategory from "../components/Home/HomeCategory";
import Men from "../components/Home/Men";
import Recommended from "../components/Home/Recommended";
import TestimonialCarousel from "../components/Home/TestimonialCarousel";
import Women from "../components/Home/Women";
import CompanyInfo from "../components/shared/CompanyInfo";
import ScrollToTopButton from "../components/shared/ScrollToTopButton";

const Home = () => {
  return (
    <div>
      <Banner />
      <BannerSlider />
      <div className="px-2">
        <DiscountProducts />
        {/* <Women /> */}
        <HomeCategory />
        {/* <BannerSlider /> */}
        {/* <Men /> */}
        <TestimonialCarousel />
        <Recommended />
        <CompanyInfo />
      </div>
    </div>
  );
};

export default Home;
