import apiClient from "../../interceptor";

const getCoursePayment = (id) => {
  return apiClient.get(`/CoursePayment/${id}`);
};

export default getCoursePayment;
