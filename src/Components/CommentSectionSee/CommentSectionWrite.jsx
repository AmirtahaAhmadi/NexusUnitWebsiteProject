import React, { useEffect } from 'react'
import ima from './pic.png'
import Like1 from '../../icons/LikeFalse'
import Disslike from '../../icons/DislikeFalse'
import PayamHa from '../../icons/PayamHa'
const CommentSectionSee = ({AllComments}) => {
        useEffect(()=>{
                    // console.log("showing all comments",AllComments)

                
        },[AllComments])


  return (
    <div className='flex gap-1 flex-col flex-col-reverse p-3  '>
            <div className='w-full relative
             rounded-[10px] text-[13px] p-3 pb-10 mb-1 '>
                {AllComments.describe}

                <div className='absolute   right-18 bottom-1  flex gap-2 items-center px-2 rounded-[10px] bg-[#ECEFF1]' >

                  <div ><Like1 state={true}/></div>  
                    <div className='pt-1.5 '>{AllComments.likeCount}</div>
                </div>
                   <div className='absolute right-4 bottom-1 flex gap-2  items-center px-2 rounded-[10px] bg-[#ECEFF1]' >
                    
                   
                      <div> <Disslike state={true}/></div>
                      <div className='pt-1.5 '>{AllComments.disslikeCount}</div>  
                </div>

                
               <div className='absolute  right-35 bottom-2 flex flex-row-reverse select-none cursor-pointer gap-2  items-center px-2 rounded-[10px]' >


                              <div className='w-[15px]'> <PayamHa/></div>
                      <div className=' '>پاسخ</div>  


                </div>
              

            </div>
            <div className='w-fit relative flex justify-center  items-center gap-2'>
            <div className=' rounded-[100%] overflow-hidden  shrink-0 w-[50px] h-[50px]'><img className='w-full' src={ima}/> 
            
                
            </div>
            
                    <div className='text-[14px]'>{AllComments.author}</div>
            </div>
    </div>
  )
}

export default CommentSectionSee