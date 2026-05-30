import React from 'react';
import Navbar from '../Navbar';
import CoursesPageHeader from './CoursesPageComponents/CoursesPageHeader';
import FiltersSection from './CoursesPageComponents/FiltersSection';

const CoursesPageMain = () => {
  return (
    <>
      <div className='w-full pt-8'>
        <Navbar />
      </div>
      <CoursesPageHeader />
      <FiltersSection />
    </>
  )
}

export default CoursesPageMain;