import apiClient from "./BaseUrl";

const GetAllCourseLevel = () => {
  return apiClient.get("CourseLevel/GetAllCourseLevel");
};

export default GetAllCourseLevel;
