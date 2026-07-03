import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import getStudentUserPayListCall from "../../../../core/Interceptor/Services/payments/getStudentUserPayListCall";
import { useEffect, useState } from "react";
import { dateToLocal } from "../../../../assets/TolocalDate/TolocalDate";
export const ListTabPayments = ({search}) => {
    const [allpayment,setallpayments] = useState([])
    const getallpayments = async () => {

           const result = await getStudentUserPayListCall()
        if(result){
            console.log('hey this is resolt', result)
            setallpayments(result)
        }
    }
  
    useEffect(()=>{
        getallpayments()


    },[])

    
  const query = search?.trim().toLowerCase() || "";

  const afteSearch = allpayment.filter((el) =>
    el.course.title?.toLowerCase().includes(query)
  );



  return (
    <div
      dir="rtl"
      className="overflow-y-auto w-full min-h-[400px] rounded-[12px] bg-white dark:bg-gray-900 transition-colors"
    >
      <Table
        hoverable
        className="text-sm text-gray-900 dark:bg-gray-900 text-[12px] xl:text-[14px]"
      >
        <TableHead className="bg-gray-50 dark:bg-gray-900">
          <TableRow className="border-gray-200 dark:border-gray-700 dark:bg-gray-900">
            <TableHeadCell className="text-right text-gray-700 dark:text-gray-300 dark:bg-gray-900">
              نام دوره
            </TableHeadCell>

            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
               شناسه پرداخت
            </TableHeadCell>

            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden sm:table-cell">
              تاریخ پرداخت
            </TableHeadCell>

            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
              مبلغ
            </TableHeadCell>

            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900">
              وضعیت
            </TableHeadCell>
          </TableRow>
        </TableHead>


        {afteSearch.map((el)=>(

                <TableBody
                key={el.id}
                className="divide-y divide-gray-200 dark:divide-gray-700 ">
                        <TableRow className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-AsatidBartar dark:hover:bg-gray-800 duration-150 ease-in-out">
            <TableCell className="font-medium text-gray-900 dark:text-gray-200 text-right">
                   {el.course.title}
            </TableCell>

            <TableCell className="text-center  text-gray-700 dark:text-gray-300 hidden md:table-cell">
            {el.PaymentInvoiceNumber}
            </TableCell>

            <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden sm:table-cell">
        {dateToLocal(el.PeymentDate)}
            </TableCell>

            <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden md:table-cell">
                <div className="flex gap-1 justify-center items-center">
                   
                        <div>ریال</div>
                          <div>{el.paid}</div>
                </div>
            </TableCell>


               <TableCell className="text-center">
              <span className="inline-block rounded-[8px] bg-green-100 text-green-700 px-3 py-1 text-[12px] dark:bg-green-900 dark:text-green-300">
                پرداخت شده
              </span>
            </TableCell>
    
          </TableRow>


      
        </TableBody>



        ))}
    
      </Table>
    </div>
  );
}


            // <TableCell className="text-center">
            //   <span className="inline-block rounded-[8px] bg-yellow-100 text-yellow-700 px-3 py-1 text-[12px] dark:bg-yellow-900 dark:text-yellow-300">
            //     در انتظار تایید
            //   </span>
            // </TableCell>


            //      <TableCell className="text-center">
            //   <span className="inline-block rounded-[8px] bg-red-100 text-red-700 px-3 py-1 text-[12px] dark:bg-red-900 dark:text-red-300">
            //     ناموفق
            //   </span>
            // </TableCell>


       