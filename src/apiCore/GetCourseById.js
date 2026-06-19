import apiClient from "./BaseUrl";

const GetCourseByID = (id) => {
  return apiClient.get("/Home/GetCourseDetails", {
    params: {
      CourseId: id,
    },
  });
};

export default GetCourseByID;
