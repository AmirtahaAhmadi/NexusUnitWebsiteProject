import React from 'react';
import { useOutletContext } from 'react-router-dom';

const PaymentsTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  return (
    <div>PaymentsTab</div>
  )
}

export default PaymentsTab;