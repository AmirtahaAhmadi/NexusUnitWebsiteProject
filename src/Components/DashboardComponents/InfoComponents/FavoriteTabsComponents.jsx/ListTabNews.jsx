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
    const nav = useNavigate()
  const run = async () => {
    const result = await GetMyfavoriteNewsCall();
    console.log("result ASD", result);

    // choose the correct one after checking console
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
    <div dir="rtl" className="overflow-y-auto w-full min-h-[400px]">
      <Table hoverable className="text-sm ">
        <TableHead className="bg-gray-50">
          <TableRow>
            <TableHeadCell className="text-right">نام خبر</TableHeadCell>
            <TableHeadCell className="text-right">نویسنده</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ ثبت</TableHeadCell>
            <TableHeadCell className="text-center">تاریخ بروزرسانی</TableHeadCell>
            <TableHeadCell className="text-center">عملیات</TableHeadCell>
          </TableRow>
        </TableHead>

        <TableBody className="divide-y">
          {filteredFavorites.map((el) => (
            <TableRow
                 onClick={(e)=>{
                e.stopPropagation()
                      nav("/BlogDetail/" + el.newsId)
              }
          
              }
            
            
            key={el.favoriteId} className="bg-white  border-b border-AsatidBartar hover:bg-AsatidBartar duration-300 ease-in-out">
              <TableCell className="font-medium text-gray-900 text-right">
                {el.title}
              </TableCell>
              <TableCell className="text-right">{el.auther}</TableCell>
              <TableCell className="text-center">
                {dateToLocal(el.insertDate)}
              </TableCell>
              <TableCell className="text-center">
                {dateToLocal(el.updateDate)}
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
