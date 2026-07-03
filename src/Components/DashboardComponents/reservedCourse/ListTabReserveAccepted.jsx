import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { X } from "lucide-react";
import { useState, useEffect } from "react";

import { DeleteReserveCourseCall } from "../../../core/Interceptor/Services/Reserve/DeleteReserveCourseCall";
import { GetMyCoursesReserve } from "../../../core/Interceptor/Services/Reserve/GetMyCoursesReserve";
import { GetReserveCourseCall } from "../../../core/Interceptor/Services/Reserve/GetReserveCourseCall";
import { dateToLocal } from "../../../assets/TolocalDate/TolocalDate";
import getCoursePaymentCall from "../../../core/Interceptor/Services/payments/getCoursePaymentCall";
import getStudentUserPayListCall from "../../../core/Interceptor/Services/payments/getStudentUserPayListCall";
import { getStudentUserPayList } from "../../../core/Interceptor/Services/payments/getStudentUserPayList";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import step1Call from "../../../core/Interceptor/Services/patch/step1Call";
import { CheckCircle2Icon } from "lucide-react";
import { Navigate } from "react-router-dom";
export function ListTabReserveAccepted({ search }) {
  const [favorites, setfavorites] = useState([]);
  const nav = useNavigate();

  // const paylist = async (CourseId) => {
  //   const reslut = getStudentUserPayListCall("c11");
  //   console.log("reslut33", reslut);
  // };

  // const CoursePayment = async () => {
  //   const result = getCoursePaymentCall(
  //     "1cc45274-0125-4417-88b2-5a2c5fa49ca1"
  //   );
  // };

  // useEffect(() => {
  
 
  // }, []);

  useEffect(() => {
    const run = async () => {
      const result = await GetReserveCourseCall();
      setfavorites(result);
    };

    run();
  }, []);

  const handledelete = async (favoriteId) => {
    const res = await DeleteReserveCourseCall(favoriteId);

    if (res) {
      setfavorites((prev) => prev.filter((item) => item.id !== favoriteId));
    }
  };

  const query = search?.trim().toLowerCase() || "";

  const filteredFavorites = favorites.filter((el) =>
    el.courseName?.toLowerCase()?.includes(query)
  );
  const handleSendReserveToCourse = async(id)=>{
    const result =  await step1Call(id)
    if(result.success){
      window.location.replace(
      result.link
      );

    }


  }

// useEffect(()=>{
//   handleSendReserveToCourse()


// },[])

  return (
    <>
      <div
        dir="rtl"
        className="overflow-y-auto w-full min-h-[400px] rounded-[12px] bg-white dark:bg-gray-900 transition-colors"
      >
        <Table hoverable className="text-sm text-gray-900 dark:bg-gray-900 text-[12px] xl:text-[14px]">
          <TableHead className="bg-gray-50 dark:bg-gray-900">
            <TableRow className="border-gray-200 dark:border-gray-700 dark:bg-gray-900">
              <TableHeadCell className="text-right text-gray-700 dark:text-gray-300 dark:bg-gray-900">
                نام دوره
              </TableHeadCell>

              <TableHeadCell className="text-right text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
                مدرس
              </TableHeadCell>

              <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden sm:table-cell">
                تاریخ شروع
              </TableHeadCell>

              <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
                تاریخ پایان
              </TableHeadCell>

              <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900">
                عملیات
              </TableHeadCell>
            </TableRow>
          </TableHead>

          <TableBody className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredFavorites.map((el) =>
              el.accept ? (
                <TableRow
                  onClick={(e) => {
                    e.stopPropagation();
                    nav(`/courseDetails/${el.courseId}`);
                  }}
                  key={el.courseId}
                  className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-AsatidBartar dark:hover:bg-gray-800 duration-150 ease-in-out"
                >
                  <TableCell className="font-medium text-gray-900 dark:text-gray-200 text-right">
                    {el.courseName}
                  </TableCell>

                  <TableCell className="text-right text-gray-700 dark:text-gray-300 hidden md:table-cell">
                    {el.teacher}
                  </TableCell>

                  <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                    {dateToLocal(el.startDate)}
                  </TableCell>

                  <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden md:table-cell">
                    {dateToLocal(el.endDate)}
                  </TableCell>

                  <TableCell className="text-center flex gap-2 justify-center">
                    <button
                      onClick={(e) => 
                       { e.stopPropagation()
                        handledelete(el.id)}}
                      className="p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500 transition-colors"
                    >
                      <X size={18} />
                    </button>

                    {el.accept ? (
                      <button 
                      onClick={(e)=>{
                          e.stopPropagation();
                          handleSendReserveToCourse(el.id)



                      }}
                      
                      className="text-green-500 dark:text-green-400 p-2  ">
                        <Check />
                      </button>
                    ) : (
                      <div className="text-red-300 p-2 ">
                        <Check />
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ) : filteredFavorites.length === 0 && (
                <TableRow key="empty">
                  <TableCell className="text-center text-black dark:text-gray-200">
                    خالیست
                  </TableCell>
                </TableRow>
              )
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex max-w-[300px] gap-2 my-2">
        <div className="flex gap-1 bg-[#f1f1f1] p-3 dark:bg-[#455a64] dark:text-gray-100 rounded-[8px] text-[14px] w-fit">
          <div>قیمت کل:</div>
          <div className="text-[#2196f3] dark:bg-[#455a64] dark:text-gray-100">
            15000
          </div>
          <div>تومان</div>
        </div>

        <div>
          <div className="p-3 text-center bg-[#2196f3] text-[14px] text-white rounded-[8px] cursor-pointer hover:bg-green-500 duration-150 ease-in-out dark:bg-[#455a64]">
            نهایی کردن
          </div>
        </div>
      </div>
    </>
  );
}
