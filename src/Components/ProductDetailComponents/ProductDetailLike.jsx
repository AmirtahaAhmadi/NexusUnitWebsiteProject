import React, { useEffect } from 'react'
import Like1 from '../../icons/LikeFalse'

const ProductDetailLike = ({loaded,likecount,courseId}) => {
    


  return (
 
              <div className="flex  p-1 justify-center items-center gap-1.5 pt-2  group cursor-pointer  bg-[#ECEFF1] rounded-[50px] w-[83px]">
                <div  className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all">
                  <Like1 />
                </div>
                <div>{loaded && likecount}</div>
              </div>



   
  )
}

export default ProductDetailLike