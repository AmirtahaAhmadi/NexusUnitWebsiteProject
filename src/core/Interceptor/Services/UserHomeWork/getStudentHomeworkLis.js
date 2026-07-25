import apiClient from "../../../../apiCore/BaseUrl";

export const getStudentHomeworkListCall = async () => {
  try {
    const response = await apiClient.get("/Session/StudentHomeworkList");
    return response.data;
  } catch (error) {
    console.error("StudentHomeworkList error:", error);
    throw error;
  }
};
