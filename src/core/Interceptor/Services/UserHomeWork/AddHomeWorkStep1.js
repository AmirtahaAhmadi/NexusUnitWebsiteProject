import apiClient from "../../interceptor";

export const AddCourseUserHomeWorkCall = async (data) => {
  try {
    const result = await apiClient.post("/Session/AddCourseUserHomeWork", {
      hwid: data.hwid,
      cstudentId: "59",
    });

    return result.data;
  } catch (error) {
    console.log("AddCourseUserHomeWork error", error);
    throw error;
  }
};
