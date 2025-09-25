import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  EffectCoverflow,
  Pagination,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./testimonial.css";
import Tomal from "./../../assets/Tomal_web.jpg";
import Abdur from "./../../assets/Abdur_Rouf_web.jpg";
import Akhi from "./../../assets/Akhi_web.jpg";
import Suborna from "./../../assets/Subarna_web.jpg";
import Sarah from "./../../assets/Sarah_web.jpg";
import Mithila from "./../../assets/Mithila_web.jpg";
const testimonials = [
  {
    name: "Arefin Tomal",
    location: "Banani",
    text: "Kathbiraly is one of the fastest-growing e-commerce platforms in Bangladesh with a great product range and service.",
    image: Tomal,
  },
  {
    name: "Jannatul Akhi",
    location: "Dhanmondi",
    text: "Amazing experience! Fast delivery and the overall service was beyond expectations. Highly satisfied.",
    image: Akhi,
  },
  {
    name: "Abdur Rouf",
    location: "Gulshan",
    text: "One of the best online shopping platforms in Bangladesh—smooth process and excellent product quality.",
    image: Abdur,
  },
  {
    name: "Subarna Roy",
    location: "Mirpur",
    text: "Very reliable! Timely delivery and impressive customer service make shopping here a great experience.",
    image: Suborna,
  },
  {
    name: "Sarah Sadia Hasan",
    location: "Uttara",
    text: "Shopping here is always pleasant—fast service, good products, and a platform I can fully trust.",
    image: Sarah,
  },
  {
    name: "Mithila Rahman",
    location: "Uttara",
    text: "Love this platform! Easy to use, quick delivery, and consistently dependable service every time.",
    image: Mithila,
  },
];

const TestimonialCarousel = () => {
  return (
    <div className="relative bg-[#111827] text-white mt-5 py-10 md:py-15 px-6 md:px-12 rounded-3xl overflow-hidden container mx-auto ">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-[#fca311]">Testimonial</h2>
        <p className="text-sm text-gray-400 mt-2">what customer say about us</p>
        <div className="w-12 mx-auto mt-2 border-b-2 border-white/30" />
      </div>

      {/* Swiper */}
      <Swiper
        loop={true}
        // loopFillGroupWithBlank={true}
        pagination={{
          clickable: true,
        }}
        autoplay={{ delay: 1800 }}
        navigation={true}
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="mySwiper"
        effect={"coverflow"}
        coverflowEffect={{
          rotate: 10,
          stretch: 50,
          depth: 200,
          modifier: 1,
          slideShadows: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 130,
          },
        }}
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide className="swiper-slide ">
            <div className="px-5">
              <div className="testimonials-profile-circle flex flex-col">
                <p>{testimonial.text}</p>
                <img
                  src={testimonial.image}
                  alt="testimonial-avatar"
                  className="testimonial-avatar object-cover top-0"
                />
              </div>

              <h6 className="review-by my-5">- {testimonial.name}</h6>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialCarousel;
