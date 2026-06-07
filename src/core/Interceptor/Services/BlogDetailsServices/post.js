import apiClient from "../../interceptor";

export const AddCourseFavorite = (NewsId ) => {
  return apiClient.post("/News/NewsLike", {
  NewsId :NewsId ,
  });
};
