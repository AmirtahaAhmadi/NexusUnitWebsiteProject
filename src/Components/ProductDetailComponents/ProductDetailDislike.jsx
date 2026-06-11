import React, { useState } from 'react'
import Disslike from '../../icons/Dislike'
import { addCourseDislike } from '../../core/Interceptor/Services/AddCourseDissLinke.js/AddCourseDissLike'

const ProductDetailDislike = ({loaded,disslikecount,courseId}) => {
    const [userDissLiked,setuserDissLiked] = useState(false)

   const handleLike = ()=>{

        addCourseDislike(courseId).then((repond)=>{
                console.log("respond",repond)
      
        }).catch((err)=>{
                console.error('error',err)
                   console.log( courseId)
        })



    }









  return (
       <div
        onClick={()=>{
                handleLike();

        }}
       
       className="flex  p-1 bg-[#ECEFF1] gap-1.5 pt-2 justify-center group items-center  cursor-pointer  rounded-[50px] w-[83px]">
                <div className="group-hover:-translate-y-1 pt-1 group-hover:rotate-20 transition-all">
                  <Disslike />
                </div>
                <div className="">{loaded && disslikecount}</div>
        </div>
  )
}

export default ProductDetailDislike