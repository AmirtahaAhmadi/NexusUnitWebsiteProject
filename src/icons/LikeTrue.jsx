import React from 'react'
import Like from './svg/like.svg'
import { ThumbsUp } from 'lucide-react'
const LikeTrue = ({state}) => {
  return (
    <div>
   {!state ?  (<div className='w-full'><ThumbsUp size={24} fill='#2196f3' /></div>) : (<div className='w-full'><ThumbsUp size={18} fill='#2196f3' /></div>)} </div>
  )
}

export default LikeTrue