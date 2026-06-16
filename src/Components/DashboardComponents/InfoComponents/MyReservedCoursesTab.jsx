<<<<<<< HEAD
import { useOutletContext } from "react-router-dom";

const MyReservedCoursesTab = () => {
  const userInfo = useOutletContext();
  console.log(userInfo);

  return <div>MyReservedCoursesTab</div>;
=======
import {  useOutletContext } from "react-router-dom";

const MyReservedCoursesTab = () => {
 
  const userInfo = useOutletContext();
  return(
 <div> MyReservedCoursesTab</div>
  )
>>>>>>> feature/dashboard-reservedCourses
};

export default MyReservedCoursesTab;
