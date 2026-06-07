import React from 'react';
import { useOutletContext } from 'react-router-dom';

const PaymentsTab = () => {
  const userInfo = useOutletContext();
  return (
    <div>PaymentsTab</div>
  )
}

export default PaymentsTab;