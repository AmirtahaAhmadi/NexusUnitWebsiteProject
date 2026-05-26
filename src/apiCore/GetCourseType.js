import apiClient from "./BaseUrl";

const GetCourseType = () => {
  return apiClient.get("/CourseType/GetCourseTypes");
};

export default GetCourseType;
