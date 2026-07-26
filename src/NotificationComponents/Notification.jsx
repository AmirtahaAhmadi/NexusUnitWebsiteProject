import React, { useEffect, useState } from 'react';
import notificationIcon from '../core/Icons/notification.svg';
import { getMyNoSeenNotifications } from '../core/Interceptor/Services/AddNotificationServices/get';
import { seenNotification } from '../core/Interceptor/Services/AddNotificationServices/patch';

const Notification = ({ userInfo }) => {
  const [notificationModalOpen, setNotificationModalOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchNotifications = async () => {
    setIsLoading(true);
    try {
      const response = await getMyNoSeenNotifications();
      setNotifications(Array.isArray(response?.data) ? response.data : []);
    } catch (error) {
      console.error("API ERROR:", error);
      setNotifications([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleSeen = async (id) => {
    try {
      await seenNotification(id);
      setNotifications((prev) => prev.filter((n) => n.id !== id));
    } catch (error) {
      console.error("API ERROR:", error);
    }
  };

  const unSeenCount = notifications.length;

  return (
    <div className='relative'>
      <div
        onClick={() => setNotificationModalOpen((prev) => !prev)}
        className='w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 relative pb-px pl-[1.5px] flex justify-center items-center bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-full hover:bg-custom-blue-2'
      >
        <img src={notificationIcon} alt="notificationIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4 cursor-pointer' />
        {unSeenCount > 0 && (
          <span className='absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 flex justify-center items-center bg-red-500 text-white text-[10px] font-bold rounded-full'>
            {unSeenCount > 9 ? '9+' : unSeenCount}
          </span>
        )}
      </div>

      {notificationModalOpen && (
        <>
          <div
            onClick={() => setNotificationModalOpen(false)}
            className='fixed inset-0 z-40'
          ></div>

          <div className='absolute top-full mt-3 left-10 max-[1500px]:left-18 max-[1440px]:left-25 -translate-x-1/2 w-80 max-sm:w-64 max-h-96 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_20px_0px_#0000000D] dark:shadow-[0px_0px_20px_0px_#00000040] rounded-2xl z-50'>
            <div className='w-full px-4 py-3 flex justify-between items-center border-b border-gray-200 dark:border-gray-700'>
              <h3 className='text-custom-gray-1 dark:text-white-400 font-bold text-[15px]'>
                اعلان‌ها
              </h3>
              {unSeenCount > 0 && (
                <span className='text-custom-blue-2 text-xs font-medium'>
                  {unSeenCount} خوانده نشده
                </span>
              )}
            </div>

            <div className='w-full flex flex-col'>
              {isLoading ? (
                <div className='w-full py-10 flex justify-center items-center text-custom-gray-2 dark:text-white-300 text-sm'>
                  در حال بارگذاری...
                </div>
              ) : notifications.length === 0 ? (
                <div className='w-full py-10 flex justify-center items-center text-custom-gray-2 dark:text-white-300 text-sm'>
                  اعلانی وجود ندارد
                </div>
              ) : (
                notifications.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleSeen(item.id)}
                    className='w-full px-4 py-3 flex items-start gap-3 border-b border-gray-100 dark:border-gray-800 last:border-b-0 hover:bg-gray-50 dark:hover:bg-custom-gray-5 transition-colors cursor-pointer'
                  >
                    <div className='w-2 h-2 mt-1.5 rounded-full shrink-0 bg-custom-blue-2'></div>
                    <div className='flex flex-col gap-1'>
                      <p className='text-[13px] leading-5 text-custom-gray-1 dark:text-white-400 font-medium'>
                        {item.message}
                      </p>
                      <span className='text-[11px] text-custom-gray-2 dark:text-white-300'>
                        {new Date(item.insertDate).toLocaleDateString("fa-IR")}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Notification;