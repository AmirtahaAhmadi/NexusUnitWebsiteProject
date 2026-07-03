import step2 from "./step2";

const step2Call = async (reserveId, authority) => {
  try {
    const result = await step2(reserveId, authority);
    console.log("handleCoursePayment step2:", result);
    return result.data;
  } catch (error) {
    console.log("handleCoursePayment step2 error:", error);
    return false;
  }
};

export default step2Call;
