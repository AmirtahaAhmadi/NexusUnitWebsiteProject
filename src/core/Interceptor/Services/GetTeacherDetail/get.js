import apiClient from "../../interceptor";

export const GetTeachersDetail = ({ TeacherId }) => {
  return apiClient.get("/Home/GetTeacherDetails", {
    params: {
      TeacherId: TeacherId,
    },
  });
};
