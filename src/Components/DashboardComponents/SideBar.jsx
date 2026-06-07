import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Tabs from './Tabs';
import userImg from '/Images/UserImg.png';
import homeIcon from '../../core/Icons/HomeIcon.svg';
import logoutIcon from '../../core/Icons/logout.svg';
import backIconImg from '/Images/BackIconImg.png';

const SideBar = ({ userInfo, currentTab, setCurrentTab }) => {
  const [sideBarOpen, setSideBarOpen] = useState(true);
  const [sideBarOpenAbsolute, setSideBarOpenAbsolute] = useState(false);
  const navigate1 = useNavigate();
  const handleNavigation1 = () => {
    navigate1('/')
  }
  const mediaQuery = window.matchMedia('(not (min-width: 1100px))');
  const handleScreenChange = (e) => {
    if (e.matches) {
      setSideBarOpen(false)
      setSideBarOpenAbsolute(true)
    } else {
      setSideBarOpen(true)
      setSideBarOpenAbsolute(false)
    }
  }
  const sideBarRef = useRef(null);
  useEffect(() => {
    const handleClickOutsideOfSideBar = (e) => {
      if (window.innerWidth < 1100 && sideBarRef.current && !sideBarRef.current.contains(e.target)) {
        setSideBarOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutsideOfSideBar);
    return () => document.removeEventListener('mousedown', handleClickOutsideOfSideBar);
  }, [])
  useEffect(() => {
    const timeoutForSideBarStatus = setTimeout(() => {
      handleScreenChange(mediaQuery)
      mediaQuery.addListener(handleScreenChange)
    }, 100)
    return () => clearTimeout(timeoutForSideBarStatus)
  }, [])
  return (
    <>
      <div onClick={() => {
        if (!sideBarOpen) {
          setSideBarOpenAbsolute(true)
        } else {
          setSideBarOpenAbsolute(false)
        }
        setSideBarOpen(true)
      }} className='w-7.5 max-sm:w-6 h-6 max-sm:h-4.5 max-[1100px]:absolute max-[1100px]:top-9.25 max-[1100px]:right-8.25 hidden max-[1100px]:flex flex-col justify-between items-center transition-all duration-150 cursor-pointer z-10'>
        <div className={sideBarOpen ? 'w-full h-1 absolute top-2.5 max-sm:top-1.5 bg-custom-gray-1 transition-all duration-200 rounded-3xl rotate-45' : 'w-full h-1 bg-custom-gray-1 transition-all duration-200 rounded-3xl'}></div>
        <div className={sideBarOpen ? 'hidden' : 'w-full h-1 bg-custom-gray-1 rounded-3xl'}></div>
        <div className={sideBarOpen ? 'w-full h-1 absolute top-2.5 max-sm:top-1.5 bg-custom-gray-1 transition-all duration-200 rounded-3xl -rotate-45' : 'w-full h-1 bg-custom-gray-1 transition-all duration-200 rounded-3xl'}></div>
      </div>
      <div ref={sideBarRef} className={`w-80 max-[1400px]:w-[24%] max-[1100px]:w-80 max-[400px]:w-full h-225 max-[1100px]:absolute p-4 ${sideBarOpen && !sideBarOpenAbsolute ? 'flex' : sideBarOpen && sideBarOpenAbsolute ? 'flex absolute top-0 right-0' : 'hidden'} flex flex-col justify-between items-center bg-linear-to-b from-custom-blue-1 to-custom-blue-2 text-white-100 rounded-2xl max-[1440px]:rounded-none max-[1100px]:rounded-l-2xl max-[400px]:rounded-none z-20`}>
        <div className='w-full flex flex-col items-center gap-8'>
          <div className='w-full flex flex-col items-center gap-3'>
            <div className='w-full flex justify-between items-center'>
              <div onClick={() => { handleNavigation1() }} className='w-12 h-12 pb-0.5 pl-0.5 flex justify-center items-center transition-all duration-100 cursor-pointer rounded-full hover:bg-custom-black-1 active:bg-custom-black-2'><img src={homeIcon} alt="homeIcon" className='w-6 h-6 cursor-pointer' /></div>
              <div onClick={() => { setSideBarOpen(false) }} className='w-12 h-12 hidden max-[1100px]:flex justify-center items-center transition-all duration-100 cursor-pointer rounded-full hover:bg-custom-black-1 active:bg-custom-black-2'><img src={backIconImg} alt="backIconImg" className='w-3 h-5 cursor-pointer' /></div>
            </div>
            <div className='w-full flex flex-col items-center gap-5'>
              <div className='w-35 max-[1400px]:w-25 h-35 max-[1400px]:h-25'><img src={userImg} alt="userImg" className='w-full h-full rounded-full' /></div>
              <p>{userInfo.fName || 'کاربر'} خوش آمدید</p>
              <hr className='w-full text-white-900' />
            </div>
          </div>
          <Tabs currentTab={currentTab} setCurrentTab={setCurrentTab} setSideBarOpen={setSideBarOpen}  />
        </div>
        <div onClick={() => {
          localStorage.removeItem('token')
          handleNavigation1()
        }} className='w-full h-14 p-2 flex items-center gap-2 transition-all duration-100 cursor-pointer rounded-[10px] hover:bg-custom-black-1 active:bg-custom-black-2'>
          <img src={logoutIcon} alt="logoutIcon" className='w-6 h-6' />
          <p>خروج از حساب</p>
        </div>
      </div>
    </>
  )
}

export default SideBar;