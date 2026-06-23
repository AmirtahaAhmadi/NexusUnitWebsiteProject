import React, { useEffect, useState } from 'react';
import { getCourseWithPagination } from '../../core/Interceptor/Services/LandingPageServices/get';
import CoursesListView1 from './CoursesListViews/CoursesListView1';
import CoursesListView2 from './CoursesListViews/CoursesListView2';

const CoursesList = ({ filters, setTotalPages, itemsInPageView, viewNumber }) => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const fetchCourses = async (filters, setTotalPages, itemsInPageView) => {
    setIsLoading(true);

    try {
      const response = await getCourseWithPagination({
        rowOfPage: filters.rowOfPage,
        sortingCol: filters.sortingCol,
        sortType: filters.sortType || "asc",
        query: filters.query,
        costDown: filters.costDown,
        costUp: filters.costUp,
        listTech: filters.listTech,
        // courseLvlId: filters.courseLvlId || 1,
        courseTypeId: filters.courseTypeId,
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
        <p className="text-sm text-custom-gray-1 dark:text-white-400">
          درحال فراخوانی دیتا...
        </p>
      ) : (
        <>
          {viewNumber === 1 ? (
            <CoursesListView1 courses={courses} />
          ) : (
            <CoursesListView2 courses={courses} />
          )}
        </>
      )}
    </>
  );
};

export default CoursesList;
