import React from 'react';
import { Link } from 'react-router-dom';
import dashboardTabIcon from '../../core/Icons/DashboardTabIcon.svg';
import userProfileTabIcon from '../../core/Icons/UserProfileTabIcon.svg';
import myCoursesTabIcon from '../../core/Icons/MyCoursesTabIcon.svg';
import myReseredCoursesTabIcon from '../../core/Icons/MyReseredCoursesTabIcon.svg';
import myFavoritesTabIcon from '../../core/Icons/MyFavoritesTabIcon.svg';
import myCommentsTabIcon from '../../core/Icons/MyCommentsTabIcon.svg';
import myPaymentsTabIcon from '../../core/Icons/MyPaymentsTabIcon.svg';
import securitySettingsTabIcon from '/Images/SecuritySettingsTabIcon.png';

const Tabs = ({ userInfo, currentTab, setCurrentTab, setSideBarOpen }) => {
  console.log(userInfo)
  const tabs = [
    { id: 1, tabName: '', cTabName: 'overview', tabText: 'داشبورد', imageName: dashboardTabIcon },
    { id: 2, tabName: 'profile-info', cTabName: 'profile-info', tabText: 'اطلاعات کاربری', imageName: userProfileTabIcon },
    { id: 3, tabName: 'courses', cTabName: 'courses', tabText: 'دوره های من', imageName: myCoursesTabIcon },
    { id: 4, tabName: 'reserved-courses', cTabName: 'reserved-courses', tabText: 'دوره های رزرو شده', imageName: myReseredCoursesTabIcon },
    { id: 5, tabName: 'favorites', cTabName: 'favorites', tabText: 'علاقه مندی ها', imageName: myFavoritesTabIcon },
    { id: 6, tabName: 'comments', cTabName: 'comments', tabText: 'دیدگاه های من', imageName: myCommentsTabIcon },
    { id: 7, tabName: 'payments', cTabName: 'payments', tabText: 'پرداخت ها', imageName: myPaymentsTabIcon },
    { id: 8, tabName: 'security-settings', cTabName: 'security-settings', tabText: 'تنظیمات امنیتی', imageName: securitySettingsTabIcon },
    { id: 9, tabName: 'ticket', cTabName: 'ticket', tabText: 'تیکت پشتیبانی', imageName: '' },
  ];
  const handleClickedTabEvent = (tName) => {
    setCurrentTab(tName)
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
    if (window.innerWidth < 1100) {
      setSideBarOpen(false)
    }
  }

  return (
    <>
      <div className='w-full flex flex-col items-center text-[16px] gap-1'>
        {tabs.map((tab) => (
          // <div disabled={userInfo.profileCompletionPrecetage < 90 ? true : false} className='w-full'>
          <Link to={tab.tabName != '' ? '/dashboard/' + tab.tabName : '/dashboard'} key={tab.id} className='w-full'>
            <div key={tab.id} onClick={() => { handleClickedTabEvent(tab.cTabName) }} className={`w-full h-14 p-2 flex items-center gap-2 ${currentTab === tab.cTabName ? 'bg-custom-black-2' : 'hover:bg-custom-black-1'} transition-all duration-100 cursor-pointer rounded-[10px]`}>
              <img src={tab.imageName} alt={tab.imageName} className='w-6 h-6' />
              <p>{tab.tabText}</p>
            </div>
          </Link>
          // </div>
        ))}
      </div>
    </>
  )
}

export default Tabs;