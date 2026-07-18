import apiclient from "../../interceptor";

export const putUpdateNewsComment = (
  commentId,
  newsId,
  title,
  describe,
  accept,
) => {
  return apiclient.put("/News/UpdateNewsComment", {
    id: commentId,
    newsId: newsId,
    title: title,
    describe: describe,
    accept: accept,
  });
};
