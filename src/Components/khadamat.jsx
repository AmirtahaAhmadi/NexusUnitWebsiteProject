import React from "react";
import PersonalCard0 from "../icons/personalCard";
import FavoriteChart from "../icons/FavoriteChart";
import BriefCase from "../icons/briefCase";
const Khadamat = () => {
  return (
    <div className="max-w-[1800px] mx-auto">
      <div className="text-[#263238] font-[900]  mb-5 text-[40px]  flex justify-center items-center mx-auto w-fit p-4  relative">
  خدمات
        <div class="absolute bottom-3 left-0 w-full h-[4px] bg-gradient-to-r from-BlueForSomeicons/10 via-BlueForSomeicons to-BlueForSomeicons/10"></div>
      </div>
      <div className="w-full flex mx-auto justify-center select-none  items-center flex-row-reverse flex-wrap my-5 gap-7   ">
        <div className="w-[90%] sm:w-[405px]  flex flex-col gap-3 justify-center 
        items-center text-center shadow-[0_3px_10px_rgb(0,0,0,0.2)] py-10  bg-white rounded-[24px] ">
          <div className="w-[80px]">
            <PersonalCard0 />
          </div>
          <div className="font-bold text-[24px]  ">مدرک معتبر</div>
          <div className=" font-semibold w-[90%] mx-auto">
            سهولت دسترسی و دریافت خدمات از همه ی نقاط کشور با کمترین تعرفه و
            بدون نیاز مراجعه حضوری در کل فرایند ثبت{" "}
          </div>
        </div>

        <div className="w-[90%] sm:w-[405px]  flex flex-col gap-3 justify-center items-center
         text-center shadow-[0_3px_10px_rgb(0,0,0,0.2)]  bg-white rounded-[24px] py-10">
          <div className="w-[80px]">
            <FavoriteChart />
          </div>
          <div className="font-bold text-[24px] w-[80%] mx-auto ">مدرک معتبر</div>
          <div className=" font-semibold w-[90%] mx-auto">
            سهولت دسترسی و دریافت خدمات از همه ی نقاط کشور با کمترین تعرفه و
            بدون نیاز مراجعه حضوری در کل فرایند ثبت{" "}
          </div>
        </div>

        <div className="w-[90%] sm:w-[405px]  flex flex-col gap-3 justify-center
         items-center text-center shadow-[0_3px_10px_rgb(0,0,0,0.2)]  bg-white rounded-[24px] py-10">
          <div className="w-[80px]">
            <BriefCase />
          </div>
          <div className="font-bold text-[24px]  ">مدرک معتبر</div>
          <div className=" font-semibold w-[90%]   mx-auto">
            سهولت دسترسی و دریافت خدمات از همه ی نقاط کشور با کمترین تعرفه و
            بدون نیاز مراجعه حضوری در کل فرایند ثبت{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Khadamat;
