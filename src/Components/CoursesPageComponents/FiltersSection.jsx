import React, { useEffect, useState } from 'react';
import { getAllTeachers } from '../../core/Interceptor/Services/CoursesPageServices/get';
import { getAllTechs } from '../../core/Interceptor/Services/LandingPageServices/get';
import FilteredCoursesSection from './FilteredCoursesSection';
import trashIcon from '../../core/Icons/trash.svg';
import filterIcon from '../../core/Icons/filter.svg';
// import searchIcon from '../../core/Icons/search-normal.svg';
import arrowDownIcon from '../../core/Icons/arrow-down.svg';
import arrowUpIcon from '../../core/Icons/arrow-up.svg';


let fCategories = [];
let fCourseTeachers = [];

const FiltersSection = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [v4, setV4] = useState(0);
  const [FiltersForShow, setFiltersForShow] = useState({
    filteredCategories: '',
    filteredCourseTeachersIds: '',
    filteredCoursePrice: '',
  });
  const [categoriesOpenStatus, setCategoriesOpenStatus] = useState(true);
  const [priceOpenStatus, setPriceOpenStatus] = useState(true);
  const [timeOpenStatus, setTimeOpenStatus] = useState(true);
  const [teachersOpenStatus, setTeachersOpenStatus] = useState(true);
  const timeSpans = [
    { id: 1, timeSpan: 15, },
    { id: 2, timeSpan: 30, },
    { id: 3, timeSpan: 45, },
    { id: 4, timeSpan: 60, },
    { id: 5, timeSpan: 90, },
  ];
  const fetchFilters = async () => {
    setIsLoading(true);
    try {
      const response = await getAllTechs();
      setFilters(response.data)
      // console.log('دیتای دریافتی از سرور: ', response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  const fetchTeachers = async () => {
    setIsLoading(true);
    try {
      const response = await getAllTeachers();
      setTeachers(response.data)
      // console.log('دیتای دریافتی از سرور: ', response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    fetchFilters();
    fetchTeachers();
  }, [])
  return (
    <>
      <div className='w-[90%] max-w-360 flex justify-between text-custom-gray-1 m-auto mt-20'>
        {isLoading ? (<p className='text-sm'>درحال فراخوانی دیتا...</p>) : (
          <>
            <form className='w-74 pt-3 flex flex-col items-center gap-5 bg-white-100 rounded-3xl'>
              <div className='w-68 h-12 px-2 flex justify-between items-center bg-white-400 rounded-2xl'>
                <div className='flex items-center gap-2'>
                  <img src={filterIcon} alt="filterIcon" className='w-5 h-5' />
                  <p className='text-[16px] font-bold'>فیلتر</p>
                </div>
                <div className='w-8 h-8 flex justify-center items-center bg-custom-red-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-red-4'><img src={trashIcon} alt="resetFiltersIcon" className='w-5 h-5 cursor-pointer' /></div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400'>
                <div onClick={() => { setCategoriesOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>دسته بندی ها</p>
                  <img src={categoriesOpenStatus ? arrowUpIcon : arrowDownIcon} alt="categoriesArrowIcon" className='w-4 h-4 cursor-pointer' />
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-2 ease-in-out ${categoriesOpenStatus ? `max-h-${filters.length * 10} opacity-100` : 'max-h-0 opacity-0'}`}>
                  {filters.map((tech) => (
                    <div key={tech.id} className='w-full flex items-center gap-2'>
                      <input type="checkbox" name={tech.id} id={tech.id} onChange={(e) => {
                        if (fCategories.includes(e.target.id)) {
                          fCategories = fCategories.filter(item => item !== e.target.id)
                        } else {
                          fCategories.push(e.target.id)
                        }
                        setFiltersForShow(prevState => ({
                          ...prevState,
                          filteredCategories: fCategories.join(','),
                        }))
                      }} className='w-5 h-5 appearance-none border border-white-700 bg-white-400 rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor={tech.id} className='text-[14px] text-gray-500'>{tech.techName}</label>
                    </div>
                  ))}
                </div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400'>
                <div onClick={() => { setPriceOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>قیمت</p>
                  <img src={priceOpenStatus ? arrowUpIcon : arrowDownIcon} alt="priceArrowIcon" className='w-4 h-4 cursor-pointer' />
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-5 ease-in-out ${priceOpenStatus ? `max-h-60 opacity-100` : 'max-h-0 opacity-0'}`}>
                  <div className='w-full flex flex-col items-center gap-1'>
                    <div className='w-full flex justify-between items-center'>
                      <p className='text-[12px] text-gray-500'>از {v4} تومان</p>
                      <p className='text-[12px] text-gray-500'>تا 10,000,000 تومان</p>
                    </div>
                    <input type="range" name="price" id="price" min={0} max={10000000} step={50000} value={v4} onChange={(e) => {
                      setV4(e.target.value)
                      setFiltersForShow(prevState => ({
                        ...prevState,
                        filteredCoursePrice: e.target.value,
                      }))
                    }} className='w-full' />
                  </div>
                  <div className='w-full flex justify-between items-center'>
                    <div className='flex items-center gap-1'>
                      <input type="radio" name="costStatus" id="free" className='w-5 h-5 appearance-none border border-white-700 bg-white-400 rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor="free" className='text-[14px] text-gray-500'>فقط رایگان</label>
                    </div>
                    <div className='flex items-center gap-1'>
                      <input type="radio" name="costStatus" id="cost" className='w-5 h-5 appearance-none border border-white-700 bg-white-400 rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor="cost" className='text-[14px] text-gray-500'>فقط پولی</label>
                    </div>
                    <div className='flex items-center gap-1'>
                      <input type="radio" name="costStatus" id="all" className='w-5 h-5 appearance-none border border-white-700 bg-white-400 rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor="all" className='text-[14px] text-gray-500'>همه</label>
                    </div>
                  </div>
                </div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400'>
                <div onClick={() => { setTimeOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>مدت زمان</p>
                  <img src={timeOpenStatus ? arrowUpIcon : arrowDownIcon} alt="categoriesArrowIcon" className='w-4 h-4 cursor-pointer' />
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-2 ease-in-out ${timeOpenStatus ? `max-h-${timeSpans.length * 10} opacity-100` : 'max-h-0 opacity-0'}`}>
                  {timeSpans.map((timeSpan) => (
                    <div key={timeSpan.id} className='w-full flex items-center gap-2'>
                      <input type="checkbox" name={timeSpan.id} id={timeSpan.id} onChange={() => {
                        // if (fCategories.includes(e.target.id)) {
                        //   fCategories = fCategories.filter(item => item !== e.target.id)
                        // } else {
                        //   fCategories.push(e.target.id)
                        // }
                        // setFiltersForShow(prevState => ({
                        //   ...prevState,
                        //   filteredCategories: fCategories.join(','),
                        // }))
                      }} className='w-5 h-5 appearance-none border border-white-700 bg-white-400 rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor={timeSpan.id} className='text-[14px] text-gray-500'>{timeSpan.timeSpan} روزه</label>
                    </div>
                  ))}
                </div>
              </div>
              <div className='w-full p-4 flex flex-col gap-3'>
                <p className='text-[16px] font-bold'>اساتید دوره</p>
                {isLoading ? (
                  <p className='text-sm'>درحال فراخوانی دیتا...</p>
                ) : (
                  <div className='w-full flex flex-col items-center gap-1'>
                    {teachers.map((teacher) => (
                      <div key={teacher.id} className='w-full flex items-center gap-2'>
                        <input type="checkbox" name={teacher.teacherId} id={teacher.teacherId} onChange={(e) => {
                          if (fCourseTeachers.includes(e.target.id)) {
                            fCourseTeachers = fCourseTeachers.filter(item => item !== e.target.id)
                          } else {
                            fCourseTeachers.push(e.target.id)
                          }
                          setFiltersForShow(prevState => ({
                            ...prevState,
                            filteredCourseTeachersIds: fCourseTeachers.join(','),
                          }))
                        }} />
                        <label htmlFor={teacher.teacherId} className='text-[14px] text-gray-500'>{teacher.teacherId}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </form>
            <FilteredCoursesSection filters={FiltersForShow} />
          </>
        )}
      </div>
    </>
  )
}

export default FiltersSection;