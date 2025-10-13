import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import image1 from "./../../assets/KCWebBanner03.jpg"
import image2 from "./../../assets/KCWebBanner04.jpg"
import { link } from "framer-motion/client";
import { Link, useNavigate } from "react-router-dom";


const BannerSlider = () => {
    const [loading, setLoading] = useState(true);
    const [slides, setSlides] = useState([]);
    // const navegate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            const fetchedSlides = [
                {
                    id: 1,
                    image: image1,
                    alt: "Grinder Machine",
                    link: "https://kathbiraly.com/product-details/58/Kitchen/Mini%20High%20Power%20Electric%20Grinder%20Machine"
                },
                {
                    id: 2,
                    image: image2,
                    alt: "Masic Brhush",
                    link: "https://kathbiraly.com/product-details/50/Kitchen/5-in-1%20Magic%20Cleaning%20Brush%20(Electric%20Cleaning%20Brush%20for%20Kitchen%20%26%20Home)"
                },
                {
                    id: 3,
                    image: image1,
                    alt: "Grinder Machine",
                    link: "https://kathbiraly.com/product-details/58/Kitchen/Mini%20High%20Power%20Electric%20Grinder%20Machine"
                },
                {
                    id: 4,
                    image: image2,
                    alt: "Masic Brhush",
                    link: "https://kathbiraly.com/product-details/50/Kitchen/5-in-1%20Magic%20Cleaning%20Brush%20(Electric%20Cleaning%20Brush%20for%20Kitchen%20%26%20Home)"
                },
            ];
            setSlides(fetchedSlides);
            setLoading(false);
        }, 100);

        return () => clearTimeout(timer);
    }, []);
    const handleJackpot = (link) => {
        window.open(link, "_blank");
    }
    return (
        <div className="max-w-7xl mx-auto">
            <div className="relative w-full max-w-full overflow-hidden py-3 md:py-5 px-2 md:px-15">
                <Swiper
                    modules={[Autoplay, Navigation, Pagination]}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    navigation={{
                        prevEl: ".custom-prev",
                        nextEl: ".custom-next",
                    }}
                    slidesPerView={1}
                    spaceBetween={24}
                    breakpoints={{
                        640: { slidesPerView: 1.2 },
                        1024: { slidesPerView: 2, spaceBetween: 32 },
                    }}
                    className="py-2"
                >
                    {loading
                        ? [...Array(3)].map((_, index) => (
                            <SwiperSlide key={index}>
                                <div className="rounded-xl overflow-hidden shadow-lg p-2 md:p-3 border-2 border-dashed border-gray-300">
                                    <Skeleton height={125} className="block rounded-xl" />
                                </div>
                            </SwiperSlide>
                        ))
                        : slides.map((s) => (
                            <SwiperSlide key={s.id}>
                                <button className="rounded-xl cursor-pointer overflow-hidden shadow-lg p-2 md:p-3 border-2 border-dashed border-amber-500">
                                    <img
                                        onClick={() => handleJackpot(s.link)}
                                        src={s.image}
                                        alt={s.alt}
                                        className="w-full h-[100px] md:h-[130px] object-fill md:object-cover block rounded-xl"
                                    />
                                </button>
                            </SwiperSlide>
                        ))}
                </Swiper>

                {/* Custom arrows */}
                <button
                    className="custom-prev absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-gray-300 transition decoration px-3 py-3 rounded-full shadow flex items-center justify-center"
                    aria-label="Previous"
                >
                    <HiChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
                <button
                    className="custom-next absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/20 hover:bg-gray-300 transition decoration px-3 py-3 rounded-full shadow flex items-center justify-center"
                    aria-label="Next"
                >
                    <HiChevronRight className="w-6 h-6 text-gray-700" />
                </button>
            </div>
        </div>
    );
};

export default BannerSlider;