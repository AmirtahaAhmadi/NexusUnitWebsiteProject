import apiClient from "./BaseUrl";

const getCurses = (
  RowsOfPage,
  PageNumber,
  SortingCol,
  SortType,
  TechCount,
  ListTech,
  PriceRange,
  Search,
) => {
  const listTechParam = Array.isArray(ListTech) ? ListTech.join(",") : ListTech;

  return apiClient.get("/Home/GetCoursesWithPagination", {
    params: {
      RowsOfPage,
      PageNumber,
      SortingCol,
      SortType,
      TechCount,
      ListTech: listTechParam,
      CostUp: PriceRange[1],
      CostDown: PriceRange[0],
      Query: Search,
    },
  });
};

export default getCurses;
