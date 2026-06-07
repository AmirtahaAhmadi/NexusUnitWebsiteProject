import React from 'react';
import { useOutletContext } from 'react-router-dom';

const CommentsTab = () => {
  const userInfo = useOutletContext();
  return (
    <div>CommentsTab</div>
  )
}

export default CommentsTab;