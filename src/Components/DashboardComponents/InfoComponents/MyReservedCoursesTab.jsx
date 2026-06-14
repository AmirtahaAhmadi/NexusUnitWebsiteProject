import {  useOutletContext } from "react-router-dom";
import { GetMyCoursesReserve } from "../../../core/Interceptor/Services/MYreservedCourseTab/get";

const MyReservedCoursesTab = () => {
 
  const userInfo = useOutletContext();
  return(
 <div> MyReservedCoursesTab</div>
  )
};

export default MyReservedCoursesTab;
