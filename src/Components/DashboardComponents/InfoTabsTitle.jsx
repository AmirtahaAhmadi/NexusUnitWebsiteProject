import React from "react";
import useDarkMode from "../../Hooks/useDarkMode";
import moonIcon from "../../core/Icons/MoonIcon.svg";
// import sunImg from "/Images/SunImg.png";
import sunIcon from "../../core/Icons/SunIcon.svg";
import ShoppingBasket from "../NavbarComponent/ShoppingBasket";
import MultiAccount from "../MultiAccountComponents/MultiAccount";
import Notification from "../../NotificationComponents/Notification";

const InfoTabsTitle = ({ currentTab, userInfo }) => {
  const { isDarkOn, toggle } = useDarkMode();
  return (
    <>
      <div className="w-full h-20 max-sm:h-16 relative max-[1100px]:pr-15 max-sm:pr-10 flex flex-col justify-between items-center">
        <div className="w-full h-16 flex justify-between items-center rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="flex max-[1100px]:hidden items-center gap-1">
              <div className="w-0.75 h-0.75 bg-custom-blue-2 rounded-full"></div>
              <div className="w-4 h-0.75 bg-custom-blue-2 rounded-2xl"></div>
            </div>
            <p className="text-[20px] max-[640px]:text-[17px] max-[350px]:text-[15px] font-medium text-custom-gray-1 dark:text-white-400">
              {currentTab === "overview"
                ? "داشبورد"
                : currentTab === "profile-info"
                  ? "اطلاعات کاربری"
                  : currentTab === "courses"
                    ? "دوره های من"
                    : currentTab === "reserved-courses"
                      ? "دوره های رزرو شده"
                      : currentTab === "favorites"
                        ? "علاقه مندی ها"
                        : currentTab === "comments"
                          ? "دیدگاه های من"
                          : currentTab === "payments"
                            ? "پرداخت ها"
                            : currentTab === "security-settings"
                              ? "تنظیمات امنیتی"
                              : "تیکت پشتیبانی"}
            </p>
          </div>
          <div className="flex items-center gap-2 max-[350px]:gap-1">
            <div
              onClick={() => {
                toggle();
              }}
              className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-1 hover:bg-custom-gray-4" : "bg-white-200 hover:bg-white-400"} transition-all duration-100 cursor-pointer rounded-full`}
            >
              <img
                src={isDarkOn ? moonIcon : sunIcon}
                alt="themeIcon"
                className="w-6.75 dark:w-6 max-lg:w-6 dark:max-lg:w-5 max-sm:w-5 dark:max-sm:w-4 h-6.75 dark:h-6 max-lg:h-6 dark:max-lg:h-5 max-sm:h-5 dark:max-sm:h-4"
              />
            </div>
            <Notification userInfo={userInfo} />
            <MultiAccount position={'dashboard'} />
          </div>
        </div>
        <hr className="w-full max-[1100px]:absolute max-[1100px]:bottom-0 max-[1100px]:right-0 text-custom-black-1" />
      </div>
    </>
  );
};

export default InfoTabsTitle;
