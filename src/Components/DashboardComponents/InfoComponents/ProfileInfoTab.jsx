import React from 'react';
import { useOutletContext } from 'react-router-dom';

const ProfileInfoTab = () => {
  const userInfo = useOutletContext();
  return (
    <div>ProfileInfoTab</div>
  )
}

export default ProfileInfoTab;