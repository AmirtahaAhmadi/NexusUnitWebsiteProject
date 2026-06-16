import React, { useEffect, useState } from 'react'
import { PostReserveCall } from '../../core/Interceptor/Services/Reserve/postReserveCall'
const EzafeKardan = (
    {CourseCost,
        CourseId,
        Loaded
    }
) => {
     const [Courseid,setCourseid] = useState()
    const [Coursecost,setCourseCost] = useState()
    const [isLoading,setisLoading] = useState(true)

    useEffect(()=>{
        setCourseid(CourseId)
        setCourseCost(CourseCost)

     




    },[])

 const ReserveHandler = async () => {
        const result = await PostReserveCall(Courseid);

  }


  return (
      <div className="flex justify-between items-center my-6">


              {isLoading ? (

                    <div 
                onClick={
                    ()=>{
                            ReserveHandler()
                    }


                } 
              
              
              className="p-4 bg-BlueForSomeicons cursor-pointer text-white rounded-[80px] font-semibold">
                اضافه کردن
              </div>

              
              ) : (<div
                onClick={
                       ()=>{
            
                    }

                }
              
                className="p-4 bg-custom-red-4 cursor-pointer text-white rounded-[80px] font-semibold"
              >
                 تجدید نظر

              </div>)}
            
              <div className="flex gap-1 items-center">
                <div className="text-BlueForSomeicons font-semibold">
                {CourseCost}
                </div>
                <div className="font-semibold">تومان</div>
              </div>
            </div>
  )
}

export default EzafeKardan