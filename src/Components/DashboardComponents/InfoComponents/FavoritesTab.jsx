import React from 'react';
import { useOutletContext } from 'react-router-dom';

const FavoritesTab = () => {
  const userInfo = useOutletContext();
  return (
    <div>FavoritesTab</div>
  )
}

export default FavoritesTab;