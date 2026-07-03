import apiClient from "../../interceptor";

const step1 = (reserveId) => {
  return apiClient.patch(
    `/NewVersion/CoursePayment/StepOneToPay/${reserveId}`,
    {
      callbackUrl: `http://localhost:5173/step1/callback/${reserveId}/`,
    },
  );
};

export default step1;
