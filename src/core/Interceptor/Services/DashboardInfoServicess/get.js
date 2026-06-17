import apiClient from "../../interceptor";

export const GetMyCourses = ({
  SortType,
  RowsOfPage,
  SortingCol,
  Query,
  PageNumber,
}) => {
  return apiClient.get("/SharePanel/GetMyCourses", {
    PageNumber: PageNumber,

    RowsOfPage: RowsOfPage,

    SortingCol: SortingCol,

    SortType: SortType,

    Query: Query,
  });
};
