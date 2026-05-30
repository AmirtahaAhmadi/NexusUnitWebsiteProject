import React, { useEffect, useState } from 'react';
import { getAllTeachers } from '../../../core/Interceptor/Services/CoursesPageServices/get';
import { getAllTechs } from '../../../core/Interceptor/Services/LandingPageServices/get';
import FilteredCoursesSection from './FilteredCoursesSection';
import trashIcon from '../../../core/Icons/trash.svg';
import filterIcon from '../../../core/Icons/filter.svg';
import searchIcon from '../../../core/Icons/search-normal.svg';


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
      <div className='w-[90%] flex justify-between text-custom-gray-1 m-auto mt-20 mb-20'>
        {isLoading ? (<p className='text-sm'>درحال فراخوانی دیتا...</p>) : (
          <>
            <form className='w-74 h-194.75 p-3 flex flex-col items-center gap-5 bg-white-100 rounded-3xl'>
              <input type="checkbox" name="" id="" className=' bg-amber-700 w-3.5 h-3.5 checked:bg-blue-500 appearance-auto' style={{ border: "20px" }} />
              <div className='w-full h-12 px-2 flex justify-between items-center bg-white-400 rounded-2xl'>
                <div className='flex items-center gap-2'>
                  <img src={filterIcon} alt="filterIcon" className='w-5 h-5' />
                  <p className='text-[16px] font-bold'>فیلتر</p>
                </div>
                <div className='w-8 h-8 flex justify-center items-center bg-custom-red-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-red-4'><img src={trashIcon} alt="resetFiltersIcon" className='w-5 h-5 cursor-pointer' /></div>
              </div>
              <div className='w-full p-4 flex flex-col gap-3 rounded-lg'>
                <p className='text-[16px] font-bold'>دسته بندی ها</p>
                {isLoading ? (
                  <p className='text-[14px]'>درحال فراخوانی دیتا...</p>
                ) : (
                  <div className='w-full flex flex-col items-center gap-1'>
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
                        }} />
                        <label htmlFor={tech.id} className='text-[14px] text-gray-500'>{tech.techName}</label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className='w-full p-4 flex flex-col gap-3 rounded-lg'>
                <p className='text-[16px] font-bold'>قیمت</p>
                <div className='flex flex-col gap-3'>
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
                  }} />
                </div>
              </div>
              <div className='w-full p-4 flex flex-col gap-3 rounded-lg'>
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