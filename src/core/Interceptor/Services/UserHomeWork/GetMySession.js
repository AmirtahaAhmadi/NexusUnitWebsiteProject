import apiClient from "../../interceptor";

export const GetMySessionCall = async () => {
  try {
    const result = await apiClient.get("/Schedual/GetMine");
    console.log("GetMySessionCall rrrr:", result);
    return result.data;
  } catch (error) {
    console.log("GetMySessionCall error:", error);
    throw error;
  }
};
