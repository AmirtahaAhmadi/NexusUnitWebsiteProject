import React, { useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import step2Call from '../core/Interceptor/Services/patch/step2Call'

const PaymentCallBack = () => {
  const { reserveId } = useParams()
  const [searchParams] = useSearchParams()
  const authority = searchParams.get('Authority')

  const sendinfo = async () => {

      const res = await step2Call(reserveId, authority)
        if(res.success){
            window.location.replace(
  "http://localhost:5173/dashboard/courses",
);
        }
  }

useEffect(()=>{

    sendinfo()
},[])

  return (
    <div className='w-fit mx-auto rounded-[16px] h-screen flex items-center '>
      <div
    
        className='rounded-[12px] p-4 bg-green-700 text-white w-fit mx-auto cursor-pointer'
      >
        در حال تکمیل فرایند لطفا صبور باشید...
      </div>
    </div>
  )
}

export default PaymentCallBack
