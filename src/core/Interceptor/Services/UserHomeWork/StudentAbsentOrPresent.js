import apiClient from "../../interceptor";

export const updateStudentAttendanceCall = async (data) => {
  try {
    const response = await apiClient.post("/Session/Student_AP", data);
    return response.data;
  } catch (error) {
    console.error("Attendance Error:", error.response?.data || error.message);
    throw error.response?.data || error.message;
  }
};
