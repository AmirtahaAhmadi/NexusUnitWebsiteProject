import React from 'react';
import favoriteChartIcon from '../../../core/Icons/favorite-chart.svg';
import briefCaseIcon from '../../../core/Icons/briefcase.svg';
import personalCardIcon from '../../../core/Icons/personalcard.svg';

const OurServicesSection = () => {
  return (
    <>
      <div className='w-7xl max-[1350px]:w-[86%] max-w-400 lg:h-97.5 flex flex-col justify-between items-center max-lg:gap-10 m-auto mt-15'>
        <div className='w-70 max-sm:w-[98%] pt-2 flex flex-col items-center gap-3'>
          <p className='text-[36px] max-lg:text-[34px] max-md:text-[32px] max-sm:text-[31px] text-custom-gray-1 dark:text-white-400 font-black'>خدمات ما</p>
          <div className='w-[90%] max-lg:w-[86%] max-md:w-[80%] h-0.75 bg-linear-to-r from-white-200 dark:from-white-200-dark via-custom-blue-1 via-50% to-white-200 dark:to-white-200-dark to-100%'></div>
        </div>
        <div className='w-full max-lg:w-100 max-md:w-84 max-sm:w-[98%] xl:h-70 lg:h-60 flex max-lg:flex-col justify-between items-center max-lg:gap-5'>
          <div className='w-101.25 max-[1350px]:w-80 max-[1200px]:w-70 max-lg:w-full h-full max-lg:h-70 max-sm:h-60 pt-8 pb-5 max-xl:px-3 flex flex-col justify-around items-center bg-white-200 dark:bg-white-200-dark border border-white-300 dark:border-white-300-dark rounded-3xl'>
            <div className='xl:w-20 lg:w-17 max-lg:w-20 max-md:w-17 max-sm:w-14 xl:h-20 lg:h-17 max-lg:h-20 max-md:h-17 max-sm:h-14'><img src={favoriteChartIcon} alt="favoriteChartIcon" className='w-full h-full' /></div>
            <div className='xl:w-85 max-xl:w-full h-23.75 max-md:h-22 flex flex-col justify-between items-center'>
              <p className='xl:text-[24px] lg:text-[21px] max-lg:text-[24px] max-md:text-[21px] max-sm:text-[19px] text-custom-gray-1 dark:text-white-400 text-center'>سادگی خدمات </p>
              <p className='xl:text-[12px] lg:text-[10px] max-lg:text-[12px] max-md:text-[11px] max-sm:text-[10px] text-custom-gray-4 dark:text-white-300 text-center leading-5'>
                سهولت دسترسی و دریافت  خدمات از همه ی نقاط کشور با کمترین تعرفه و بدون نیاز  مراجعه حضوری در کل فرایند ثبت
              </p>
            </div>
          </div>
          <div className='w-101.25 max-[1350px]:w-90 max-[1200px]:w-70 max-lg:w-full h-full max-lg:h-70 max-sm:h-60 pt-8 pb-5 max-xl:px-3 flex flex-col justify-around items-center bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3d3d3d] rounded-3xl'>
            <div className='xl:w-20 lg:w-17 max-lg:w-20 max-md:w-17 max-sm:w-14 xl:h-20 lg:h-17 max-lg:h-20 max-md:h-17 max-sm:h-14'><img src={briefCaseIcon} alt="briefCaseIcon" className='w-full h-full' /></div>
            <div className='xl:w-85 max-xl:w-full h-23.75 max-md:h-22 flex flex-col justify-between items-center'>
              <p className='xl:text-[24px] lg:text-[21px] max-lg:text-[24px] max-md:text-[21px] max-sm:text-[19px] text-custom-gray-1 dark:text-white-400 text-center'>فرصت های شغلی</p>
              <p className='xl:text-[12px] lg:text-[10px] max-lg:text-[12px] max-md:text-[11px] max-sm:text-[10px] text-custom-gray-4 dark:text-white-300 text-center leading-5'>
                سهولت دسترسی و دریافت  خدمات از همه ی نقاط کشور با کمترین تعرفه و بدون نیاز  مراجعه حضوری در کل فرایند ثبت
              </p>
            </div>
          </div>
          <div className='w-101.25 max-[1350px]:w-80 max-[1200px]:w-70 max-lg:w-full h-full max-lg:h-70 max-sm:h-60 pt-8 pb-5 max-xl:px-3 flex flex-col justify-around items-center bg-white-200 dark:bg-white-200-dark border border-white-300 dark:border-white-300-dark rounded-3xl'>
            <div className='xl:w-20 lg:w-17 max-lg:w-20 max-md:w-17 max-sm:w-14 xl:h-20 lg:h-17 max-lg:h-20 max-md:h-17 max-sm:h-14'><img src={personalCardIcon} alt="personalCardIcon" className='w-full h-full' /></div>
            <div className='xl:w-85 max-xl:w-full h-23.75 max-md:h-22 flex flex-col justify-between items-center'>
              <p className='xl:text-[24px] lg:text-[21px] max-lg:text-[24px] max-md:text-[21px] max-sm:text-[19px] text-custom-gray-1 dark:text-white-400 text-center'>مدرک معتبر</p>
              <p className='xl:text-[12px] lg:text-[10px] max-lg:text-[12px] max-md:text-[11px] max-sm:text-[10px] text-custom-gray-4 dark:text-white-300 text-center leading-5'>
                سهولت دسترسی و دریافت  خدمات از همه ی نقاط کشور با کمترین تعرفه و بدون نیاز  مراجعه حضوری در کل فرایند ثبت
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default OurServicesSection;