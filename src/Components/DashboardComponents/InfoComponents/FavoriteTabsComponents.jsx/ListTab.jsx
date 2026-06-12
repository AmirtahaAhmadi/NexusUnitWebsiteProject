import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { X } from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";

import { getmyfavoritecourseCall } from "../../../../core/Interceptor/Services/getMyfavoriteCourse/getmyfavoritecourseCall";
import { dateToLocal } from "../../../../assets/TolocalDate/TolocalDate";

export function ListTab() {
  const [favorites, setfavorites] = useState([]);
  useEffect(() => {
    const run = async () => {
      const result = await getmyfavoritecourseCall();
      setfavorites(result.data.favoriteCourseDto);
      console.log("result", result.data.favoriteCourseDto);
    };

    run();
  }, []);

  return (
    <div dir="rtl" className="overflow-y-auto w-full min-h-[400px]">
      <Table hoverable className=" text-sm border border-red">
        <TableHead className="bg-gray-50">
          <TableRow>
            <TableHeadCell className="text-right">نام دوره</TableHeadCell>
            <TableHeadCell className="text-right">مدرس</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ شروع</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ پایان</TableHeadCell>
            <TableHeadCell className="text-center">عملیات</TableHeadCell>
          </TableRow>
        </TableHead>

        {favorites.map((el) => (
          <TableBody className="divide-y">
            <TableRow key={el.favoriteId} className="bg-white border-b">
              <TableCell className="font-medium text-gray-900 text-right">
                {el.courseTitle}
              </TableCell>
              <TableCell className="text-right">{el.teacheName}</TableCell>
              <TableCell className="text-center">
                {dateToLocal(el.course.startTime)}
              </TableCell>
              <TableCell className="text-center">
                {dateToLocal(el.course.endTime)}
              </TableCell>
              <TableCell className="text-center">
                <button className="text-red-500 hover:text-red-700 transition-colors">
                  <X size={18} />
                </button>
              </TableCell>
            </TableRow>
          </TableBody>
        ))}
      </Table>
    </div>
  );
}
