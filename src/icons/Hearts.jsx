import React from 'react'
import heart from './svg/heart.svg'
import heart1 from './svg/heart1.svg'
const Hearts = ({state}) => {
  return (
    <div className='w-full'>
        {state ? (<div className='w-full'><img className='w-full' src={heart}/></div>) : (<div className='w-full'><img className='w-full' src={heart1}/></div>)}

    </div>
  )
}

export default Hearts