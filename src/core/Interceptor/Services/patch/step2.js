import apiClient from "../../interceptor";

const step2 = (reserveId, authority) => {
  return apiClient.patch(
    `/NewVersion/CoursePayment/StepTwoToPay/${reserveId}`,
    {
      Authority: authority,
    },
  );
};

export default step2;
