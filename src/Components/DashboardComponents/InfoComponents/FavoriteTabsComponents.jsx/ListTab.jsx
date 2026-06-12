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
import { useNavigate } from "react-router-dom";

import { getmyfavoritecourseCall } from "../../../../core/Interceptor/Services/getMyfavoriteCourse/getmyfavoritecourseCall";
import { dateToLocal } from "../../../../assets/TolocalDate/TolocalDate";
import { DeleteCourseFavoritecall } from "../../../../Functions/DeleteCourseFavoritecall";

export function ListTab() {
  const [favorites, setfavorites] = useState([]);
  const [loaded, setloaded] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    const run = async () => {
      const result = await getmyfavoritecourseCall();
      setfavorites(result.data.favoriteCourseDto || []);
      setloaded(true);
    };

    run();
  }, []);

  return (
    <div dir="rtl" className="overflow-y-auto w-full text-[12px] sm:text-[16px]">
      <Table hoverable className="text-sm w-full">
        <TableHead className="bg-gray-50">
          <TableRow>

            <TableHeadCell className="text-right">نام دوره</TableHeadCell>
            <TableHeadCell className="text-right hidden sm:flex">مدرس</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ شروع</TableHeadCell>
            <TableHeadCell className="text-center hidden md:flex">تاریخ پایان</TableHeadCell>
            <TableHeadCell className="text-center">عملیات</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y ">
          {!loaded ? (
            <TableRow>
              <TableCell  className="text-center text-[18px] justify-center items-center font-bold">
           درحال افزودن..
              </TableCell>
            </TableRow>
          ) : favorites.length === 0 ? (
            <TableRow>
              <TableCell  className="text-center  font-bold  justify-center items-center  ">
            خالی استت
              </TableCell>
            </TableRow>
          ) : (
            favorites.map((el) => (
              <TableRow
                key={el.favoriteId}
                onClick={() =>{
                  
                  nav(`/courseDetails/${el.course.courseId}`)
                
                
                
                }} 
                className="cursor-pointer bg-white hover:!bg-[#f9fafb] border-b border-[#f9fafb]"
              >
                <TableCell className="font-medium text-gray-900 text-right">
                  {el.courseTitle}
                </TableCell>

                <TableCell className="text-right hidden sm:flex">{el.teacheName}</TableCell>

                <TableCell className="text-center">
                  {dateToLocal(el.course.startTime)}
                </TableCell>

                <TableCell className="text-center hidden md:flex">
                  {dateToLocal(el.course.endTime)}
                </TableCell>

                <TableCell className="text-center">
                  <div className="flex gap-2 justify-center items-center">
                    <button
                      onClick={async (e) => {
                        e.stopPropagation();
                        const result = await DeleteCourseFavoritecall(
                          el.favoriteId
                        );

                        if (result == false) {
                          setfavorites((items) =>
                            items.filter(
                              (item) => item.favoriteId !== el.favoriteId
                            )
                          );
                        }
                      }}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
