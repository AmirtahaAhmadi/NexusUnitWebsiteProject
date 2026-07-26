import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import GeneralInfoSection from './ProfileInfoTabComponents/GeneralInfoSection';
import LocationInfoSection from './ProfileInfoTabComponents/LocationInfoSection';
import SocialMediaInfoSection from './ProfileInfoTabComponents/SocialMediaInfoSection';
import UserInfoRenderCountStore from '../../../StateManagement/UserInfoRenderCountStore';
import { getUserProfileInfo } from '../../../core/Interceptor/Services/DashboardServices/get';
import { ClipLoader } from 'react-spinners';

const ProfileInfoTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  const { renderCount, setRenderCount } = UserInfoRenderCountStore();

  const [isLoading, setIsLoading] = useState(false);
  const [userInfo2, setUserInfo2] = useState([]);
  const fetchUserInfo2 = async () => {
    setIsLoading(true);
    try {
      const response = await getUserProfileInfo();
      setUserInfo2(response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    const timeoutForUserInfo2 = setTimeout(() => {
      fetchUserInfo2();
    }, 100)
    return () => clearTimeout(timeoutForUserInfo2)
  }, [renderCount])
  // console.log(userInfo)
  const [infoTabSectionStatus, setInfoTabSectionStatus] = useState('generalInfoSection');
  const handleInfoSectionsStatus = (infoSectionName) => {
    setInfoTabSectionStatus(infoSectionName)
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
  return (
    <>
      {isLoading ? (
        <div className='w-full flex justify-center items-center'>
          <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
        </div>
      ) : (
        <div className='w-full h-full py-4 pb-20 flex flex-col items-center gap-5'>
          <div className='w-full flex max-[420px]:justify-between items-center gap-4 max-[420px]:gap-0'>
            <div onClick={() => { handleInfoSectionsStatus('generalInfoSection') }} className={`w-27 max-[380px]:w-20 h-11 flex justify-center items-center text-[14px] max-[380px]:text-[11px] font-medium ${infoTabSectionStatus === 'generalInfoSection' ? 'text-white-100 bg-custom-blue-1' : 'text-custom-gray-5 dark:text-white-300 border border-custom-gray-5 dark:border-white-300 hover:bg-white-200 dark:hover:bg-custom-gray-4'} transition-all duration-100 cursor-pointer rounded-2xl`}>اطلاعات کلی</div>
            <div onClick={() => { handleInfoSectionsStatus('locationInfoSection') }} className={`w-27 max-[380px]:w-20 h-11 flex justify-center items-center text-[14px] max-[380px]:text-[11px] font-medium ${infoTabSectionStatus === 'locationInfoSection' ? 'text-white-100 bg-custom-blue-1' : 'text-custom-gray-5 dark:text-white-300 border border-custom-gray-5 dark:border-white-300 hover:bg-white-200 dark:hover:bg-custom-gray-4'} transition-all duration-100 cursor-pointer rounded-2xl`}>موقعیت مکانی</div>
            <div onClick={() => { handleInfoSectionsStatus('socialMediaInfoSection') }} className={`w-27 max-[380px]:w-20 h-11 flex justify-center items-center text-[14px] max-[380px]:text-[11px] font-medium ${infoTabSectionStatus === 'socialMediaInfoSection' ? 'text-white-100 bg-custom-blue-1' : 'text-custom-gray-5 dark:text-white-300 border border-custom-gray-5 dark:border-white-300 hover:bg-white-200 dark:hover:bg-custom-gray-4'} transition-all duration-100 cursor-pointer rounded-2xl`}>شبکه اجتماعی</div>
          </div>
          <div className='w-full h-full px-px overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none'>
            {infoTabSectionStatus === 'generalInfoSection' ? (
              <GeneralInfoSection userInfo={userInfo2} setProfileInfoRender={setRenderCount} />
            ) : infoTabSectionStatus === 'locationInfoSection' ? (
              <LocationInfoSection userInfo={userInfo2} setProfileInfoRender={setRenderCount} />
            ) : (
              <SocialMediaInfoSection userInfo={userInfo2} setProfileInfoRender={setRenderCount} />
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default ProfileInfoTab;