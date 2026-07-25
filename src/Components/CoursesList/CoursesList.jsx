import React, { useEffect, useState } from 'react';
import { getCourseWithPagination } from '../../core/Interceptor/Services/LandingPageServices/get';
import CoursesListView1 from './CoursesListViews/CoursesListView1';
import CoursesListView2 from './CoursesListViews/CoursesListView2';
import { ClipLoader } from 'react-spinners';

const CoursesList = ({ filters, setTotalPages, itemsInPageView, viewNumber, positionCalling }) => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const fetchCourses = async (filters, setTotalPages, itemsInPageView) => {
    setIsLoading(true);

    try {
      const response = await getCourseWithPagination({
        rowOfPage: filters.rowOfPage,
        sortingCol: filters.sortingCol,
        sortType: filters.sortType || "desc",
        query: filters.query,
        costDown: filters.costDown,
        costUp: filters.costUp,
        listTech: filters.listTech,
        courseLvlId: filters.courseLvlId || null,
        courseTypeId: filters.courseTypeId,
        startDate: filters.startDate,
        endDate: filters.endDate,
        teacherId: filters.teacherId,
        pageNumber: filters.pageNumber,
      });
      setCourses(response.data.courseFilterDtos)
      // console.log(response.data.courseFilterDtos)
      setTotalPages(Math.ceil(response.data.totalCount / itemsInPageView)) || ''
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    const timeoutForCourses = setTimeout(() => {
      fetchCourses(filters, setTotalPages, itemsInPageView);
    }, 200)
    return () => clearTimeout(timeoutForCourses)
  }, [filters, setTotalPages, itemsInPageView])
  return (
    <>
      {isLoading ? (
        <div className='w-full flex justify-center items-center'>
          <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
        </div>
      ) : courses.length == 0 ? (
        <p className='w-full text-center text-[16px] text-custom-gray-1 dark:text-white-400'>دوره ای یافت نشد!</p>
      ) : (
        <>
          {viewNumber === 1 ? (
          <CoursesListView1 courses={courses} positionCalling={positionCalling} />
          ) : (
            <CoursesListView2 courses={courses} />
          )}
        </>
      )}
    </>
  );
};

export default CoursesList;
