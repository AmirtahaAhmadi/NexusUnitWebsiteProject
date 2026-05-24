import React from 'react';
import styles from '../../../Styles/LandingPageStyles/HeaderStyle.module.css';
import Navbar from '../../Navbar';

const Header = () => {
  return (
    <>
    <div className={`w-full h-225 px-10 py-2 flex flex-col justify-between items-center bg-[#E3F2FD] rounded-b-[45%] ${styles.mainBox}`}>
      <Navbar />
    </div>
    </>
  )
}

export default Header;