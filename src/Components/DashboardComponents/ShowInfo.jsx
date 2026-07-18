import React from 'react';
import { Outlet } from 'react-router-dom';
import OverviewTab from './InfoComponents/OverviewTab';
import InfoTabsTitle from './InfoTabsTitle';

const ShowInfo = ({ userInfo, currentTab, setProfileInfoRender }) => {
  return (
    <>
      <div className='w-265 max-[1400px]:w-[76%] max-[1100px]:w-full h-225 p-4 px-6 flex flex-col justify-between items-center gap-2 bg-white-100 dark:bg-custom-gray-6 [1400px]:shadow-[0px_0px_15px_0px_#e1e1e1] rounded-2xl max-[1440px]:rounded-none'>
        <InfoTabsTitle currentTab={currentTab} userInfo={userInfo} />
        <div className='w-full xl:h-195 max-xl:min-h-195 xl:overflow-hidden'>
          {currentTab === 'overview' ? (
            <OverviewTab userInfo={userInfo} setProfileInfoRender={setProfileInfoRender} />
          ) : (
            <Outlet context={{ userInfo, setProfileInfoRender }} />
          )}
        </div>
      </div>
    </>
  )
}

export default ShowInfo;