import React, { useEffect, useState } from 'react';
import UserInfoRenderCountStore from '../../StateManagement/UserInfoRenderCountStore';
import { getUserProfileInfo } from '../../core/Interceptor/Services/DashboardServices/get';
import userImg from '/Images/UserImg.png';
import MultiAccountModal from './MultiAccountModal';
import { useNavigate } from 'react-router-dom';

const MultiAccount = ({ position }) => {
  const { renderCount, setRenderCount } = UserInfoRenderCountStore();
  const [multiAccountModalOpen, setMultiAccountModalOpen] = useState(false);
  const [userInfo, setUserInfo] = useState([]);
  const fetchUserInfo = async () => {
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data)
    } catch (error) {
      console.error(error)
    }
  }
  useEffect(() => {
    const timeoutForUserInfo = setTimeout(() => {
      fetchUserInfo();
    }, 100)
    return () => clearTimeout(timeoutForUserInfo)
  }, [renderCount])

  const navigate4 = useNavigate();
  const handleNavigation4 = () => {
    navigate4("/dashboard");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div onClick={() => {
        if (position == 'navbar') {
          handleNavigation4()
        } else {
          setMultiAccountModalOpen(true)
        }
      }} className='w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 relative flex justify-center items-center shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] transition-all duration-100 cursor-pointer rounded-full'>
        <img src={userInfo.currentPictureAddress || userImg} alt="" className='w-full h-full cursor-pointer rounded-full' />
      </div>
      {multiAccountModalOpen ? (
        <MultiAccountModal userInfo={userInfo} setRenderCount={setRenderCount} setMultiAccountModalOpen={setMultiAccountModalOpen} />
      ) : null}
    </>
  )
}

export default MultiAccount;