import React from 'react';
import mainImg from '/Images/CoursesPageHeaderMainImg.png';
import dotsImg from '/Images/Dots.png';
import dotsImg2 from '/Images/Dots-2.png';

const CoursesPageHeader = () => {
  return (
    <>
      <div className='w-330.75 h-121.25 max-w-400 relative pr-17 flex justify-between items-center mt-8'>
        <div className='w-26 h-26 absolute top-25 right-10 bg-custom-green-3 rounded-bl-[100px] -z-10'></div>
        <div className='w-38.5 h-49 absolute top-10 right-125 -z-10'><img src={dotsImg} alt="dotsImg" className='w-full h-full' /></div>
        <div className='w-117 h-38.5 absolute top-63 right-0 -z-10'><img src={dotsImg2} alt="dotsImg2" className='w-full h-full' /></div>
        <div className='w-131.5 h-43.25 flex flex-col justify-between'>
          <p className='text-custom-blue-1 text-[15px]'>مهمه از کی یاد می گیری!!</p>
          <p className='text-custom-gray-1 text-[32px] font-bold'>اموزش برنامه نویسی با بهترین ها</p>
          <p className='text-custom-gray-4 text-[13px] leading-6.5'>
            آموزش برنامه نویسی یکی از دوره‌های محبوب در حوزه فناوری اطلاعات است.
            برنامه نویسی مهارتی است که به افراد امکان می‌دهد تا نرم‌افزارهای کامپیوتری را ایجاد و توسعه دهند.
          </p>
        </div>
        <div className='w-146 h-121.25'><img src={mainImg} alt="mainImg" className='w-full h-full' /></div>
      </div>
    </>
  )
}

export default CoursesPageHeader;