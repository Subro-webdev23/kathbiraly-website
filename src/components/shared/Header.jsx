import React from "react";
import TopBar from "./TopBar";
import Navbar from "./Navbar";
import Banner from "../Home/Banner";

const Header = () => {
  return (
    <div className="sticky top-0 z-50">
      {/* <TopBar /> */}
      <Navbar />
    </div>
  );
};

export default Header;
