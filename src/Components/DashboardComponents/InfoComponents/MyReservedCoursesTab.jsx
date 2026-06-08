import React from 'react';
import { useOutletContext } from 'react-router-dom';

const MyReservedCoursesTab = () => {
  const userInfo = useOutletContext();
  console.log(userInfo);
  
  return (
    <div>MyReservedCoursesTab</div>
  )
}

export default MyReservedCoursesTab;