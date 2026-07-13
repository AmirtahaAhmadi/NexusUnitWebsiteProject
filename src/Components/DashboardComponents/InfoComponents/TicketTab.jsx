import React from 'react';
import { useOutletContext } from 'react-router-dom';

const TicketTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();

  return (
    <>
      <div>TicketTab</div>
    </>
  )
}

export default TicketTab;