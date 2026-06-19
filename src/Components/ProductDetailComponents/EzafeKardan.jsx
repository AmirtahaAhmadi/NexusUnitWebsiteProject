import React, { useEffect, useState } from 'react'
import { PostReserveCall } from '../../core/Interceptor/Services/Reserve/postReserveCall'
import { GetReserveCourseCall } from '../../core/Interceptor/Services/Reserve/GetReserveCourseCall'
import { CheckReserve } from '../../core/Interceptor/Services/Reserve/CheckReserve'
import { DeleteReserveCourseCall } from '../../core/Interceptor/Services/Reserve/DeleteReserveCourseCall'
const EzafeKardan = (
    {CourseCost,
        CourseId,
        Loaded
    }
) => {

     const [Courseid,setCourseid] = useState()
    const [courseCost,setCourseCost] = useState()
    const [resOrNot,setresOrNot] = useState(true)
    const [getid,setgetid] = useState()
  const [refresh,setrefresh] =  useState(false)
    useEffect(()=>{
      if(CourseId){ 
        setCourseid(CourseId)
        setCourseCost(CourseCost)}
    
    },[Courseid])





 const ReserveHandler = async () => {
        const result = await PostReserveCall(Courseid);
        if(result){
                  setresOrNot(false)

        }
  }


  const deleteReserveHandle = async()=>{
          const result = await DeleteReserveCourseCall(getid);
          if(result)   setresOrNot(true)
  }



  const Check = async()=>{
    const result = await CheckReserve(Courseid)
      if(result){
        
          setgetid(result)
          setresOrNot(false)

      }
      if(result == false){
              setresOrNot(true)
        
      }

  }

  useEffect(()=>{
     
      Check()


  },[Courseid,resOrNot])


  return (
      <div className="flex justify-between items-center my-6">


              {resOrNot ? (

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
                        deleteReserveHandle()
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