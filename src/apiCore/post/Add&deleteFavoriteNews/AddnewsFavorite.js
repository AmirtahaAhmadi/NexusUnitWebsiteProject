import apiClient from "../../../core/Interceptor/interceptor";

export const AddnewsFavorite = async (courseId) => {
  const res = await apiClient.post("/News/AddFavoriteNews", null, {
    params: {
      NewsId: courseId,
    },
  });

  return res.data;
};
