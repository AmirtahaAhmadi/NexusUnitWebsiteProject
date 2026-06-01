import React from "react";
import images1 from "../assets/Asset 1 2.png";
import images2 from "../assets/Dots.png";
import images3 from "../assets/Dot.png";
import BlogCourse from "../components/BlogComponent/BlogCourse";
const BlogsLayout = () => {
  return (
    <>
      <div className="w-full h-[3223px] flex flex-col flex-wrap">
        <div className="w-full  flex flex-col mt-20">
          <div className="w-full h-112.25 flex flex-wrap justify-between">
             <div >
              {" "}
              <div className=" w-[320px] h-[320px] rounded-tl-[150px] bg-[#e3f2fd] ml-42  z-40">
                <div className="flex flex-col gap-2">
                  <h2 className="text-[40px] font-black text-[#263238] ml-[-71px] mt-10">
                    اخبار و مقالات هگزا اسکواد
                  </h2>
                  <h3 className="font-medium text-[16px] text-[#455a64] ml-[-172px]">
                    {" "}
                    آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری
                    اطلاعات است. برنامه نویسی مهارتی است که به افراد امکان
                    می‌دهد تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند.{" "}
                  </h3>
                </div>{" "}
              </div>
              <div className="relative w-32 h-32 top-[-64px] left-[-257px] ">
                <div className="w-full h-full rounded-full border-8 border-[#ff007a]"></div>

                <div className="absolute top-0 right-0 w-16 h-16 bg-[#e3f2fd] "></div>
              </div>{" "}
            </div> 
            <div className=" flex flex-col gap-10">
              {" "}
              <img src={images3} alt="" className="mt-5" />
              <img src={images2} alt="" className="ml-[-310px] mt-20" />
            </div>
        
              <div className="w-130 h-112.25 flex z-40">
              <img src={images1} alt="" />
            </div>
          </div>
        </div>
        <BlogCourse/>
      </div>
    </>
  );
};

export default BlogsLayout;
