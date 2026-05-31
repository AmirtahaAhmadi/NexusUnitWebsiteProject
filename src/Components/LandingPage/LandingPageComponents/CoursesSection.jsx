import React, { useEffect, useState } from 'react';
import { getCourseWithPagination } from '../../../core/Interceptor/Services/LandingPageServices/get';
import courseImg from '/Images/CourseImg.png'
import noteIcon from '../../../core/Icons/note-2.svg';
import timeIcon from '../../../core/Icons/clock-2.svg';
import calenderIcon from '../../../core/Icons/calendar-2.svg';
import likeIcon from '../../../core/Icons/heart.svg';
import { useNavigate } from 'react-router-dom';

const CoursesSection = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const dateToLocal = (a) => {
    const date = new Date(a);
    const formattedDate = date.toLocaleDateString('fa-IR');
    return formattedDate
  }
  const fetchSomeCourses = async () => {
    setIsLoading(true);
    try {
      const response = await getCourseWithPagination({
        rowOfPage: 4,
        pageNumber: 1,
      });
      setCourses(response.data.courseFilterDtos)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    fetchSomeCourses();
  }, [])
  const navigate1 = useNavigate();
  const handleNavigation1 = () => {
    navigate1('/courses')
  }
  return (
    <>
      <div className='w-7xl max-2xl:w-[86%] max-w-360 2xl:h-146.75 flex flex-col justify-between items-center m-auto mt-15 max-2xl:gap-10'>
        <div className='w-70 max-sm:w-[98%] h-17.5 max-lg:h-14 pt-2 flex flex-col justify-between items-center'>
          <p className='text-[24px] max-lg:text-[22px] max-md:text-[20px] max-sm:text-[19px] text-custom-gray-1'>دوره های آموزشی</p>
          <div className='w-[90%] max-lg:w-[86%] max-md:w-[80%] h-0.75 bg-linear-to-r from-white-200 via-custom-blue-1 via-50% to-white-200 to-100%'></div>
        </div>
        {isLoading ? (
          <p className='text-sm text-custom-gray-1'>درحال فراخوانی دیتا...</p>
        ) : (
          <div className='w-full 2xl:h-97.25 flex md:flex-wrap max-md:flex-col justify-between items-center gap-3 max-md:gap-5'>
            {courses.map((course) => (
              <div key={course.courseId} className='w-74 max-md:w-100 max-sm:w-74 h-97.25 max-md:h-120 max-sm:h-97.25 p-3 flex flex-col justify-between items-center text-custom-gray-1 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2'>
                <div className='w-full h-45 max-md:h-60 max-sm:h-45 cursor-pointer rounded-[20px]'><img src={courseImg} alt="courseImg" className='w-full h-full cursor-pointer rounded-[20px]' /></div>
                <div className='w-full'>
                  <p className='text-[14px]'>{course.title}</p>
                </div>
                <div className='w-full h-10 px-1 flex justify-around items-center bg-white-400 rounded-3xl'>
                  <div className='flex items-center gap-1'>
                    <img src={noteIcon} alt="noteIcon" className='w-3.5 h-3.5' />
                    <p className='text-[12px]'>202 درس</p>
                  </div>
                  <div className='flex items-center gap-1'>
                    <img src={timeIcon} alt="timeIcon" className='w-3.5 h-3.5' />
                    <p className='text-[12px]'>14 درس</p>
                  </div>
                  <div className='flex items-center gap-1'>
                    <img src={calenderIcon} alt="calenderIcon" className='w-3.5 h-3.5' />
                    <p className='text-[12px]'>{dateToLocal(course.startTime)}</p>
                  </div>
                </div>
                <div className='w-full flex justify-between items-center'>
                  <p className='text-[13px]'>مدرس: {course.teacherName}</p>
                  <p className='text-[13px]'>{course.capacity} دانش آموز</p>
                </div>
                <div className='w-full flex justify-between items-center'>
                  <div className='w-12.75 h-8 px-1 flex justify-around items-center bg-custom-red-2 text-custom-red-1 transition-all duration-100 cursor-pointer rounded-3xl hover:bg-custom-red-3'>
                    <img src={likeIcon} alt="likeIcon" className='w-4 h-4' />
                    <p className='pt-px text-[14px]'>{course.likeCount}</p>
                  </div>
                  <div className=''>
                    <p className='text-[14px]'><span className='text-custom-blue-1'>{course.cost}</span> تومان</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        <div onClick={() => { handleNavigation1() }} className='w-32.75 max-lg:w-28 h-12 max-lg:h-10 flex justify-center items-center bg-custom-blue-1 text-white-100 text-[14px] max-lg:text-[12px] transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2 hover:text-white-200'>مشاهده همه</div>
      </div>
    </>
  )
}

export default CoursesSection;