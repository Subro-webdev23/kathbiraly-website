import React, { useEffect, useState } from "react";

const TopLoader = ({ isLoading }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (isLoading) {
      setWidth(0);
      const interval = setInterval(() => {
        setWidth((prev) => {
          if (prev < 90) return prev + 10;
          return prev;
        });
      }, 200);
      return () => clearInterval(interval);
    } else {
      setWidth(100);
      const timeout = setTimeout(() => setWidth(0), 500);
      return () => clearTimeout(timeout);
    }
  }, [isLoading]);

  return (
    <div className="fixed top-0 left-0 w-full h-[5px] bg-transparent z-[9999]">
      <div
        className="h-full bg-[#E18B1E] transition-all duration-300"
        style={{ width: `${width}%` }}
      />
    </div>
  );
};

export default TopLoader;
