import React from 'react';
import notificationIcon from '../core/Icons/notification.svg';

const Notification = () => {
  return (
    <>
      <div className='w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 relative pb-px pl-[1.5px] flex justify-center items-center bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-full hover:bg-custom-blue-2'>
        <img src={notificationIcon} alt="notificationIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4 cursor-pointer' />
      </div>
    </>
  )
}

export default Notification;