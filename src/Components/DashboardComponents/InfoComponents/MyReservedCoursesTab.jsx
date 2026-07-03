import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Search } from "lucide-react";
import { ListTab } from "./FavoriteTabsComponents.jsx/ListTab";
import { ListTabReserve } from "../reservedCourse/ListTabReserve";
import { ListTabReserveAccepted } from "../reservedCourse/ListTabReserveAccepted";

const MyReservedCoursesTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  const [search, setsearch] = useState("");
  const [typeOfFavorite,setTypeofFavorite] = useState(false)

  const acceptedCourse = {
  "courseId": "",
  "courseGroupId": "<long>",
  "studentId": "<long>"
}

  return (
    <div className="flex flex-col">

      <div className="font-bold text-[24px] my-3 dark:text-gray-100">
      دوره هایه رزو شده
      </div>
            <div className="flex gap-2 mr-1 items-center dark:text-gray-100">
            <Search size={24} />
            <div>جست و جو</div>
          </div>

      <div className="flex gap-4 flex-wrap">

        <div>
      
          <form className="flex 
           items-center w-[260px]
            bg-[#F1F1F1]
             rounded-[16px] 
             px-2
              py-1 
              mr-1 
              my-2 focus-within:ring-2
               focus-within:ring-custom-blue-1 
               transition-all
              focus-within:dark:ring-white
               dark:bg-Text
               ">

            <input
              type="text"
              value={search}
              onChange={(e) => setsearch(e.target.value)}
              placeholder="دوره مورد نظر را جست و جو کنید"
              className="flex-1 bg-transparent outline-none placeholder:text-gray-500 dark:text-gray-100 dark:placeholder:text-gray-100 dark: p-4 text-[12px]"
            />

            <div
      
              className="bg-custom-blue-1  dark:bg-[#1e2939] p-3 rounded-[12px]   text-white flex items-center justify-center"
            >
              <Search size={24} />
            </div>

          </form>
        </div>


             <div className="bg-[#F1F1F1] dark:bg-[#101828] p-2 rounded-[16px] my-2 flex gap-2 w-fit">
  
  <div
    onClick={() =>
      
      setTypeofFavorite(false)
    
    }
    className={`text-[14px] px-4 pt-2  py-2 rounded-[12px] cursor-pointer  dark:text-gray-100 ${
      !typeOfFavorite ? "bg-white shadow dark:bg-Text" : ""
    }`}
  >
    تمام دوره ها
  </div>

  <div
    onClick={() => 
      setTypeofFavorite(true)
    }
    className={` text-[14px] px-4  pt-2 py-2 rounded-[12px] cursor-pointer dark:text-gray-100 ${
      typeOfFavorite ? "bg-white shadow dark:bg-Text dark:text-gray-100" : ""
    }`}
  >
    قابل پرداخت ها
  </div>

</div>






      </div>
      
      <div
        className="
        my-2
        rounded-[16px]
        w-[98%]
        mx-auto
  
        overflow-y-auto
        
        no-scrollbar
        max-h-[500px]
        "
      >


          {typeOfFavorite ? (<ListTabReserveAccepted search={search}/>) : (<ListTabReserve search={search}/>) }  

      </div>

  
    </div>
  );
};

export default MyReservedCoursesTab;
