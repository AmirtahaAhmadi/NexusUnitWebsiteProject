import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiper.css";

import ArrowPointer from "../icons/ArrowPointer";
import { Card } from "./Card";

const DoreHayeMoshabeh = ({ courses }) => {
  const [co, setco] = useState([]);

  useEffect(() => {
    if (!courses || courses.length === 0) return;
    setco(courses);
  }, [courses]);

  if (co.length === 0) return null;

  return (
    <div className="max-w-[1400px] ">
      <section className="w-full py-20 flex flex-col items-center mt-10 DirectionLeftToRight">

        {/* Title */}
        <div className="text-[#263238] font-[900] text-[40px] mb-10 relative dark:text-[#f9fcff]">
          دوره های مشابه
          <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-400/10 via-blue-500 to-blue-400/10"></div>
        </div>

        {/* Slider Wrapper */}
        <div className="asatid-wrapper w-full
       max-w-[1600px] px-10 md:px-16 max-[400px]:px-0 relative 
       flex justify-center items-center ">

          {/* Custom Arrows */}
          <div className="custom-prev bg-BlueForSomeicons ring-2 ring-white">
            <ArrowPointer state={false} />
          </div>

          <div className="custom-next bg-BlueForSomeicons ring-2 ring-white">
            <ArrowPointer state={true} />
          </div>

          <Swiper
            key={co.length}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={10}
            loop={co.length > 4}
            navigation={{
              prevEl: ".custom-prev",
              nextEl: ".custom-next",
            }}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 6000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              770: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
          >
            {co.map((course, index) => (
              <SwiperSlide
                key={index}
                className="flex justify-center items-center mb-15 py-5 "
              >
                <Card course={course} />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </section>
    </div>
  );
};

export default DoreHayeMoshabeh;
