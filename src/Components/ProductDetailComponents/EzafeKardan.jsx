import React, { useEffect, useState } from 'react'
import { PostReserveCall } from '../../core/Interceptor/Services/Reserve/postReserveCall'
import { GetReserveCourseCall } from '../../core/Interceptor/Services/Reserve/GetReserveCourseCall'
import { CheckReserve } from '../../core/Interceptor/Services/Reserve/CheckReserve'
import { DeleteReserveCourseCall } from '../../core/Interceptor/Services/Reserve/DeleteReserveCourseCall'
import isAuthenticated from '../../StatusChecking/AuthenticationStatus'
import { useNavigate } from 'react-router-dom'

const EzafeKardan = (
    {CourseCost,
        CourseId,
        Loaded
    }
) => {

    const nav = useNavigate();
     const [Courseid,setCourseid] = useState()
    const [courseCost,setCourseCost] = useState()
    const [resOrNot,setresOrNot] = useState(true)
    const [getid,setgetid] = useState()
  const [refresh,setrefresh] =  useState(false)

    useEffect(()=>{
      if(CourseId){ 
        setCourseid(CourseId)
        setCourseCost(CourseCost)}
    
    },[CourseId])





 const ReserveHandler = async () => {
    setrefresh(true)
        const result = await PostReserveCall(Courseid);
        if(result == false && isAuthenticated()){
            nav('/auth')
        }


        if(result){
                  setresOrNot(false)
            setrefresh(false)
                window.dispatchEvent(new Event("basketUpdate"));
        }
  }


  const deleteReserveHandle = async()=>{
          setrefresh(true)
      
          const result = await DeleteReserveCourseCall(getid);
          if(result)  {

              console.log('result',result)
               setresOrNot(true)
                setrefresh(false)
                window.dispatchEvent(new Event("basketUpdate"));
          } 
  }



  const Check = async()=>{
       setrefresh(true)
       if(!isAuthenticated()) return setrefresh(false)
      
      
     
    const result = await CheckReserve(Courseid)
      
      if(result){
          setgetid(result)
          setresOrNot(false)
           setrefresh(false)
    

      }
      if(result == false){
              setresOrNot(true)
                setrefresh(false)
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
                      if(refresh) return
                            ReserveHandler()
                    }


                } 
              
              
              className="p-4 bg-BlueForSomeicons cursor-pointer text-white rounded-[80px] font-semibold">
                اضافه کردنdasd
              </div>

              
              ) : (<div
                onClick={
                       ()=>{
                             if(refresh) return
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