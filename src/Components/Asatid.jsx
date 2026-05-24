import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./swiper.css"; 
import image from '../ExamplePics/images.jpg'
import ArrowPointer from "../icons/ArrowPointer";
const Asatid = () => {

    const items = [
        {id:1,name:"حمید",img:image},
          {id:2,name:"حمید",img:image},
  {id:3,name:"حمید",img:image},
        {id:4,name:"حمید",img:image},
          {id:5,name:"حمید",img:image},
  {id:6,name:"حمید",img:image},
    ]



  return (
    <div className=" w-full bg-[#E3F2FD] h-[600px] flex flex-col justify-center items-center">
      <div className="text-[#263238] font-[900] text-[40px] flex justify-center items-center mx-auto w-fit p-4 relative mb-10">
        اساتید برتر
        <div className="absolute bottom-3 left-0 w-full h-[4px] bg-gradient-to-r from-blue-400/10 via-blue-500 to-blue-400/10"></div>
      </div>

      <div className="asatid-wrapper px-4 select-none">
        {/* Custom Navigation Buttons */}
        <div className="custom-prev ring-2 ring-[#FFFFFF]"><ArrowPointer/></div>
        <div className="custom-next ring-2 ring-[#FFFFFF]">{">"}</div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={40}
          slidesPerView={1}
          loop={true}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
    
          {items.map((el, index) => (
            <SwiperSlide key={el.id} >
              <div className="  p-4 text-center ">
                <div className={`${index%2==0 ? "pt-10 " : 'pb-10'} `}>
                        <div className="w-[300px] rounded-[24px]  h-fit overflow-hidden"><img className="w-full" src={el.img}/></div>
                        <div className="text-[24px] font-bold text-BigText">مسعود هشمتی</div>
                    <div className="mb-14 text-SmalText">حوزه علمیه</div>
                </div>
                
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Asatid;
