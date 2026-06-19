import React from 'react';
import { useOutletContext } from 'react-router-dom';

const CommentsTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  return (
    <div>CommentsTab</div>
  )
}

export default CommentsTab;