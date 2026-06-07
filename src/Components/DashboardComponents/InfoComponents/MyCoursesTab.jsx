import React from 'react';
import { useOutletContext } from 'react-router-dom';

const MyCoursesTab = () => {
  const userInfo = useOutletContext();
  return (
    <div>MyCoursesTab</div>
  )
}

export default MyCoursesTab;