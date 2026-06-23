import React from "react";
import { useOutletContext } from "react-router-dom";

const MyReservedCoursesTab = () => {
 
  const { userInfo, setProfileInfoRender } = useOutletContext();
  return(
 <div> MyReservedCoursesTab</div>
  );
}

export default MyReservedCoursesTab;
