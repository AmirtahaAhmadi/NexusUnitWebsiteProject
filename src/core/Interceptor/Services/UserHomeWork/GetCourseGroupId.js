import apiClient from "../../interceptor";

export const GetCourseGroupCall = async (teacherId, courseId) => {
  try {
    const result = await apiClient.get(
      `/CourseGroup/GetCourseGroup?TeacherId=${teacherId}&CourseId=${courseId}`,
    );
    return result.data;
  } catch (error) {
    console.log("GetCourseGroupCall error:", error);
    throw error;
  }
};
