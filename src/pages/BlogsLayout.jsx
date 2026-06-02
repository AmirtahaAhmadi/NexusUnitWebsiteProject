import React from "react";
import images1 from "../assets/Asset 1 2.png";
import images2 from "../assets/Dots.png";
import images3 from "../assets/Dot.png";
import BlogCourse from "../components/BlogComponent/BlogCourse";
import Navbar from "../components/Navbar";
import Footer from "../Components/Footer/Footer";
const BlogsLayout = () => {
  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>
      <div className="w-full h-fit flex flex-col flex-wrap">
        <div className="w-full  flex flex-col mt-10">
          <div className="w-full h-112.25 flex flex-wrap justify-between">
            <div className="w-[320px] h-[320px] md:w-[300px] md:h-[300px]  sm:w-[250px] sm:h-[250px]  rounded-tl-[150px] bg-[#e3f2fd] max-lg:w-[250px] max-lg:h-[250px] max-md:w-full ">
              {" "}
              <div className="  rounded-tl-[150px] bg-[#e3f2fd] ml-42  z-40 ">
                <div className="flex flex-col gap-2">
                  <h2 className="text-[40px] font-black text-[#263238] ml-[-71px] w-[800px] mt-10 md:text-4xl  md:w-[400px] max-sm:flex max-md:justify-center  max-md:w-[400px] max-md:text-2xl max-sm:w-[270px]">
                    اخبار و مقالات هگزا اسکواد
                  </h2>
                  <h3 className="font-medium text-[16px] text-[#455a64] ml-[-172px] md:text-[14px]  w-[800px]  md:w-[400px] max-lg:w-[300px]  max-sm:flex max-md:text-[13px]  max-md:w-[400px] max-sm:w-[250px]">
                    {" "}
                    آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری
                    اطلاعات است. برنامه نویسی مهارتی است که به افراد امکان
                    می‌دهد تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند.{" "}
                  </h3>
                </div>{" "}
              </div>
              <div className="relative w-32 h-32 top-[-64px] left-[-257px]  md:left-[-237px]  sm:left-[-187px] sm:top-[90px] max-md:top-[-90px]  max-lg:top-[36px] max-lg:left-[-186px]  max-2xl:hidden">
                <div className="w-full h-full rounded-full border-8 border-[#ff007a]"></div>

                <div className="absolute top-0 right-0 w-16 h-16 bg-[#e3f2fd] "></div>
              </div>{" "}
            </div>
            <div className=" flex flex-col gap-10 max-2xl:hidden">
              {" "}
              <img src={images3} alt="" className="mt-5 " />
              <img src={images2} alt="" className="ml-[-310px] mt-20 " />
            </div>

            <div className="w-130 h-112.25 flex z-40 md:w-87.5 sm:w-50  max-sm:hidden">
              <img src={images1} alt="" />
            </div>
          </div>
        </div>
        <BlogCourse />
      </div>
      <Footer />
    </>
  );
};

export default BlogsLayout;
