import { DeleteCourseLike } from "./DeleteCourselike";

export const deleteCourseLikeCall = async (userLikeId) => {
  try {
    const response = await DeleteCourseLike(userLikeId);
    console.log(response);
    if (response.data.success === true) {
      console.log(response.data);
    }
    return 2;
  } catch (error) {
    if (error.response) {
      console.log("Error Data: ", error.response.data);
      return error.response.data;
    } else if (error.request) {
      alert("خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید");
      console.log("خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید");
    } else {
      console.error(error);
    }
  } finally {
    console.log("");
  }
};
