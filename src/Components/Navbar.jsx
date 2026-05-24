import React from 'react';
import shoppingBagIcon from '../core/Icons/shopping-bag.svg'

const Navbar = () => {
  return (
    <div className='w-full flex justify-around items-center'>
      <div></div>
      <div></div>
      <div>
        <div className='w-10 h-10 pr-2 flex justify-between items-center bg-white-100 rounded-[100%]'><img src={shoppingBagIcon} alt="shoppingBagIcon" className='w-6 h-6' /></div>
        <div className='w-30 h-10 bg-custom-blue-1 text-white-100 rounded-3xl'>ورود به حساب</div>
      </div>
    </div>
  )
}

export default Navbar;