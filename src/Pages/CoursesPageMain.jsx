import React from 'react';
import Navbar from '../Components/Navbar';
import CoursesPageHeader from '../Components/CoursesPageComponents/CoursesPageHeader';
// import FiltersSection from '../Components/CoursesPageComponents/FiltersSection';

const CoursesPageMain = () => {
  return (
    <>
      <div className='w-full max-w-400 pt-8 flex justify-center items-center m-auto'>
        <Navbar />
      </div>
      <div className='w-full pl-29.25 flex justify-center items-center m-auto'>
        <CoursesPageHeader />
      </div>
      {/* <FiltersSection /> */}
    </>
  )
}

export default CoursesPageMain;