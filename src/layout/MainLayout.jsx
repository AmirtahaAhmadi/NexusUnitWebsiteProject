import React from 'react'
import { Outlet } from 'react-router-dom'
import ScrollToTopButton from '../Components/ScrollToTopButton';

const MainLayout = () => {
  return (
    <div className=''>
      <Outlet />
      <ScrollToTopButton />
    </div>
  )
}

export default MainLayout;