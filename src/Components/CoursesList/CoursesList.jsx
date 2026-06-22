import React, { useEffect, useState } from "react";
import { getCourseWithPagination } from "../../core/Interceptor/Services/LandingPageServices/get";
import CoursesListView1 from "./CoursesListViews/CoursesListView1";
import CoursesListView2 from "./CoursesListViews/CoursesListView2";
import { getCurrentUserFavoriteCourses } from "../../core/Interceptor/Services/CoursesPageServices/get";
import isAuthenticated from "../../StatusChecking/AuthenticationStatus";

const CoursesList = ({ filters, setTotalPages, itemsInPageView, viewNumber }) => {
  const [courses, setCourses] = useState([]);
  const [currentUserFavoriteCoursesIds, setCurrentUserFavoriteCoursesIds] =
    useState([]);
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
        costUp: 10000000,
        listTech: filters.listTech,
        courseTypeId: filters.courseTypeId,
        teacherId: filters.teacherId,
        pageNumber: filters.pageNumber,
      });

      console.log("hey!", response.data);

      setCourses(response.data.courseFilterDtos || []);
      setTotalPages(Math.ceil(response.data.totalCount / itemsInPageView));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchUserFavoriteCourses = async () => {
    if (!isAuthenticated()) {
      setCurrentUserFavoriteCoursesIds([]);
      return;
    }

    try {
      const response = await getCurrentUserFavoriteCourses();

      const favoriteCourses = response.data.favoriteCourseDto || [];
      const favoriteIds = favoriteCourses.map((fCourse) => fCourse.courseId);

      setCurrentUserFavoriteCoursesIds(favoriteIds);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const timeoutForCourses = setTimeout(() => {
      fetchCourses(filters, setTotalPages, itemsInPageView);
      fetchUserFavoriteCourses();
    }, 200);

    return () => clearTimeout(timeoutForCourses);
  }, [filters, setTotalPages, itemsInPageView]);

  return (
    <>
      {isLoading ? (
        <p className="text-sm text-custom-gray-1 dark:text-white-400">
          درحال فراخوانی دیتا...
        </p>
      ) : (
        <>
          {viewNumber === 1 ? (
            <CoursesListView1
              courses={courses}
              favoriteCourses={currentUserFavoriteCoursesIds}
            />
          ) : (
            <CoursesListView2
              courses={courses}
              favoriteCourses={currentUserFavoriteCoursesIds}
            />
          )}
        </>
      )}
    </>
  );
};

export default CoursesList;
