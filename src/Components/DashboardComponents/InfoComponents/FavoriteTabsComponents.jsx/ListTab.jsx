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

import { getmyfavoritecourseCall } from "../../../../core/Interceptor/Services/getMyfavoriteCourse/getmyfavoritecourseCall";
import { dateToLocal } from "../../../../assets/TolocalDate/TolocalDate";
import { DeleteCourseFavoritecall } from "../../../../Functions/DeleteCourseFavoritecall";
import { useNavigate } from "react-router-dom";

export function ListTab({ search }) {
  const [favorites, setfavorites] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const run = async () => {
      const result = await getmyfavoritecourseCall();
      setfavorites(result.data.favoriteCourseDto);
      console.log("result", result.data.favoriteCourseDto);
    };

    run();
  }, []);

  const handledelete = async (favoriteId) => {
    const res = await DeleteCourseFavoritecall(favoriteId);

    if (!res) {
      setfavorites((prev) =>
        prev.filter((item) => item.favoriteId !== favoriteId)
      );
    }
  };

  const query = search?.trim().toLowerCase() || "";

  const filteredFavorites = favorites.filter((el) =>
    el.courseTitle.toLowerCase().includes(query)
  );

  return (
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
          {filteredFavorites.map((el) => (
            <TableRow
              onClick={(e) => {
                e.stopPropagation();
                nav(`/courseDetails/${el.courseId}`);
              }}
              key={el.favoriteId}
              className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-AsatidBartar dark:hover:bg-gray-800 duration-150 ease-in-out"
            >
              <TableCell className="font-medium text-gray-900 dark:text-gray-200 text-right">
                {el.courseTitle}
              </TableCell>

              <TableCell className="text-right text-gray-700 dark:text-gray-300 hidden md:table-cell">
                {el.teacheName}
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                {dateToLocal(el.course?.startTime)}
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden md:table-cell">
                {dateToLocal(el.course?.endTime)}
              </TableCell>

              <TableCell className="text-center">
                <button
                  onClick={(e) => { e.stopPropagation()
                    handledelete(el.favoriteId)}
                   }
                  className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500 transition-colors"
                >
                  <X size={18} />
                </button>
              </TableCell>
            </TableRow>
          ))}

          {!filteredFavorites || filteredFavorites.length ===0  &&  <p className="p-6"> لیست خالی است</p>}
        </TableBody>
      </Table>
    </div>
  );
}
