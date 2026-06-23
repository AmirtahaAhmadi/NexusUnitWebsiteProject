import React from 'react'
import { ThumbsDown } from 'lucide-react'
const DisslikeFalse = ({state}) => {
  return (
    <div>
        {!state ?     <div className='w-full'><ThumbsDown size={24}/></div> :     <div className='w-full'><ThumbsDown size={18}/></div>}


    </div>

  )
}

export default DisslikeFalse