
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function Hero() {
  const banners = [
    "/images/banner1.png",
    "/images/banner3.png",
    "/images/banner4.png",
    "/images/banner5.png",
    "/images/banner6.png",
    "/images/banner7.png",
    "/images/banner8.png",
    "/images/banner9.png",
    "/images/banner10.png",
    "/images/banner11.png",
    "/images/banner12.png",
    "/images/banner13.png",
    "/images/banner14.png",
  ];

  return (
    <div data-aos="fade-up" className="w-full overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        speed={800}
        className="hero-swiper"
      >
        {banners.map((banner, index) => (
          <SwiperSlide key={index}>
            <div className="overflow-hidden">
              <img
                src={banner}
                alt={`Banner ${index + 1}`}
                className="w-full h-auto transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Hero;
