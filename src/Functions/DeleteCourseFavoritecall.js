import { deleteCourseFavorite } from "../core/deleteCourseFavorite/DeleteCourseFavorite";

export const DeleteCourseFavoritecall = async (courseId) => {
  try {
    const response = await deleteCourseFavorite(courseId);
    console.log(response);
    if (response.data.success === true) {
      console.log("عملیات با", response.data);
      return false;
    }
  } catch (error) {
    if (error.response) {
      console.log("Error Data: ", error.response.data);
      if (error.response.data.success === false) {
        // alert(error.response.data.message);
      } else {
        console.log("خطایی رخ داده است");
      }
    } else if (error.request) {
      alert("خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید");
      console.log("خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید");
    } else {
      console.error(error);
    }
  } finally {
    console.log("tamam shod");
  }
};
