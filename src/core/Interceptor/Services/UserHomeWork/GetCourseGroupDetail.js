import apiClient from "../../interceptor";

export const GetCourseGroupDetailsCall = async (id) => {
  try {
    const result = await apiClient.get(`/CourseGroup/Details?Id=${id}`);
    return result;
  } catch (error) {
    console.log("GetCourseGroupDetailsCall error:", error);
    throw error;
  }
};
