import axios from "axios";
import apiClient from "./BaseUrl";

const GetCourseTop10 = (top) => {
  return apiClient.get("/Home/GetCoursesTop", {
    params: {
      Count: top,
    },
  });
};

export default GetCourseTop10;
