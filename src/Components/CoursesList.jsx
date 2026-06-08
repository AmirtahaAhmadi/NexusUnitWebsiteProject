import React, { useEffect, useState } from 'react';
import { getCourseWithPagination } from '../core/Interceptor/Services/LandingPageServices/get';
import courseImg from '/Images/CourseImg.png'
import noteIcon from '../core/Icons/note-2.svg';
import timeIcon from '../core/Icons/clock-2.svg';
import calenderIcon from '../core/Icons/calendar-2.svg';
import likeIcon from '../core/Icons/heart.svg';
import { Link } from 'react-router-dom';
import { Card } from './Card';
const CoursesList = ({ filters }) => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const dateToLocal = (a) => {
    const date = new Date(a);
    const formattedDate = date.toLocaleDateString('fa-IR');
    return formattedDate
  }
  const fetchCourses = async (filters) => {
    // console.log(filters)
    setIsLoading(true);
    try {
      const response = await getCourseWithPagination({
        rowOfPage: filters.rowOfPage,
        sortingCol: filters.sortingCol,
        sortType: filters.sortType || 'asc',
        query: filters.query,
        costDown: filters.costDown,
        costUp: 10000000,
        listTech: filters.listTech,
        courseLvlId: filters.courseLvlId || 1,
        courseTypeId: filters.courseTypeId,
        teacherId: filters.teacherId,
        pageNumber: filters.pageNumber,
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
    fetchCourses(filters);
  }, [filters])


useEffect(()=>{
  console.log("course",courses)

},[courses])

  return (
    <>
      {isLoading ? (
        <p className='text-sm text-custom-gray-1'>درحال فراخوانی دیتا...</p>
      ) : (
        <div className='w-full 2xl:h-97.25 flex md:flex-wrap max-md:flex-col justify-between items-center gap-3 max-md:gap-5'>
          {courses.map((course) => (
           <Card course={course}/>
          ))}
        </div>
      )}
    </>
  )
}

export default CoursesList;