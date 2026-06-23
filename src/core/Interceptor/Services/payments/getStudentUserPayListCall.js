import { getStudentUserPayList } from "./getStudentUserPayList";

const getStudentUserPayListCall = async (courseId) => {
  try {
    const result = await getStudentUserPayList(courseId);
    console.log("hellother", result);
    return result.data;
  } catch (error) {
    console.error("StudentUserPayList error:", error);
  }
};

export default getStudentUserPayListCall;
