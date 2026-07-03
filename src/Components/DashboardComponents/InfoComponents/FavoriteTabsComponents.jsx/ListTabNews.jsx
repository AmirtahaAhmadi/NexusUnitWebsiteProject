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

import { dateToLocal } from "../../../../assets/TolocalDate/TolocalDate";
import { GetMyfavoriteNewsCall } from "../../../../apiCore/post/Add&deleteFavoriteNews/GetMyFavoriteNewsCall";
import { DeleteFavoriteNewsCall } from "../../../../apiCore/post/Add&deleteFavoriteNews/DeleteNewsFavoriteCall";
import { useNavigate } from "react-router-dom";

export function ListTabNews({ search }) {
  const [favorites, setfavorites] = useState([]);
  const nav = useNavigate();

  const run = async () => {
    const result = await GetMyfavoriteNewsCall();
    console.log("result ASD", result);

    setfavorites(result);
  };

  useEffect(() => {
    run();
  }, []);

  const handledelete = async (favoriteId) => {
    const res = await DeleteFavoriteNewsCall(favoriteId);

    if (res) {
      setfavorites((prev) =>
        prev.filter((item) => item.favoriteId !== favoriteId)
      );
    }
  };

  const query = search.trim().toLowerCase() || "";

  const filteredFavorites = favorites.filter((el) =>
    el.title.toLowerCase().includes(query)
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
              نام خبر
            </TableHeadCell>

            <TableHeadCell className="text-right text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
              نویسنده
            </TableHeadCell>

            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden sm:table-cell">
              تاریخ ثبت
            </TableHeadCell>

            <TableHeadCell className="text-center text-gray-700 dark:text-gray-300 dark:bg-gray-900 hidden md:table-cell">
              تاریخ بروزرسانی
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
                nav("/BlogDetail/" + el.newsId);
              }}
              key={el.favoriteId}
              className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-AsatidBartar dark:hover:bg-gray-800 duration-150 ease-in-out"
            >
              <TableCell className="font-medium text-gray-900 dark:text-gray-200 text-right">
                {el.title}
              </TableCell>

              <TableCell className="text-right text-gray-700 dark:text-gray-300 hidden md:table-cell">
                {el.auther}
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden sm:table-cell">
                {dateToLocal(el.insertDate)}
              </TableCell>

              <TableCell className="text-center text-gray-700 dark:text-gray-300 hidden md:table-cell">
                {dateToLocal(el.updateDate)}
              </TableCell>

              <TableCell className="text-center">
                <button
                  onClick={(e) =>{   e.stopPropagation()
                    handledelete(el.favoriteId)}
                 }
                  className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-500 transition-colors"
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
