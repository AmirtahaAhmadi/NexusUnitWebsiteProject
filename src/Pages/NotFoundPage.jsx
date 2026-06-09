import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer/Footer';

const NotFoundPage = () => {
  return (
    <>
      <div className='w-full max-w-400 pt-8 flex justify-center items-center m-auto'>
        <Navbar />
      </div>
      <div className='w-full flex justify-center items-center mt-10'>
        <div className='flex flex-col items-center gap-5'>
          <p className='text-[250px] font-bold text-custom-blue-1 text-shadow-[2px_2px_0px_0px_#2196F3]'>404</p>
        </div>
      </div>
      <div className='overflow-hidden'>
        <Footer />
      </div>
    </>
  )
}

export default NotFoundPage;