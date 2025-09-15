import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import TopLoader from "./TopLoader";

const PageLoader = () => {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => setLoading(false), 800);

    return () => clearTimeout(timeout);
  }, [location]);

  return <TopLoader isLoading={loading} />;
};

export default PageLoader;
