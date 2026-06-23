import React from 'react';
import notificationIcon from '../../core/Icons/notification.svg';
import useDarkMode from '../../Hooks/useDarkMode';
import shoppingBagIcon from '../../core/Icons/shopping-bag.svg';
import moonIcon from '../../core/Icons/MoonIcon.svg';
import sunImg from '/Images/SunImg.png';

const InfoTabsTitle = ({ currentTab }) => {
  const { isDarkOn, toggle } = useDarkMode();
  return (
    <>
      <div className='w-full h-20 max-sm:h-16 relative max-[1100px]:pr-15 max-sm:pr-10 flex flex-col justify-between items-center'>
        <div className='w-full h-16 flex justify-between items-center rounded-2xl'>
          <div className='flex items-center gap-3'>
            <div className='flex max-[1100px]:hidden items-center gap-1'>
              <div className='w-0.75 h-0.75 bg-custom-blue-2 rounded-full'></div>
              <div className='w-4 h-0.75 bg-custom-blue-2 rounded-2xl'></div>
            </div>
            <p className='text-[20px] max-[640px]:text-[17px] max-[350px]:text-[15px] font-medium text-custom-gray-1 dark:text-white-400'>
              {
                currentTab === 'overview' ? 'داشبورد' :
                  currentTab === 'profile-info' ? 'اطلاعات کاربری' :
                    currentTab === 'courses' ? 'دوره های من' :
                      currentTab === 'reserved-courses' ? 'دوره های رزرو شده' :
                        currentTab === 'favorites' ? 'علاقه مندی ها' :
                          currentTab === 'comments' ? 'دیدگاه های من' :
                            currentTab === 'payments' ? 'پرداخت ها' :
                              'تنظیمات امنیتی'
              }
            </p>
          </div>
          <div className='flex items-center gap-2 max-[350px]:gap-1'>
            <div onClick={() => { toggle() }} className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? 'bg-custom-gray-1 hover:bg-custom-gray-4' : 'bg-white-200 hover:bg-white-400'} transition-all duration-100 cursor-pointer rounded-full`}>
              <img src={isDarkOn ? moonIcon : sunImg} alt="themeIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4' />
            </div>
            <div className='w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 relative pb-px pl-0.5 flex justify-center items-center bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-full hover:bg-custom-blue-2'>
              <img src={notificationIcon} alt="notificationIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4 cursor-pointer' />
            </div>
            <div className='w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 pr-3 max-lg:pr-2.5 max-sm:pr-2 relative flex justify-between items-center bg-white-200 dark:bg-custom-gray-1 transition-all duration-100 cursor-pointer rounded-[100%] hover:bg-white-400 dark:hover:bg-custom-gray-4'>
              <img src={shoppingBagIcon} alt="shoppingBagIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4' />
              <div className='w-4.5 max-sm:w-3.5 h-4.5 max-sm:h-3.5 pt-0.5 max-sm:pt-px max-sm:pb-[0.5px] absolute -top-1 -right-px flex justify-center items-center bg-custom-blue-1 border-3 max-sm:border-2 border-white-200 dark:border-custom-gray-1 text-white-100 text-[8px] max-sm:text-[6px] rounded-[100%]'>0</div>
            </div>
          </div>
        </div>
        <hr className='w-full max-[1100px]:absolute max-[1100px]:bottom-0 max-[1100px]:right-0 text-custom-black-1' />
      </div>
    </>
  )
}

export default InfoTabsTitle;