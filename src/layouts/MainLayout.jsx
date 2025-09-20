import { Outlet } from "react-router-dom";
import TopBar from "../components/shared/TopBar";
import Navbar from "../components/shared/Navbar";
import NavLinks from "../components/shared/NavLinks";
import { Home } from "lucide-react";
import Footer from "../components/shared/Footer";
import Header from "../components/shared/Header";
import ScrollToTop from "../components/shared/ScrollToTop";
import PageLoader from "../components/TopLoader/PageLoader";

const MainLayout = () => {
  return (
    <div>
      <PageLoader />
      <Header />
      {/* <NavLinks /> */}
      <ScrollToTop />
      <div className="mt-20 md:mt-20">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
