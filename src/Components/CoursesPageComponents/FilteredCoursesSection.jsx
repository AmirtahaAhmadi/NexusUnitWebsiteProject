import React, { useEffect, useState } from 'react';
import CoursesList from '../CoursesList';
import searchIcon from '../../core/Icons/search-normal.svg';
import view1Icon from '../../core/Icons/View1Icon.svg';
import view2Icon from '../../core/Icons/View2Icon.svg';

const FilteredCoursesSection = ({ filters }) => {
  // console.log(filters);
  const [searchQuery, setSearchQuery] = useState('');
  const [s, setS] = useState('');
  const [viewOfCourses, setViewOfCourses] = useState(1);
  const [filters2, setFilters2] = useState({
    rowOfPage: 9,
    sortingCol: '',
    sortType: '',
    query: '',
    costDown: '',
    listTech: '',
    courseLvlId: '',
    courseTypeId: '',
    teacherId: '',
    pageNumber: 1,
  });
  useEffect(() => {
    const timeoutForFilters = setTimeout(() => {
      setFilters2(prevState => ({
        ...prevState,
        costDown: filters.filteredCoursePrice,
        listTech: filters.filteredCategories,
        teacherId: filters.filteredCourseTeachersIds,
      }))
    }, 2000)
    return () => clearTimeout(timeoutForFilters);
  }, [filters])
  return (
    <>
      <div className='w-238 flex flex-col justify-between items-center gap-8'>
        <div className='w-full h-14 flex justify-between items-center'>
          <div className='w-25 h-14 flex justify-around items-center bg-white-400 shadow-[0px_0px_5px_0px_#e1e1e1] rounded-2xl'>
            <div onClick={() => { setViewOfCourses(1) }} className={viewOfCourses === 1 ? 'w-10 h-10 flex justify-center items-center bg-white-100 transition-all duration-100 cursor-pointer rounded-2xl' : 'w-10 h-10 flex justify-center items-center transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-500'}><img src={view1Icon} alt="view1Icon" className='w-6 h-6 cursor-pointer' /></div>
            <div onClick={() => { setViewOfCourses(2) }} className={viewOfCourses === 2 ? 'w-10 h-10 flex justify-center items-center bg-white-100 transition-all duration-100 cursor-pointer rounded-2xl' : 'w-10 h-10 flex justify-center items-center transition-all duration-100 cursor-pointer rounded-2xl hover:bg-white-500'}><img src={view2Icon} alt="view2Icon" className='w-6 h-6 cursor-pointer' /></div>
          </div>
          <form className='w-155 h-14 pt-px flex justify-between items-center bg-white-100 shadow-[0px_0px_5px_0px_#e1e1e1] rounded-2xl'>
            <input type="text" name="mainSearch" id="mainSearch" placeholder='چی می خوای یاد بگیری؟' value={searchQuery} onChange={(e) => {
              setSearchQuery(e.target.value)
              setFilters2(prevState => ({
                ...prevState,
                query: e.target.value,
              }))
            }} className='lg:w-xl md:w-123 sm:w-93 max-sm:w-[90%] h-full pb-0.75 pr-3 lg:text-[16px] sm:text-[14px] max-sm:text-[13px] outline-0 rounded-r-2xl' />
            <label htmlFor="mainSearch" className='w-11 max-sm:w-[10%] h-full pl-1 flex justify-center items-center rounded-l-2xl'><img src={searchIcon} alt="searchIcon" className='w-6 max-sm:w-5 h-6 max-sm:h-5' /></label>
          </form>
          <div className='w-50 h-14 px-2 bg-white-100 text-custom-gray-1 shadow-[0px_0px_5px_0px_#e1e1e1] rounded-2xl'>
            <select name="sorting" id="sorting" value={s} onChange={(e) => {
              setS(e.target.value)
              if (e.target.value === 'likeCount') {
                setFilters2(prevState => ({
                  ...prevState,
                  sortingCol: e.target.value,
                }))
              } else {
                setFilters2(prevState => ({
                  ...prevState,
                  sortingCol: e.target.value,
                }))
              }
            }} className='w-full h-14 px-2 border-0 outline-0 cursor-pointer rounded-2xl'>
              <option value="likeCount">محبوب ترین</option>
              <option value="cost">گران ترین ها</option>
            </select>
          </div>
        </div>
        <div className='w-full h-307.75'>
          <CoursesList filters={filters2} />
        </div>
      </div>
    </>
  )
}

export default FilteredCoursesSection;