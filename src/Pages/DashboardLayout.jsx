import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserProfileInfo } from '../core/Interceptor/Services/DashboardServices/get';
import isAuthenticated from '../StatusChecking/AuthenticationStatus';
import SideBar from '../Components/DashboardComponents/SideBar';
import ShowInfo from '../Components/DashboardComponents/ShowInfo';
import UserInfoRenderCountStore from '../StateManagement/UserInfoRenderCountStore';
import { ClipLoader } from 'react-spinners';

const DashboardLayout = () => {
  const isLoggedIn = isAuthenticated();
  const [isLoading, setIsLoading] = useState(false);
  const [currentTab, setCurrentTab] = useState('overview');
  const { renderCount, setRenderCount } = UserInfoRenderCountStore();
  const [userInfo, setUserInfo] = useState([]);
  const fetchUserInfo = async () => {
    setIsLoading(true);
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    const timeoutForUserInfo = setTimeout(() => {
      fetchUserInfo();
    }, 100)
    return () => clearTimeout(timeoutForUserInfo)
  }, [renderCount])
  const navigate1 = useNavigate();
  const HandleIsNotLoggedIn = () => {
    useEffect(() => {
      navigate1('/auth')
    }, [])
  }

  useEffect(() => {
    const path = location.pathname.split('/').pop();
    if (location.pathname === '/dashboard') {
      setCurrentTab('overview');
    } else {
      setCurrentTab(path);
    }
  }, [location.pathname]);


  return (
    <>
      {isLoggedIn ? (
        <div className='w-full xl:h-225 max-xl:h-screen flex justify-center xl:items-center max-xl:bg-white-100 dark:max-xl:bg-custom-gray-6'>
          <div className='w-360 max-w-400 max-[1440px]:w-full xl:h-225 relative p-5 max-[1440px]:p-0 flex justify-between max-[1440px]:bg-white-100 dark:max-[1440px]:bg-custom-gray-6'>
            <SideBar userInfo={userInfo} currentTab={currentTab} setCurrentTab={setCurrentTab} />
            {renderCount == 0 ? (
              <>
                {isLoading ? (
                  <div className='w-full flex justify-center items-center'>
                    <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
                  </div>
                ) : (
                  <ShowInfo userInfo={userInfo} currentTab={currentTab} setProfileInfoRender={setRenderCount} />
                )}
              </>
            ) : (
              <ShowInfo userInfo={userInfo} currentTab={currentTab} setProfileInfoRender={setRenderCount} />
            )}
          </div>
        </div>
      ) : HandleIsNotLoggedIn()}
    </>
  )
}

export default DashboardLayout;