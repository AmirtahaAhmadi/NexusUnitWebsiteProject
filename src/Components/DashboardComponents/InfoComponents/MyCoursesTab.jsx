import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Search } from "lucide-react";
import { LucideNotebookText } from "lucide-react";
import { ListTab } from "./FavoriteTabsComponents.jsx/ListTab";
import { GetMyfavoriteNewsCall } from "../../../apiCore/post/Add&deleteFavoriteNews/GetMyFavoriteNewsCall";
import { ListTabNews } from "./FavoriteTabsComponents.jsx/ListTabNews";
import getCoursePaymentCall from "../../../core/Interceptor/Services/payments/getCoursePaymentCall";
import getStudentUserPayListCall from "../../../core/Interceptor/Services/payments/getStudentUserPayListCall";
import { ListTabMyCourses } from "../MycoursesTab/ListTabMyCourses";
const MyCoursesTab = () => {

  const { userInfo, setProfileInfoRender } = useOutletContext();

  const [typeOfFavorite, setTypeofFavorite] = useState(false)

  const [search, setsearch] = useState('')

  const Allpayments = async () => {
    await getStudentUserPayListCall()
  }


  // useEffect(()=>{
  //   payment()


  // },[])


  return (
    <div className="flex flex-col">

      <div className="font-bold text-[24px] my-3 dark:text-gray-100">
        دوره هایه من
      </div>

      <div className="flex gap-4 flex-wrap">

        <div>
          <div className="flex gap-2 mr-1 dark:text-gray-100">
            <Search size={24} />
            <div>جست و جو</div>
          </div>

          <form className="flex items-center w-[260px] bg-[#F1F1F1] dark:bg-Text rounded-[16px] px-2 py-1 mr-1 my-2 focus-within:ring-2 focus-within:ring-custom-blue-1 transition-all focus-within:dark:ring-white">

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setsearch(e.target.value)
              }}
              placeholder="دوره مورد نظر را جست و جو کنید"
              className="flex-1 bg-transparent outline-none placeholder:text-gray-500 dark:text-gray-100 dark:placeholder:text-gray-100 p-4 text-[12px]"
            />

            <div className="bg-custom-blue-1 dark:bg-[#1e2939] p-3 rounded-[12px] text-white flex items-center justify-center transition-all">
              <Search size={24} />
            </div>

          </form>
        </div>



      </div>

      <div
        className="
        my-2
        rounded-[16px]
        w-[98%]
        mx-auto
        bg-[#F6F6F6] dark:bg-[#101828]
        overflow-y-auto
        max-h-[500px]
        "
      >
        <ListTabMyCourses search={search} />
      </div>

    </div>
  );
};

export default MyCoursesTab;
