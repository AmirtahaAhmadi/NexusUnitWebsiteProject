import React from 'react';
import { useNavigate } from 'react-router-dom';
import CoursesList from '../../CoursesList/CoursesList';

const CoursesSection = () => {
  const navigate1 = useNavigate();
  const handleNavigation1 = () => {
    navigate1('/courses')
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
  const filters = {
    rowOfPage: 4,
    sortingCol: '',
    sortType: '',
    query: '',
    costDown: '',
    costUp: 10000000,
    listTech: '',
    courseLvlId: null,
    courseTypeId: '',
    teacherId: '',
    pageNumber: 1,
  }
  return (
    <>
      <div className='w-7xl max-2xl:w-[86%] max-w-400 2xl:h-146.75 flex flex-col justify-between items-center m-auto mt-15 max-2xl:gap-10'>
        <div className='w-70 max-sm:w-[98%] pt-2 flex flex-col items-center gap-3'>
          <p className='text-[36px] max-lg:text-[34px] max-md:text-[32px] max-sm:text-[31px] text-custom-gray-1 dark:text-white-400 font-black'>دوره های آموزشی</p>
          <div className='w-[90%] max-lg:w-[86%] max-md:w-[80%] h-0.75 bg-linear-to-r from-white-200 dark:from-white-200-dark via-custom-blue-1 via-50% to-white-200 dark:to-white-200-dark to-100%'></div>
        </div>
        <CoursesList filters={filters} viewNumber={1} positionCalling={'landingPage'} />
        <div onClick={() => { handleNavigation1() }} className='w-32.75 max-lg:w-28 h-12 max-lg:h-10 flex justify-center items-center bg-custom-blue-1 text-white-100 dark:text-white-400 text-[14px] max-lg:text-[12px] transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2'>مشاهده همه</div>
      </div>
    </>
  )
}

export default CoursesSection;