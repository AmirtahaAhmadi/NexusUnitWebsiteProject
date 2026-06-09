import React from 'react'
import PersonalCard from './svg/star.svg'
import EmptyStar from './svg/emtystar.svg'
import AlmostEMPTYStar from './svg/AlmostEMPTYStar.png'
import HalfStar from './svg/HalfStart.png'
import moreThanHalfStar from './svg/moreThanHalfStar.png'
const Star = ({star}) => {
  return (
    <div className='w-full max-w-[25px]'>
   
    {star==1 ? ( <img className='w-full' src={PersonalCard}/>)
     : star==2 ? ( <img className='w-full' src={EmptyStar}/>) 
     : star==3 ?(<img className='w-full' src={AlmostEMPTYStar}/>)
      : star==4 ? (<img className='w-full' src={HalfStar}/>) : (<img className='w-full' src={moreThanHalfStar}/>)}

    </div>
  )
}

export default Star