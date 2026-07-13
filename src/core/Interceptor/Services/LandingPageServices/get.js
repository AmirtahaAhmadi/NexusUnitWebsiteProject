import apiClient from "../../interceptor";

export const getCourseWithPagination = ({
  rowOfPage,
  sortingCol,
  sortType,
  query,
  costDown,
  costUp,
  techCount,
  listTech,
  courseLvlId,
  courseTypeId,
  teacherId,
  pageNumber,
}) => {
  return apiClient.get("/Home/GetCoursesWithPagination", {
    params: {
      RowsOfPage: rowOfPage,
      SortingCol: sortingCol,
      SortType: sortType,
      Query: query,
      CostDown: costDown,
      CostUp: costUp,
      TechCount: techCount ?? 1,
      ListTech: listTech,
      courseLevelId: courseLvlId,
      CourseTypeId: courseTypeId,
      // StartDate: startDate,
      // EndDate: endDate,
      TeacherId: teacherId,
      PageNumber: pageNumber,
    },
  });
};

export const getAllTechs = () => {
  return apiClient.get("/Home/GetTechnologies");
};

export const getNews = (PageNumber, RowsOfPage) => {
  return apiClient.get("/News", {
    params: {
      PageNumber: PageNumber,
      RowsOfPage: RowsOfPage,
    },
  });
};
