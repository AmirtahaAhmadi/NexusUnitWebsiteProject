import React from 'react';
import { useOutletContext } from 'react-router-dom';

const MyCoursesTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  return (
    <div>MyCoursesTab</div>
  )
}

export default MyCoursesTab;