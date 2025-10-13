import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { useEffect, useState } from "react";
import { getCategories } from "../../api/categoryApi";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import 'react-loading-skeleton/dist/skeleton.css'
import { useSelector } from "react-redux";
import image1 from "./../../assets/Banner/TopBanner2-02.jpg"
import image2 from "./../../assets/Banner/TopBanner2-03.jpg"
import image3 from "./../../assets/Banner/TopBanner2-04.jpg"
import image4 from "./../../assets/Banner/TopBanner2-05.jpg"

const Banner = () => {
  const categories = useSelector((state) => state.category.categories);
  const [loading, setLoading] = useState(false);
  const isSidebarOpen = useSelector((state) => state.sidebar.isSidebarOpen);


  // useEffect(() => {
  //   setLoading(true)
  //   getCategories()
  //     .then((data) => {
  //       setCategories(data.data);
  //       setLoading(false)
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching users:", error);
  //       setLoading(false)
  //     });

  // }, []);
  const slides = [
    {
      id: 1,
      image: image1,
      alt: "VISION Rice Cooker 1.8 L REL-40-06 SS Red (Double Pot)",
      link: "https://kathbiraly.com/product-details/57/Kitchen/%20Rice%20Cooker%203.0%20Liter%20REL-50-05%20SS%20(Double%20Pot)"

    },
    {
      id: 2,
      image: image2,
      alt: "Mini High Power Electric Grinder Machine",
      link: "https://kathbiraly.com/product-details/58/Kitchen/Mini%20High%20Power%20Electric%20Grinder%20Machine"
    },
    {
      id: 3,
      image: image3,
      alt: "5in1 Magic Brush",
      link: "https://kathbiraly.com/product-details/50/Kitchen/5-in-1%20Magic%20Cleaning%20Brush%20(Electric%20Cleaning%20Brush%20for%20Kitchen%20%26%20Home)"
    },
    {
      id: 4,
      image: image4,
      alt: "Vision Electric Kettle",
      link: "https://kathbiraly.com/product-details/48/Kitchen/Electric%20Kettle%201.8%20Liter%20VIS-EK-018%20(Glass)"
    },

  ];
  return (
    <div className="max-w-7xl mx-auto ">
      <div className="flex h-[135px] md:h-[330px]">
        {/* Left Category Menu */}

        <div className={` bg-white  shadow transition-all duration-500 ease-in-out ${isSidebarOpen ? "w-0 overflow-hidden p-0" : "w-1/4"
          }`}>
          {loading ? (
            <ul className="space-y-2">
              {[...Array(3)].map((_, index) => (
                <li key={index}>
                  <Skeleton height={20} />
                </li>
              ))}
            </ul>
          ) : (

            <ul className="space-y-2">
              {categories.map((cat, index) => (
                <li key={index}>
                  <Link
                    to={`/products?category=${cat.name}`}
                    className="flex justify-between items-center cursor-pointer hover:text-orange-500"
                  >
                    <span>{cat.name}</span>
                    <span>{">"}</span>
                  </Link>
                </li>
              ))}
            </ul>

          )}

        </div>
        <Swiper
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          speed={1000}
          modules={[Pagination, Autoplay]}
          className={`mySwiper  ${isSidebarOpen ? "w-full" : "flex-1"}`}
        >
          {loading ? (
            [...Array(3)].map((_, index) => (
              <SwiperSlide key={index}>
                <div >
                  <Skeleton height={350} className="block" />
                </div>
              </SwiperSlide>
            ))
          ) : (
            slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <Link to={slide.link} >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="w-full h-[150px] md:h-[350px] object-fill md:object-cover block "
                  />
                </Link>
              </SwiperSlide>
            ))
          )}
        </Swiper>
      </div>
    </div>
  );
};

export default Banner;
