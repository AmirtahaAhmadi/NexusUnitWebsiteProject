import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { DeleteReserveCourseCall } from "../../../core/Interceptor/Services/Reserve/DeleteReserveCourseCall";
import { GetMyCoursesReserve } from "../../../core/Interceptor/Services/Reserve/GetMyCoursesReserve";
import { GetReserveCourseCall } from "../../../core/Interceptor/Services/Reserve/GetReserveCourseCall";
import { dateToLocal } from "../../../assets/TolocalDate/TolocalDate";
import getCoursePaymentCall from "../../../core/Interceptor/Services/payments/getCoursePaymentCall";
import getStudentUserPayListCall from "../../../core/Interceptor/Services/payments/getStudentUserPayListCall";
import acceptReserveCourseCall from "../../../core/Interceptor/Services/patch/acceptReserveCourseCall";
import step1Call from "../../../core/Interceptor/Services/patch/step1Call";
import openBrowser from "../../../Functions/openBrowser";

export function ListTabReserve({ search }) {
  const [favorites, setfavorites] = useState([]);
  const [payments, setPayments] = useState([]);
  const nav = useNavigate();

  const CoursePayment = async () => {
    try {
      const result = await getStudentUserPayListCall(); 
      console.log("payments", result);
      setPayments(result || []); 
    } catch (error) {
      console.error("Error fetching course payments:", error);
    }
  };

  useEffect(() => {
    CoursePayment();
  }, []);

  useEffect(() => {
    const run = async () => {
      try {
        const result = await GetReserveCourseCall();
        console.log("reserve", result);
        setfavorites(result || []);
      } catch (error) {
        console.error("Error fetching reserve courses:", error);
      }
    };

    run();
  }, []);

  const handledelete = async (favoriteId) => {
    try {
      const res = await DeleteReserveCourseCall(favoriteId);
      if (res) {
        setfavorites((prev) => prev.filter((item) => item.id !== favoriteId));
      }
    } catch (error) {
      console.error("Error deleting reserve course:", error);
    }
  };

  const query = search?.trim().toLowerCase() || "";

  const filteredFavorites = favorites.filter((el) =>
    el.courseName?.toLowerCase()?.includes(query)
  );

  const handleSendReserveToCourse = async (id) => {
    try {
      const result = await step1Call(id);
      if (result.success) {
        openBrowser(result.link);
      }
    } catch (error) {
      console.error("Error sending reserve to course:", error);
    }
  };

  const isAlreadyPaid = (courseId) => {
    return payments.some((pay) => pay.courseId === courseId);
  };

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
          {filteredFavorites.map((el) => {
            const hasPaid = isAlreadyPaid(el.courseId);

            return (
              <TableRow
                onClick={(e) => {
                  e.stopPropagation();
                  nav(`/courseDetails/${el.courseId}`);
                }}
                key={el.courseId}
                className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-AsatidBartar dark:hover:bg-gray-800 duration-150 ease-in-out cursor-pointer"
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

                <TableCell className="text-center">
                  <div className="flex gap-2 justify-center items-center">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handledelete(el.id);
                      }}
                      className="p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500 transition-colors"
                    >
                      <X size={18} />
                    </button>
                    
                 
                    {hasPaid ? (
                      <span className="text-[12px] font-semibold text-green-600 dark:text-green-400 px-2 py-1 bg-green-50 dark:bg-green-950/30 rounded-md">
                        قبلا پرداخت شده
                      </span>
                    ) : el.accept ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSendReserveToCourse(el.id);
                        }}
                        className="text-green-500 dark:text-green-400 p-2 hover:opacity-80"
                      >
                        <span className="text-[12px] font-semibold text-green-600 dark:text-green-400 px-2 py-1 bg-green-50 dark:bg-green-950/30 rounded-md">
                       ورود به درگاه
                      </span>
                      </button>
                    ) : (
                      <div className="text-red-500 dark:text-red-400 p-2">
                        <Check size={18} />
                      </div>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
          
          {(!filteredFavorites || filteredFavorites.length === 0) && (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-6 text-gray-500 dark:text-gray-400">
                لیست خالی است
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
