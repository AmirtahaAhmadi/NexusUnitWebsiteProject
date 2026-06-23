import React, { useState } from "react";
import tel from '../../pictures/Group 33 (1).png'

import Facebook from "../../icons/SocialMediaIcons/Facebook";
import INSDd from "../../icons/SocialMediaIcons/in";
import Whats from "../../icons/SocialMediaIcons/WhatApp";
import TWiiter from "../../icons/SocialMediaIcons/Twiiter";
const Footer = () => {
  const [value, setValue] = useState("");

  return (
    <>
      <div className="w-screen bg-custom-blue-3 dark:bg-custom-blue-3-dark text-[#FFFFFF] mt-20">
        <div className="my-6">
          <div className="flex justify-center items-center  text-center gap-2 mb-4">
            <div className=" text-[24px] font-[900] my-10">هگزا اسکواد</div>
            <div className="w-[50px]">
              <img className="w-[100%]" src={tel} />
            </div>
          </div>

          <div className="max-w-[800px] w-[90%] mx-auto text-center text-[20px]">
            هدف ما سهولت دسترسی و دریافت خدمات از همه ی نقاط کشور با کمترین
            تعرفه و بدون نیاز مراجعه حضوری در کل فرایند ثبت
          </div>
        </div>
        <div className="justify-center items-center flex text-[16px] max-[420px]:text-[15px] mx-auto my-6">
          <div>برای دریافت اخبار از طریق ایمیل ثبت نام کنید</div>
        </div>

        <form
          onSubmit="#"
          className="flex flex-row-reverse gap-2 bg-white-100 dark:bg-custom-gray-6 h-[56px]  transition-all duration-300 
           focus-within:ring-2 focus-within:ring-[#2196F3] justify-between
            items-center rounded-[50px] p-2 mx-auto max-w-[500px] w-[90%]">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className=" rounded px-4 text-custom-gray-1 dark:text-white-400 outline-none text-end  focus:outline-none w-full "
            placeholder="Example@gmail.com "
          />

          <div
            type="submit"
            className="shrink-0 text-[14px]  text-center 
            flex items-center justify-center text-white transition-all duration-100 bg-custom-blue-1 hover:bg-custom-blue-2 w-[77px] h-[40px]
             cursor-pointer rounded-[80px]">
            خبرم کن
          </div>
        </form>
        <div className="md:flex text-white/60 mx-auto gap-5 w-fit my-6 text-center ">
          <div className="transition-all duration-300 hover:text-white cursor-pointer my-2 md:my-0">
            دوره های اموزشی{" "}
          </div>
          <div className="hidden md:flex select-none">|</div>
          <div className="transition-all duration-300 hover:text-white cursor-pointer my-2 md:my-0">
            {" "}
            درباره ما{" "}
          </div>
          <div className="hidden md:flex select-none">|</div>
          <div className="transition-all duration-300 hover:text-white cursor-pointer my-2 md:my-0">
            قوانین و مقررات
          </div>
        </div>
        <div className=" h-fit flex justify-between items-center bg-black/40 max-w-[1400px] w-[90%] mx-auto p-4 rounded-[16px] mb-4">
          <div className="block text-center md:flex justify-between w-[100%] items-center mx-auto  ">
            <div className="md:py-0  py-4">
              تمام حقوق مادی و معنوی این مجموعه متعلق به HexaSquad.ir میباشد
            </div>
            <div className="md:py-0 py-4 flex gap-2 mx-auto w-fit md:mx-0">
              <div className="cursor-pointer"><Facebook /></div>
              <div className="cursor-pointer"><INSDd /></div>
              <div className="cursor-pointer"><Whats /></div>
              <div className="cursor-pointer"><TWiiter /></div>
            </div>
          </div>
        </div>
        <div className="user-none opacity-0">sad</div>
      </div>

    </>
  );
};

export default Footer;
