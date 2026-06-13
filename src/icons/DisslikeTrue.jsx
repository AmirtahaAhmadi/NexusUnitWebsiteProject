import React from 'react'
import { ThumbsDown } from 'lucide-react'
const DisslikeTrue = ({state}) => {
  return (
    <div>
        {!state ?     <div className='w-full'><ThumbsDown size={24} fill='#2196f3'/></div> :     <div className='w-full'><ThumbsDown size={18} fill='#2196f3'/></div>}


    </div>

  )
}

export default DisslikeTrue