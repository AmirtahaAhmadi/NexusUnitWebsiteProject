import apiClient from "../../interceptor";

export const NewsBlogDetail = (id) => {
  return apiClient.get(`/News/${id}`);
};

export const GetNewsComments = ({ NewsId }) => {
  return apiClient.get("/News/GetNewsComments", {
    params: {
      NewsId,
    },
  });
};
