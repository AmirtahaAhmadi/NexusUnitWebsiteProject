import apiClient from "./BaseUrl";

const GetNews = (PageNumber, RowsOfPage, SortingCol, SortType) => {
  return apiClient.get("/News", {
    params: {
      PageNumber: PageNumber,
      RowsOfPage: RowsOfPage,
      SortingCol: SortingCol,
      SortType: SortType,
    },
  });
};

export default GetNews;
