import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import isAuthenticated from '../StatusChecking/AuthenticationStatus';

const DashboardLayout = () => {
  const isLoggedIn = isAuthenticated();
  const navigate1 = useNavigate();
  const HandleIsNotLoggedIn = () => {
    useEffect(() => {
      navigate1('/auth')
    }, [])
  }
  return (
    <>
      {isLoggedIn ? (
        <div className='w-full h-225 flex justify-center items-center'>
          <div className='w-360 h-full p-5 flex justify-between items-center'>
            <div className='w-80 h-full py-8 flex justify-between items-center bg-custom-blue-1 rounded-2xl'></div>
            <div></div>
          </div>
        </div>
      ) : HandleIsNotLoggedIn()}
    </>
  )
}

export default DashboardLayout;