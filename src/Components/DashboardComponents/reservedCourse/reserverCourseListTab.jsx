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

export function ListTab({ search }) {
  const [favorites, setfavorites] = useState([]);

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
    el.courseTitle?.toLowerCase().includes(query)
  );

  return (
    <div dir="rtl" className="overflow-y-auto w-full min-h-[400px]">
      <Table hoverable className="text-sm border border-red">
        <TableHead className="bg-gray-50">
          <TableRow>
            <TableHeadCell className="text-right">نام دوره</TableHeadCell>
            <TableHeadCell className="text-right">مدرس</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ شروع</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ پایان</TableHeadCell>
            <TableHeadCell className="text-center">عملیات</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y">
          {filteredFavorites.map((el) => (
            <TableRow key={el.favoriteId} className="bg-white border-b">
              <TableCell className="font-medium text-gray-900 text-right">
                {el.courseTitle}
              </TableCell>
              <TableCell className="text-right">{el.teacheName}</TableCell>
              <TableCell className="text-center">
                {dateToLocal(el.course?.startTime)}
              </TableCell>
              <TableCell className="text-center">
                {dateToLocal(el.course?.endTime)}
              </TableCell>
              <TableCell className="text-center">
                <button
                  onClick={() => handledelete(el.favoriteId)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <X size={18} />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
