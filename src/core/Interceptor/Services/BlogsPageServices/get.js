import itApiClient from "../../../../Interceptor/interceptor";


export const getNewsWidthPagination = ({ RowsOfPage, pageNumber,Query,SortingCol,SortType }) => {
  return itApiClient.get("/News", {
    params: {
      RowsOfPage: RowsOfPage,
      pageNumber: pageNumber,
      Query:Query,
      SortingCol:SortingCol,
      SortType:SortType,
    },
  });
};
