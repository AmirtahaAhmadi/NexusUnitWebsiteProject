import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import AddAccountStore from '../../StateManagement/AddAccountStore';
import AuthStepStore from '../../StateManagement/AuthStepStore';
// import { getUserAccounts } from '../../core/Interceptor/Services/MultiAccountServices/get';
// import { dateToLocal } from '../../assets/TolocalDate/TolocalDate';
import { ClipLoader } from 'react-spinners';
import userImg from '/Images/UserImg.png';

const MultiAccountModal = ({ userInfo, setRenderCount, setMultiAccountModalOpen }) => {
  const setAddAccountStatus = AddAccountStore((state) => state.setAddAccountStatus);
  const setAuthStatus = AuthStepStore((state) => state.setAuthStatus);
  // const userAccounts = JSON.parse(localStorage.getItem("userAccounts"));
  const [userAccounts, setUserAccounts] = useState([]);
  // console.log(userAccounts)
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("userAccounts"));
    if (stored) {
      setUserAccounts(stored);
    }
  }, [])
  
  const handleDeleteAccountFromUserAccounts = (accountUserIdForDelete) => {
    setUserAccounts(prev => {
      const updated = prev.filter(item => item.userId != accountUserIdForDelete);
      localStorage.setItem('userAccounts', JSON.stringify(updated));
      return updated;
    })
  }
  
  const navigateToAuthPage = useNavigate();

  return (
    <>
      <div className='w-full h-full pt-35 fixed top-0 right-0 flex justify-center z-50'>
        <div onClick={() => { setMultiAccountModalOpen(false) }} className='w-full h-full fixed top-0 right-0 bg-custom-black-2 backdrop-blur-[2px] z-55'></div>
        <div className='w-170 max-[900px]:w-full h-110 p-5 flex flex-col items-center gap-8 bg-white-100 dark:bg-custom-gray-6 shadow-[-2px_2px_8px_0px_#848484] dark:shadow-[-2px_2px_8px_0px_#3D3D3D] rounded-3xl overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none z-60'>
          <div className='w-full flex justify-between items-center'>
            <div className='text-[18px] text-custom-gray-1 dark:text-white-400'>حساب های شما</div>
            <X onClick={() => { setMultiAccountModalOpen(false) }} className='w-6 h-6 text-black dark:text-white-400 cursor-pointer' />
          </div>
          <div className='w-full flex flex-col items-center gap-3'>
            {userAccounts.map((account) => (
              <div key={account.userId}
                onClick={() => {
                  localStorage.setItem("token", account.userToken)
                  setMultiAccountModalOpen(false)
                  setRenderCount(prev => prev + 1)
                }}
                className='w-full h-25 p-2 px-3 flex justify-between items-center bg-white-100 dark:bg-custom-gray-6 border border-custom-gray-1 dark:border-white-400 transition-all duration-100 cursor-pointer rounded-2xl overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none hover:bg-white-600 dark:hover:bg-custom-gray-4'>
                <div className='flex items-center gap-4'>
                  <div className='w-21 h-21 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] rounded-full'><img src={account.userImage || userImg} alt="" className='w-full h-full rounded-full' /></div>
                  <div className='h-full flex flex-col justify-between text-custom-gray-1 dark:text-white-400'>
                    <p>{account.userName}</p>
                    <p>{account.userGmail}</p>
                    <p>{account.userPhoneNumber}</p>
                  </div>
                </div>
                {account.userToken != localStorage.getItem('token') && (
                  <button type='button' title='حذف اکانت'>
                    <X onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteAccountFromUserAccounts(account.userId);
                    }} className='w-6 h-6 text-custom-red-5 dark:text-custom-red-1 cursor-pointer' />
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className='w-full flex max-[530px]:flex-col justify-center items-center gap-2'>
            <button type="button" onClick={() => {
              setAddAccountStatus(true)
              setAuthStatus('login')
              navigateToAuthPage('/auth')
            }} className='h-11 px-4 flex justify-center items-center gap-2 text-[17px] max-[1000px]:text-[16px] max-[420px]:text-[15px] text-white-100 bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-blue-2'>
              <Plus className='w-6 h-6' />
              <p className='pt-0.5'>افزودن حسابی که وجود دارد</p>
            </button>
            <button type="button" onClick={() => {
              setAddAccountStatus(true)
              setAuthStatus('SignUp')
              navigateToAuthPage('/auth')
            }} className='h-11 px-4 flex justify-center items-center gap-2 text-[17px] max-[1000px]:text-[16px] max-[420px]:text-[15px] text-white-100 bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-blue-2'>
              <Plus className='w-6 h-6' />
              <p className='pt-0.5'>افزودن حساب جدید</p>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default MultiAccountModal;