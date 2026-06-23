import { NewsBlogDetail } from "../../../core/Interceptor/Services/BlogDetailsServices/get";

export const GetBlogByid = async (id) => {
  try {
    const res = await NewsBlogDetail({ Id: id });
    const newsItem = res.data.news?.find((item) => item.id === id);
    console.log("news detail:", newsItem);
    return newsItem;
  } catch (error) {
    if (error.response) {
      console.log("Error Data:", error.response.data);
      return null;
    } else if (error.request) {
      console.log("Server connection error");
    } else {
      console.error(error);
    }
  } finally {
    console.log("done");
  }
};
