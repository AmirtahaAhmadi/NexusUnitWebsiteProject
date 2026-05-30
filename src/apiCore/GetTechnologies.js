import apiClient from "./BaseUrl";

const GetTechnologies = () => {
  return apiClient.get("/Home/GetTechnologies");
};

export default GetTechnologies;
