import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import isAuthenticated from "../StatusChecking/AuthenticationStatus";
import useDarkMode from "../Hooks/useDarkMode";

import siteIcon from "/SiteIcon.svg";
// import userIcon from "../core/Icons/User.svg";
import moonIcon from "../core/Icons/MoonIcon.svg";
// import sunImg from "/Images/SunImg.png";
import sunIcon from "../core/Icons/SunIcon.svg";
import ShoppingBasket from "./NavbarComponent/ShoppingBasket";
import MultiAccount from "./MultiAccountComponents/MultiAccount";
const Navbar = () => {
  const isLoggedIn = isAuthenticated();
  const [menuBarStatus, setMenuBarStatus] = useState(false);
  const [isPositionFixed, setIsPositionFixed] = useState(false);
  const { isDarkOn, toggle } = useDarkMode();
  const navigate1 = useNavigate();
  const handleNavigation1 = () => {
    navigate1("/");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const navigate2 = useNavigate();
  const handleNavigation2 = () => {
    navigate2("/courses");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const navigate3 = useNavigate();
  const handleNavigation3 = () => {
    navigate3("/auth");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  // const navigate4 = useNavigate();
  // const handleNavigation4 = () => {
  //   navigate4("/dashboard");
  //   window.scrollTo({
  //     top: 0,
  //     behavior: "smooth",
  //   });
  // };
  const navigate5 = useNavigate();
  const handleNavigation5 = () => {
    navigate5("/blog");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const navigate6 = useNavigate();
  const handleNavigation6 = () => {
    navigate6("/teacher");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  const navigate7 = useNavigate();
  const handleNavigation7 = () => {
    navigate7("/contactUs");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  useEffect(() => {
    const handleNavbarPosition = () => {
      if (window.scrollY >= 58) {
        setIsPositionFixed(true);
      } else {
        setIsPositionFixed(false);
      }
    };
    window.addEventListener("scroll", handleNavbarPosition);
    return () => window.removeEventListener("scroll", handleNavbarPosition);
  }, []);
  return (
    <>
      <div
        className={`w-360 max-xl:w-full h-14 ${isPositionFixed ? "block" : "hidden"}`}
      ></div>
      <div
        className={`w-360 max-xl:w-full h-14 lg:px-20 sm:px-8 max-sm:px-3 ${isPositionFixed && "fixed top-8"} flex justify-between items-center backdrop-blur-sm text-custom-gray-1 dark:text-white-400 transition-all duration-200 rounded-2xl z-150`}
      >
        <div
          onClick={() => {
            handleNavigation1();
          }}
          className="h-7.75 flex items-center gap-3 max-sm:gap-1 cursor-pointer"
        >
          <div className="w-[43.83px] max-lg:w-9 max-sm:w-7 h-[30.68px] max-lg:h-7 max-sm:h-5">
            <img src={siteIcon} alt="siteIcon" className="w-full h-full" />
          </div>
          <p className="text-[22px] max-lg:text-[18px] max-sm:text-[12px] font-bold">
            Nexus Unit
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
            onClick={() => {
              handleNavigation6();
            }}
            className="h-8 xl:text-[16px] lg:text-[15px] transition-all duration-100 cursor-pointer hover:text-custom-gray-2"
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
        <div className="lg:w-49.75 h-12.5 flex justify-between items-center max-lg:gap-3 max-sm:gap-2">
          <div className="flex items-center gap-3 max-sm:gap-2 ">
            <div
              onClick={() => {
                toggle();
              }}
              className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
            >
              <img
                src={isDarkOn ? moonIcon : sunIcon}
                alt="themeIcon"
                className="w-6.75 dark:w-6 max-lg:w-6 dark:max-lg:w-5 max-sm:w-5 dark:max-sm:w-4 h-6.75 dark:h-6 max-lg:h-6 dark:max-lg:h-5 max-sm:h-5 dark:max-sm:h-4"
              />
            </div>
            <ShoppingBasket view={1} />
            {isLoggedIn ? (
              <>
                {/* <button
                  onClick={() => {
                    handleNavigation4();
                  }}
                  className="w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 p-2.25 bg-custom-blue-1 cursor-pointer transition-all duration-100 rounded-[100%] hover:bg-custom-blue-2"
                >
                  <img
                    src={userIcon}
                    alt="userIcon"
                    className="w-full h-full cursor-pointer rounded-[100%]"
                  />
                </button> */}
                <MultiAccount position={'navbar'} />
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    handleNavigation3();
                  }}
                  className="w-33.25 max-lg:w-28 max-sm:w-22 h-12 max-lg:h-10 max-sm:h-8 pt-px pb-0.5 max-lg:pb-0.5 flex justify-center items-center bg-custom-blue-1 text-[16px] max-lg:text-[14px] max-sm:text-[12px] text-white-100 transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2 hover:text-white-200"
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
                  ? "w-full h-1 absolute top-2.5 max-sm:top-1.5 bg-custom-gray-1 dark:bg-white-400 transition-all duration-200 rounded-3xl rotate-45"
                  : "w-full h-1 bg-custom-gray-1 dark:bg-white-400 transition-all duration-200 rounded-3xl"
              }
            ></div>
            <div
              className={
                menuBarStatus
                  ? "hidden"
                  : "w-full h-1 bg-custom-gray-1 dark:bg-white-400 rounded-3xl"
              }
            ></div>
            <div
              className={
                menuBarStatus
                  ? "w-full h-1 absolute top-2.5 max-sm:top-1.5 bg-custom-gray-1 dark:bg-white-400 transition-all duration-200 rounded-3xl -rotate-45"
                  : "w-full h-1 bg-custom-gray-1 dark:bg-white-400 transition-all duration-200 rounded-3xl"
              }
            ></div>
            {menuBarStatus ? (
              <>
                <div className="w-25 absolute top-10 left-0 py-3 flex flex-col items-center gap-3 bg-white-100 dark:bg-custom-gray-6 z-100 rounded-2xl rounded-tl-none">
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
    </>
  );
};

export default Navbar;
