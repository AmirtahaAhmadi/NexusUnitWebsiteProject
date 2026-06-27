import Step1 from "./step1";

const step1Call = async (reserveId) => {
  try {
    const result = await Step1(reserveId);
    console.log("handleCoursePayment step1:", result);
    return result.data;
  } catch (error) {
    console.log("handleCoursePayment error:", error);
    return false;
  }
};

export default step1Call;
