import apiClient from "../../interceptor";

export const addComment = (newsId, userIpAddress, title, describe, userId) => {
  return apiClient.post("/News/CreateNewsComment", {
    newsId: newsId,
    userIpAddress: userIpAddress,
    title: title,
    describe: describe,
    userId: userId,
  });
};
