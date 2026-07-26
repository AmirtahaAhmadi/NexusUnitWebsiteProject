import React from "react";
import images1 from "../../assets/Asset 1 2.png";
import images2 from "../../assets/Dots.png";
import images3 from "../../assets/Dot.png";

const Slid = () => {
  return (
    <div className="w-full h-fit flex flex-col flex-wrap overflow-x-hidden">
      <div className="w-full flex flex-col mt-10">
        <div className="w-full h-112.25 flex flex-wrap justify-between">
          <div className="w-[clamp(160px,72vw,320px)] h-[clamp(160px,72vw,320px)] md:w-[300px] md:h-[300px] sm:w-[250px] sm:h-[250px] dark:bg-custom-green-1-dark rounded-tl-[150px] bg-[#e3f2fd] max-2xl:w-[200px] max-2xl:h-[200px] max-xl:w-[180px] max-xl:h-[180px]">
            {" "}
            <div className="dark:bg-custom-green-1-dark rounded-tl-[150px] bg-AsatidBartar z-40">
              <div className="flex flex-col gap-3 justify-center items-center px-4 pt-8 text-center w-full sm:items-start sm:text-right sm:px-0 sm:pt-17 sm:pr-4 md:pr-0 sm:w-auto">
                <h2 className="font-bold text-[#455a64] dark:text-white-100 text-xl sm:text-2xl md:text-3xl max-md:text-[28px] max-w-[26ch]">
                  اخبار و مقالات هگزا اسکواد{" "}
                </h2>
                <h3 className="hidden font-medium text-[13px] text-[#455a64] dark:text-white-100 md:text-[14px] max-w-[38ch] sm:block">
                  {" "}
                  آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری
                  اطلاعات است. برنامه نویسی مهارتی است که به افراد امکان می‌دهد
                  تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند.{" "}
                </h3>
              </div>{" "}
            </div>
            {/* <div className="relative w-32 h-32 top-[-64px] left-[-257px]  md:left-[-237px]  sm:left-[-187px] sm:top-[5px] max-md:top-[-64px]  max-lg:top-[36px] max-lg:left-[-186px]  max-2xl:hidden">
              <div className="w-full h-full rounded-full border-8 border-[#ff007a]"></div>

              <div className="absolute top-0 right-0 w-16 h-16 bg-[#e3f2fd]  dark:bg-custom-green-1-dark"></div>
            </div>{" "} */}
          </div>
          <div className=" flex flex-col gap-10 max-2xl:hidden">
            {" "}
            <img src={images3} alt="" className="mt-5 " />
            <img src={images2} alt="" className="ml-[-310px] mt-20 " />
          </div>

          <div className="w-[clamp(140px,55vw,240px)] h-[clamp(140px,55vw,240px)] xl:w-150 xl:h-112.25 flex z-40 md:w-87.5 md:h-100 sm:w-50 sm:h-80 max-2xl:w-40 max-2xl:h-70 max-xl:w-30 max-xl:h-60">
            <img
              src={images1}
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slid;
