import React, { useEffect, useRef, useState } from 'react';
import CoursesList from '../CoursesList/CoursesList';
import searchIcon from '../../core/Icons/search-normal.svg';
// import view1Icon from '../../core/Icons/View1Icon.svg';
// import view2Icon from '../../core/Icons/View2Icon.svg';
import Pagination from '../Pagination/Pagination';
import { Grid3X3, Rows3 } from 'lucide-react';


const FilteredCoursesSection = ({ filters, resetFiltersStatus, setResetFiltersStatus }) => {
  const pageRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [s, setS] = useState('likeCount');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [viewOfCourses, setViewOfCourses] = useState(1);
  const [itemsInPageView, setItemsInPageView] = useState(9);
  const [filters2, setFilters2] = useState({
    rowOfPage: itemsInPageView,
    sortingCol: '',
    sortType: '',
    query: '',
    costDown: '',
    costUp: '',
    listTech: '',
    courseLvlId: '',
    courseTypeId: '',
    teacherId: '',
    pageNumber: currentPage,
  });
  const mediaQuery2 = window.matchMedia('(not (min-width: 640px))');
  const handleScreenChange2 = (e) => {
    if (e.matches) {
      setViewOfCourses(1)
      setItemsInPageView(9)
    }
  }
  useEffect(() => {
    const timeoutForViewOfCourses = setTimeout(() => {
      handleScreenChange2(mediaQuery2)
      mediaQuery2.addListener(handleScreenChange2)
    }, 100)
    return () => clearTimeout(timeoutForViewOfCourses)
  }, [])
  useEffect(() => {
    const timeoutForResetingFilters = setTimeout(() => {
      setFilters2(() => ({
        sortingCol: '',
        sortType: '',
        query: '',
        costDown: '',
        costUp: '',
        listTech: '',
        courseLvlId: '',
        courseTypeId: '',
        teacherId: '',
      }))
      setSearchQuery('')
      setS('likeCount')
    }, 100)
    setResetFiltersStatus(false)
    return () => clearTimeout(timeoutForResetingFilters)
  }, [resetFiltersStatus])
  useEffect(() => {
    const timeoutForRowOfPage = setTimeout(() => {
      setFilters2(prevState => ({
        ...prevState,
        rowOfPage: itemsInPageView,
      }))
    }, 100)
    const timeoutForFilters = setTimeout(() => {
      setFilters2(prevState => ({
        ...prevState,
        // sortingCol: [s, filters.filteredSortingCol].join(','),
        costDown: filters.filteredCourseCostDown,
        costUp: filters.filteredCourseCostUp,
        listTech: filters.filteredCategories,
        teacherId: filters.filteredCourseTeachersIds,
        pageNumber: currentPage,
      }))
    }, 2000)
    return () => (
      clearTimeout(timeoutForRowOfPage),
      clearTimeout(timeoutForFilters)
    );
  }, [filters, itemsInPageView, currentPage])
  // console.log(filters);
  // console.log(filters2);
  return (
    <>
      <div className='w-238 max-[1360px]:w-200 max-[1200px]:w-180 max-[1100px]:w-158 max-[1000px]:w-full flex flex-col items-center gap-8'>
        <div className='w-full h-14 max-[1360px]:h-12 max-[1000px]:pr-14 max-[580px]:pr-25 max-[520px]:pr-15 max-[390px]:pr-11 flex justify-between items-center'>
          <div className='w-25 max-[1360px]:w-22 max-[1000px]:w-25 max-[900px]:w-23 max-[700px]:w-20 max-[640px]:hidden h-full flex justify-around items-center bg-white-400 dark:bg-custom-gray-2 shadow-[0px_0px_5px_0px_#e1e1e1] dark:shadow-[0px_0px_5px_0px_#3D3D3D] rounded-2xl'>
            <div onClick={() => {
              setViewOfCourses(1)
              setCurrentPage(1)
              setItemsInPageView(9)
            }} className={viewOfCourses === 1 ? 'w-10 max-[1360px]:w-8.25 max-[1000px]:w-10 max-[700px]:w-8.25 h-10 max-[1360px]:h-8.25 max-[1000px]:h-10 max-[700px]:h-8.25 flex justify-center items-center bg-white-100 dark:bg-custom-gray-6 transition-all duration-100 cursor-pointer rounded-2xl max-[1360px]:rounded-[13px] max-[1000px]:rounded-2xl max-[700px]:rounded-[13px]' : 'w-10 max-[1360px]:w-8.25 max-[1000px]:w-10 max-[700px]:w-8.25 h-10 max-[1360px]:h-8.25 max-[1000px]:h-10 max-[700px]:h-8.25 flex justify-center items-center transition-all duration-100 cursor-pointer rounded-2xl max-[1360px]:rounded-[13px] max-[1000px]:rounded-2xl max-[700px]:rounded-[13px] hover:bg-white-500 dark:hover:bg-custom-gray-4'}>
              <Grid3X3 className='w-6 max-[1360px]:w-5.25 max-[1000px]:w-6 max-[700px]:w-5.25 h-6 max-[1360px]:h-5.25 max-[1000px]:h-6 max-[700px]:h-5.25 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
              {/* <img src={view1Icon} alt="view1Icon" className='w-6 max-[1360px]:w-5.25 max-[1000px]:w-6 max-[700px]:w-5.25 h-6 max-[1360px]:h-5.25 max-[1000px]:h-6 max-[700px]:h-5.25 cursor-pointer' /> */}
            </div>
            <div onClick={() => {
              setViewOfCourses(2)
              setCurrentPage(1)
              setItemsInPageView(5)
            }} className={viewOfCourses === 2 ? 'w-10 max-[1360px]:w-8.25 max-[1000px]:w-10 max-[700px]:w-8.25 h-10 max-[1360px]:h-8.25 max-[1000px]:h-10 max-[700px]:h-8.25 flex justify-center items-center bg-white-100 dark:bg-custom-gray-6 transition-all duration-100 cursor-pointer rounded-2xl max-[1360px]:rounded-[13px] max-[1000px]:rounded-2xl max-[700px]:rounded-[13px]' : 'w-10 max-[1360px]:w-8.25 max-[1000px]:w-10 max-[700px]:w-8.25 h-10 max-[1360px]:h-8.25 max-[1000px]:h-10 max-[700px]:h-8.25 flex justify-center items-center transition-all duration-100 cursor-pointer rounded-2xl max-[1360px]:rounded-[13px] max-[1000px]:rounded-2xl max-[700px]:rounded-[13px] hover:bg-white-500 dark:hover:bg-custom-gray-4'}>
              <Rows3 className='w-6 max-[1360px]:w-5.25 max-[1000px]:w-6 max-[700px]:w-5.25 h-6 max-[1360px]:h-5.25 max-[1000px]:h-6 max-[700px]:h-5.25 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
              {/* <img src={view2Icon} alt="view2Icon" className='w-6 max-[1360px]:w-5.25 max-[1000px]:w-6 max-[700px]:w-5.25 h-6 max-[1360px]:h-5.25 max-[1000px]:h-6 max-[700px]:h-5.25 cursor-pointer' /> */}
            </div>
          </div>
          <form className='w-155 max-[1360px]:w-130 max-[1200px]:w-115 max-[1100px]:w-100 max-[1000px]:w-120 max-[900px]:w-90 max-[580px]:w-70 max-[480px]:w-50 max-[360px]:w-40 h-full pt-px flex justify-between items-center bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_5px_0px_#e1e1e1] dark:shadow-[0px_0px_5px_0px_#3D3D3D] rounded-2xl'>
            <input type="text" name="courseSearch" id="courseSearch" ref={pageRef} placeholder='چی می خوای یاد بگیری؟' value={searchQuery} onChange={(e) => {
              setSearchQuery(e.target.value)
              setFilters2(prevState => ({
                ...prevState,
                query: e.target.value,
              }))
            }} className='w-xl max-[1360px]:w-[90%] h-full pb-0.75 pr-3 text-[16px] max-[1360px]:text-[14px] max-[1000px]:text-[15px] max-[900px]:text-[14px] max-[580px]:text-[13px] max-[480px]:text-[12px] max-[360px]:text-[11px] outline-0 rounded-r-2xl' />
            <label htmlFor="courseSearch" className='w-11 max-[1360px]:w-[10%] h-full max-[700px]:pb-0.5 pl-1 max-[700px]:pl-1.5 flex justify-center items-center rounded-l-2xl'><img src={searchIcon} alt="searchIcon" className='w-6 max-[700px]:w-5 h-6 max-[700px]:h-5' /></label>
          </form>
          <div className='w-50 max-[1360px]:w-40 max-[1200px]:w-35 max-[1100px]:w-32 max-[1000px]:w-40 max-[900px]:w-32 max-[700px]:w-27 max-[640px]:w-32 max-[580px]:w-28 max-[420px]:w-24 max-[700px]:pb-0.5 h-full px-2 bg-white-100 dark:bg-custom-gray-6 text-custom-gray-1 dark:text-white-400 text-[16px] max-[1360px]:text-[14px] max-[1100px]:text-[13px] max-[1000px]:text-[14px] max-[900px]:text-[13px] max-[700px]:text-[12px] max-[640px]:text-[13px] max-[420px]:text-[10px] shadow-[0px_0px_5px_0px_#e1e1e1] dark:shadow-[0px_0px_5px_0px_#3D3D3D] rounded-2xl'>
            <select name="sorting" id="sorting" value={s} onChange={(e) => {
              setS(e.target.value)
              // if (e.target.value === 'likeCount') {
              //   setFilters2(prevState => ({
              //     ...prevState,
              //     sortingCol: e.target.value,
              //     sortType: 'desc',
              //   }))
              // } else {
              setFilters2(prevState => ({
                ...prevState,
                sortingCol: e.target.value,
                sortType: 'desc',
              }))
              // }
            }} className='w-full h-full px-2 border-0 outline-0 cursor-pointer rounded-2xl'>
              <option value="likeCount">محبوب ترین</option>
              <option value="cost">گران ترین ها</option>
            </select>
          </div>
        </div>
        <div className='w-full [1440px]:h-307.75'>
          <CoursesList filters={filters2} setTotalPages={setTotalPages} itemsInPageView={itemsInPageView} viewNumber={viewOfCourses} />
        </div>
        <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} pageRef={pageRef} />
      </div>
    </>
  )
}

export default FilteredCoursesSection;