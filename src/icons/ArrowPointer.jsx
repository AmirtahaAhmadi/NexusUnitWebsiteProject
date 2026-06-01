import React from 'react'
import Arro from './svg/arrow-left.svg'
const ArrowPointer = ({state}) => {
  return (
    <div className='w-[30px]'>
    {state ? <img className='w-full' src={Arro}/> : <img className='w-full rotate-180' src={Arro}/>} 
 
    </div>
  )
}

export default ArrowPointer