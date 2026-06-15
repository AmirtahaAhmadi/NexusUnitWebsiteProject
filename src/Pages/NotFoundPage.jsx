import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer/Footer';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigateToHomePage = useNavigate();
  const handleNavigateToHomePage = () => {
    navigateToHomePage('/')
  }
  return (
    <>
      <div className='w-full max-w-400 pt-8 flex justify-center items-center m-auto'>
        <Navbar />
      </div>
      <div className='w-full flex justify-center items-center mt-10'>
        <div className='flex flex-col items-center gap-7'>
          <div className='flex flex-col items-center gap-1'>
            <p className='text-[250px] max-[1000px]:text-[200px] max-[420px]:text-[150px] font-bold text-custom-blue-1 drop-shadow-[2px_2px_7px_#2156846a]'>404</p>
            <p className='text-[30px] max-[1000px]:text-[25px] max-[420px]:text-[20px] text-custom-blue-1 drop-shadow-[2px_2px_7px_#2156846a]'>صفحه مورد نظر یافت نشد</p>
          </div>
          <button type="button" onClick={() => { handleNavigateToHomePage() }} className='w-65 max-[1000px]:w-52 max-[420px]:w-47 h-11 text-[18px] max-[1000px]:text-[16px] max-[420px]:text-[15px] text-white-100 bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-4xl hover:bg-custom-blue-2 hover:text-white-200'>بازگشت به صفحه اصلی</button>
        </div>
      </div>
      <div className='overflow-hidden'>
        <Footer />
      </div>
    </>
  )
}

export default NotFoundPage;