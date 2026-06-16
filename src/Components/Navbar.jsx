import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import isAuthenticated from '../StatusChecking/AuthenticationStatus';
import useDarkMode from '../Hooks/useDarkMode';
import shoppingBagIcon from '../core/Icons/shopping-bag.svg';
import siteIcon from '/SiteIcon.svg';
import userIcon from '../core/Icons/User.svg';
import moonIcon from '../core/Icons/MoonIcon.svg';
import sunImg from '/Images/SunImg.png';

const Navbar = () => {
  const isLoggedIn = isAuthenticated();
  const [menuBarStatus, setMenuBarStatus] = useState(false);
  const { isDarkOn, toggle } = useDarkMode();
  const navigate1 = useNavigate();
  const handleNavigation1 = () => {
    navigate1("/");
  };
  const navigate2 = useNavigate();
  const handleNavigation2 = () => {
    navigate2("/courses");
  };
  const navigate3 = useNavigate();
  const handleNavigation3 = () => {
    navigate3("/auth");
  };
  const navigate4 = useNavigate();
  const handleNavigation4 = () => {
    navigate4("/dashboard");
  };
  const navigate5 = useNavigate();
  const handleNavigation5 = () => {
    navigate5("/blog");
  };
  const navigate6 = useNavigate();
  const handleNavigation6 = () => {
    navigate6("/teacher");
  };
  const navigate7 = useNavigate();
  const handleNavigation7 = () => {
    navigate7("/ContactUs");
  };
  return (
    <div className="w-360 max-xl:w-full h-12.5 lg:px-20 sm:px-8 max-sm:px-3 flex justify-between items-center z-150">
      <div
        onClick={() => {
          handleNavigation1();
        }}
        className="h-7.75 flex items-center gap-3 max-sm:gap-1"
      >
        <div className="w-[43.83px] max-lg:w-9 max-sm:w-7 h-[30.68px] max-lg:h-7 max-sm:h-5">
          <img src={siteIcon} alt="siteIcon" className="w-full h-full" />
        </div>
        <p className="text-[20px] max-lg:text-[18px] max-sm:text-[14px] font-bold">
          هگزا اسکواد
        </p>
      </div>
      <div className="w-87.5 h-7.25 flex justify-between items-center max-lg:hidden">
        <button
          type="button"
          onClick={() => {
            handleNavigation2();
          }}
          className="h-8 xl:text-[16px] lg:text-[15px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
        >
          دوره ها
        </button>
        <button
          type="button"
          className="h-8 xl:text-[16px] lg:text-[15px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
          onClick={() => {
            handleNavigation6();
          }}
        >
          اساتید
        </button>
        <button
          type="button"
          onClick={() => {
            handleNavigation7();
          }}
          className="h-8 xl:text-[16px] lg:text-[15px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
        >
          ارتباط با ما
        </button>
        <button
          type="button"
          onClick={() => {
            handleNavigation5();
          }}
          className="h-8 xl:text-[16px] lg:text-[15px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
        >
          اخبار و مقالات
        </button>
      </div>
      <div className='lg:w-49.75 h-12.5 flex justify-between items-center max-lg:gap-3 max-sm:gap-2'>
        <div className='flex items-center gap-3 max-sm:gap-2'>
          <div onClick={() => { toggle() }} className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? 'bg-custom-gray-1 hover:bg-custom-gray-4' : 'bg-white-100 hover:bg-white-600'} transition-all duration-100 cursor-pointer rounded-full`}>
            <img src={isDarkOn ? moonIcon : sunImg} alt="themeIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4' />
          </div>
          <div className='w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 pr-3 max-lg:pr-2.5 max-sm:pr-2 relative flex justify-between items-center bg-white-100 transition-all duration-100 cursor-pointer rounded-[100%] hover:bg-white-600'>
            <img src={shoppingBagIcon} alt="shoppingBagIcon" className='w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4' />
            <div className='w-4.5 max-sm:w-3.5 h-4.5 max-sm:h-3.5 pt-0.5 max-sm:pt-px max-sm:pb-[0.5px] pl-px absolute -top-1 -right-px flex justify-center items-center bg-custom-blue-1 border-3 max-sm:border-2 border-custom-green-1 text-white-100 text-[8px] max-sm:text-[6px] rounded-[100%]'>0</div>
          </div>
          {isLoggedIn ? (
            <>
              <button
                onClick={() => {
                  handleNavigation4();
                }}
                className="w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 p-2 bg-custom-blue-1 cursor-pointer transition-all duration-100 rounded-[100%] hover:bg-custom-blue-2"
              >
                <img
                  src={userIcon}
                  alt="userIcon"
                  className="w-full h-full cursor-pointer rounded-[100%]"
                />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  handleNavigation3();
                }}
                className="w-33.25 max-lg:w-28 max-sm:w-22 h-12 max-lg:h-10 max-sm:h-8 pt-px pb-0.75 max-lg:pb-0.5 flex justify-center items-center bg-custom-blue-1 text-[16px] max-lg:text-[14px] max-sm:text-[12px] text-white-100 transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2 hover:text-white-200"
              >
                ورود به حساب
              </button>
            </>
          )}
        </div>
        <div
          onClick={() => {
            setMenuBarStatus((prev) => !prev);
          }}
          className="w-7.5 max-sm:w-6 h-6 max-sm:h-4.5 relative hidden max-lg:flex flex-col justify-between items-center transition-all duration-150 cursor-pointer"
        >
          <div
            className={
              menuBarStatus
                ? "w-full h-1 absolute top-2.5 max-sm:top-1.5 bg-custom-gray-1 transition-all duration-200 rounded-3xl rotate-45"
                : "w-full h-1 bg-custom-gray-1 transition-all duration-200 rounded-3xl"
            }
          ></div>
          <div
            className={
              menuBarStatus
                ? "hidden"
                : "w-full h-1 bg-custom-gray-1 rounded-3xl"
            }
          ></div>
          <div
            className={
              menuBarStatus
                ? "w-full h-1 absolute top-2.5 max-sm:top-1.5 bg-custom-gray-1 transition-all duration-200 rounded-3xl -rotate-45"
                : "w-full h-1 bg-custom-gray-1 transition-all duration-200 rounded-3xl"
            }
          ></div>
          {menuBarStatus ? (
            <>
              <div className="w-25 absolute top-10 left-0 py-3 flex flex-col items-center gap-3 bg-white-100 z-100 rounded-2xl rounded-tl-none">
                <button
                  type="button"
                  onClick={() => {
                    handleNavigation2();
                  }}
                  className="h-8 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
                >
                  دوره ها
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleNavigation6();
                  }}
                  className="h-8 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
                >
                  اساتید
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleNavigation7();
                  }}
                  className="h-8 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
                >
                  ارتباط با ما
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleNavigation5();
                  }}
                  className="h-8 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
                >
                  اخبار و مقالات
                </button>
              </div>
            </>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
