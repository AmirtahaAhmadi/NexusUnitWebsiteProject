import apiClient from "./BaseUrl";

const GetAllTeachers = () => {
  return apiClient.get("/Home/GetTeachers");
};

export default GetAllTeachers;
