import React from 'react'
import Like from './svg/like.svg'
import { ThumbsUp } from 'lucide-react'
const Like1 = ({state}) => {
  return (
    <div>
   {!state ?  (<div className='w-full'><ThumbsUp size={24} /></div>) : (<div className='w-full'><ThumbsUp size={18} /></div>)} </div>
  )
}

export default Like1