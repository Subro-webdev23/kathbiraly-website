import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from 'swiper/modules';
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { useEffect, useState } from "react";
import { getCategories } from "../../api/categoryApi";
import { Link } from "react-router-dom";
const Banner = () => {

    const [categories, setCategories] = useState([]);

    useEffect(() => {
        // fetch("/goods.json")
        //     .then((res) => res.json())
        //     .then((data) => {
        //         // Extract unique category names
        //         const uniqueCategories = [...new Set(data.map(item => item.category))];
        //         setCategories(uniqueCategories);
        //     });
        getCategories()
            .then((data) => {
                setCategories(data.data);
            })
            .catch((error) => {
                console.error("Error fetching users:", error);
            });
    }, []);
    const slides = [
        {
            id: 1,
            image: "https://i.ibb.co.com/wh1N6hxm/REF-Website-Banner-1.jpg",
            alt: "REF-Website-Banner",
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
            alt: "signature-time-pieces-big-banner",
        },
        {
            id: 3,
            image: "https://i.ibb.co.com/mr7Ysfd5/big-banner-copy-3-1-2.jpg",
            alt: "Sale is live now",
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
            alt: "TV-Big-Banner",
        },
        {
            id: 5,
            image: "https://i.ibb.co.com/VcXB7mgw/Mac-Big-Banner-1.jpg",
            alt: ""
        },
        {
            id: 6,
            image: "https://i.ibb.co.com/Y7Kk1WTt/Big-Banner-1-1.jpg",
            alt: ""
        },
        {
            id: 7,
            image: "https://i.ibb.co.com/24SQfyQ/Home-makeover-Big-Banner-banner-1.jpg",
            alt: ""
        },
        {
            id: 8,
            image: "https://i.ibb.co.com/WqCygVR/Mobile-Fest-big-banner-1.jpg",
            alt: ""
        },
        {
            id: 9,
            image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
            alt: ""
        },
    ];
    return (
        <div className="max-w-7xl mx-auto ">
            <div className="flex h-[200px] md:h-[300px]">
                {/* Left Category Menu */}
                <div className="w-1/4 bg-white hidden md:block shadow p-4">
                    <ul className="space-y-2">
                        {categories.slice(0, 9).map((cat, index) => (
                            <li
                                key={index}
                            >
                                <Link to={`/products?category=${cat.name}`} 
                                className="flex justify-between items-center cursor-pointer hover:text-orange-500">
                                    <span>{cat.name}</span>
                                    <span>{">"}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <Swiper
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000 }}
                    modules={[Pagination, Autoplay]}
                    className="mySwiper flex-1"
                >
                    {slides.map(slide => (
                        <SwiperSlide key={slide.id}>
                            <img
                                src={slide.image}
                                alt={slide.alt || `Slide ${slide.id}`}
                                className="w-full h-[300px] object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default Banner;