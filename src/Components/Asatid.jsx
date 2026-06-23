import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiper.css";
import image from "/Images/TeacherImg.png";
import ArrowPointer from "../icons/ArrowPointer";
import { getAllTeachers } from "../core/Interceptor/Services/CoursesPageServices/GetAllTeacher/GetTeachers";

const Asatid = () => {
  const [allTeachers, setallTeachers] = useState([]);
  const [loaded, setloaded] = useState(false)

  const [pagnation, setPagnation] = useState(false)

  useEffect(() => {
    getAllTeachers()
      .then((respond) => {
        setallTeachers(respond.data);
        setloaded(true);
        console.log("allTeachers", respond);
        if (respond.data.length > 4) {

          setPagnation(true)

        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const items = [
    { id: 1, name: "حمید", img: image },
    { id: 2, name: "حمید", img: image },
    { id: 3, name: "حمید", img: image },
    { id: 4, name: "حمید", img: image },
    { id: 5, name: "حمید", img: image },
    { id: 6, name: "حمید", img: image },
  ];

  return (
    <section
      className="w-full bg-custom-green-1 dark:bg-custom-green-1-dark py-20 flex flex-col items-center mt-10 DirectionLeftToRight {
">
      {/* Title */}
      {/* <div className="text-custom-gray-1 dark:text-white-400 font-black text-[40px] mb-10 relative">
        اساتید برتر
        <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-400/10 via-blue-500 to-blue-400/10"></div>
      </div> */}
      <div className='w-70 max-sm:w-[98%] pt-2 flex flex-col items-center gap-3'>
        <p className='text-[36px] max-lg:text-[34px] max-md:text-[32px] max-sm:text-[31px] text-custom-gray-1 dark:text-white-400 font-black'>اساتید برتر</p>
        <div className='w-[90%] max-lg:w-[86%] max-md:w-[80%] h-0.75 bg-linear-to-r from-custom-greeto-custom-green-1 dark:from-custom-green-1-dark via-custom-blue-1 via-50% to-custom-green-1 dark:to-custom-green-1-dark to-100%'></div>
      </div>

      {/* Slider Wrapper */}
      <div className="asatid-wrapper w-full max-w-[1600px] px-10 md:px-16 relative">
        <div className={`${allTeachers.length < 4 ? 'block' : 'hidden'}  custom-prev bg-BlueForSomeicons ring ring-2 ring-white`}>
          <ArrowPointer state={false} />
        </div>
        <div className={`${allTeachers.length < 4 ? 'block' : 'hidden'} hidden custom-next bg-BlueForSomeicons ring-2 ring-white`}>
          {" "}
          <ArrowPointer state={true} />
        </div>
        {loaded &&

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={5}
            loop={true}
            navigation={{ prevEl: ".custom-prev", nextEl: ".custom-next" }}
            pagination={{ clickable: pagnation }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}>
            {allTeachers.map((el, index) => (
              <SwiperSlide key={el.teacherId}>
                <div className="p-4 text-center">
                  <div className={`${index % 2 === 0 ? "pt-10" : "pb-10"}`}>
                    <div className="max-w-[450x] rounded-[24px] mx-auto overflow-hidden shadow-lg">
                      <img
                        className="w-full h-auto object-cover"
                        src={items[1].img}

                      />
                    </div>
                    <div className="text-[24px] font-bold text-custom-gray-1 dark:text-white-400 mt-4">
                      {el.fullName}
                    </div>
                    <div className="text-custom-gray-4 dark:text-white-300 mb-8">ریکت و انگولار</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

        }

      </div>
    </section>
  );
};

export default Asatid;



