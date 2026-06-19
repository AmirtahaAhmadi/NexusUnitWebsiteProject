import React from 'react';
import mainImg from '/Images/CoursesPageHeaderMainImg.png';
import dotsImg from '/Images/Dots.png';
import dotsImg2 from '/Images/Dots-2.png';

const CoursesPageHeader = () => {
  return (
    <>
      <div className='w-330.75 max-xl:w-full [1200px]:h-121.25 max-w-400 relative max-[1000px]:pt-8 pr-17 max-[640px]:pr-10 max-[500px]:pr-5 flex max-[1000px]:flex-col justify-between items-center max-[1000px]:gap-9 mt-8'>
        <div className='w-26 max-[560px]:w-23 h-26 max-[560px]:h-23 absolute top-25 max-[1400px]:top-20 max-[1130px]:top-10 max-[1000px]:top-0 max-[560px]:top-2 right-10 max-[640px]:right-5 max-[500px]:right-2 bg-custom-green-3 dark:bg-custom-green-3-dark rounded-bl-[100px] -z-10'></div>
        <div className='w-38.5 h-49 absolute top-10 2xl:right-125 xl:right-110 max-xl:hidden -z-10'><img src={dotsImg} alt="dotsImg" className='w-full h-full' /></div>
        <div className='w-117 h-38.5 absolute top-63 right-2 max-[1440px]:right-5 max-xl:hidden  -z-10'><img src={dotsImg2} alt="dotsImg2" className='w-full h-full' /></div>
        <div className='w-131.5 max-[1280px]:w-110 max-[1130px]:w-90 max-[1000px]:w-full xl:h-43.25 flex flex-col justify-between max-[1280px]:gap-3'>
          <p className='text-custom-blue-1 text-[20px] max-[1280px]:text-[17px] max-[1130px]:text-[15px] max-[1000px]:text-[18px] max-[640px]:text-[14px] max-[560px]:text-[12px] max-[410px]:text-[11px] font-bold'>مهمه از کی یاد می گیری!!</p>
          <p className='text-custom-gray-1 dark:text-white-400 text-[35px] max-[1280px]:text-[30px] max-[1130px]:text-[25px] max-[1000px]:text-[30px] max-[640px]:text-[24px] max-[560px]:text-[20px] max-[410px]:text-[18px] font-bold'>اموزش برنامه نویسی با بهترین ها</p>
          <p className='text-custom-gray-4 dark:text-white-300 text-[14px] max-[1280px]:text-[12px] max-[1130px]:text-[11px] max-[1000px]:text-[13px] max-[640px]:text-[11px] max-[560px]:text-[10px] max-[410px]:text-[9px] leading-6.5'>
            آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری اطلاعات است.
            برنامه نویسی مهارتی است که به افراد امکان می‌دهد تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند.
          </p>
        </div>
        <div className='w-146 max-[1400px]:w-137 max-[1280px]:w-120 max-[1130px]:w-100 max-[1000px]:w-137 max-[640px]:w-100 max-[410px]:w-80 h-121.25 max-[1400px]:h-112.25 max-[1280px]:h-95.25 max-[1130px]:h-75.25 max-[1000px]:h-112.25 max-[640px]:h-75.25 max-[410px]:h-65.25'><img src={mainImg} alt="mainImg" className='w-full h-full' /></div>
      </div>
    </>
  )
}

export default CoursesPageHeader;