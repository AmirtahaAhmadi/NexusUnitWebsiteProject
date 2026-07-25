import apiClient from "../../interceptor";

export const AddExerciseFileCallst2 = async (CouresUserHomeWorkId, files) => {
  try {
    const formData = new FormData();
    formData.append("CouresUserHomeWorkId", CouresUserHomeWorkId);

    files.forEach((file) => {
      formData.append("ExersiceFiles", file);
    });

    const response = await apiClient.post("/Session/AddExerciseFile", formData);
    return response.data;
  } catch (error) {
    console.error("AddExerciseFileCall error:", error);
    throw error;
  }
};
