import { DeleteCourseDissLike } from "./DeleteCourseDissLike";

export const DeleteCourseDissLikeCall = async (courseId) => {
  try {
    const response = await DeleteCourseDissLike(courseId);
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
