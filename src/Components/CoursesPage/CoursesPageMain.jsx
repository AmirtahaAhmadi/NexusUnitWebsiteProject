import React from 'react';
import Navbar from '../Navbar';
import CoursesPageHeader from './CoursesPageComponents/CoursesPageHeader';

const CoursesPageMain = () => {
  return (
    <>
      <div className='w-full pt-5'>
        <Navbar />
      </div>
      <CoursesPageHeader />
    </>
  )
}

export default CoursesPageMain;