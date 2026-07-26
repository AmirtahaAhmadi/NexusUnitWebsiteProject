import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import getStudentUserPayListCall from "../../../core/Interceptor/Services/payments/getStudentUserPayListCall";
import { useEffect, useState, useRef } from "react";
import { dateToLocal } from "../../../assets/TolocalDate/TolocalDate";
import Morortaklif from "./morortaklif";

export const ListTabMyCourses = ({ search }) => {
  const [allpayment, setallpayments] = useState([]);
  const [showTaklif, setShowTaklif] = useState(false);
  const modalRef = useRef(null);

  const [GetGoupS, setGetGoupS] = useState({
    courseId: "",
    teacherId: "",
  });

  const getallpayments = async () => {
    try {
      const result = await getStudentUserPayListCall();
      if (result) {
        console.log("hey this is result ssss", result);
        setallpayments(result);
      }
    } catch (error) {
      console.log("getStudentUserPayListCall error:", error);
    }
  };

  useEffect(() => {
    getallpayments();
  }, []);

  useEffect(() => {
    console.log("essential data", GetGoupS);
  }, [GetGoupS]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowTaklif(false);
      }
    };

    if (showTaklif) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showTaklif]);

  const query = search?.trim().toLowerCase() || "";

  const afteSearch = allpayment.filter((el) =>
    el.course?.title?.toLowerCase().includes(query)
  );

  return (
    <div
      dir="rtl"
      className="overflow-y-auto w-full min-h-[400px] rounded-[12px] bg-white dark:bg-gray-900 transition-colors"
    >
      {showTaklif && (
        <div ref={modalRef}>
          <Morortaklif
            courseId={GetGoupS.courseId}
            teacherId={GetGoupS.teacherId}
          />
        </div>
      )}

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
              قیمت
            </TableHeadCell>
            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden sm:table-cell">
              تاریخ شروع
            </TableHeadCell>
            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
              تاریخ پایان
            </TableHeadCell>
            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900">
              وضعیت
            </TableHeadCell>
          </TableRow>
        </TableHead>

        {afteSearch.map((el) => (
          <TableBody
            key={el.course?.courseId}
            className="divide-y divide-gray-200 dark:divide-gray-700"
          >
            <TableRow className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-AsatidBartar dark:hover:bg-gray-800 duration-150 ease-in-out">
              <TableCell className="font-medium text-gray-900 dark:text-gray-200 text-right">
                {el.course?.title}
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden md:table-cell">
                <div className="flex gap-1 justify-center items-center">
                  <div>ریال</div>
                  <div>{el.paid}</div>
                </div>
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                {dateToLocal(el.course?.startTime)}
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden md:table-cell">
                {dateToLocal(el.course?.endTime)}
              </TableCell>

              <TableCell className="text-center">
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setGetGoupS({
                      courseId: el.course?.courseId || "",
                      teacherId: el.course?.teacherId || "",
                    });
                    setShowTaklif(true);
                  }}
                  className="cursor-pointer inline-block rounded-[8px] bg-green-100 text-green-700 px-3 py-1 text-[12px] dark:bg-green-900 dark:text-green-300"
                >
                  مرور تکلیف
                </span>
              </TableCell>
            </TableRow>
          </TableBody>
        ))}
      </Table>
    </div>
  );
};
