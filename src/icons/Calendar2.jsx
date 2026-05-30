import React from 'react'
import cal from './svg/calendar-2.svg'
import cal2 from './svg/calendar-3.svg'
const Calendar2 = ({state}) => {
  return (
    <div className='w-full'>
        <div className='w-full'>
     {state? (<img src={cal2}/>): (<img src={cal}/>) }     

        </div>

    </div>
  )
}

export default Calendar2