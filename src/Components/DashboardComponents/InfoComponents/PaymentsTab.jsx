import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Search } from "lucide-react";
import { ListTab } from "./FavoriteTabsComponents.jsx/ListTab";
import { ListTabReserve } from "../reservedCourse/ListTabReserve";
import getCoursePaymentCall from "../../../core/Interceptor/Services/payments/getCoursePaymentCall";
import getStudentUserPayListCall from "../../../core/Interceptor/Services/payments/getStudentUserPayListCall";
import { ListTabPayments } from "./paymentTabs/ListTabPayments";
const PaymentsTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  const [search, setsearch] = useState("");

  return (
    <div className="flex flex-col">

      <div className="flex gap-4 flex-wrap mt-3">

        <div>
          <div className="flex gap-2 mr-1 items-center text-custom-gray-1 dark:text-white-400">
            <Search size={24} />
            <div>جست و جو</div>
          </div>

          <form className="flex items-center w-[260px] bg-[#F1F1F1] dark:bg-Text rounded-[16px] px-2 py-1 mr-1 my-2 focus-within:ring-2 focus-within:ring-custom-blue-1 transition">

            <input
              type="text"
              value={search}
              onChange={(e) => setsearch(e.target.value)}
              placeholder="دوره مورد نظر را جست و جو کنید"
              className="flex-1 bg-transparent outline-none placeholder:text-gray-500 dark:text-gray-100 dark:placeholder:text-gray-100 p-4 text-[12px]"
            />

            <button
              type="button"
              className="bg-custom-blue-1 dark:bg-[#1e2939] p-3 rounded-[12px] text-white flex items-center justify-center"
            >
              <Search size={24} />
            </button>

          </form>
        </div>

      </div>

      <div
        className="
        my-2
        rounded-[16px]
        w-[98%]
        mx-auto
        bg-[#F6F6F6]
        overflow-y-auto
        max-h-[500px]
        "
      >
            <ListTabPayments search={search}/>
      </div>
 
    </div>
  );
};

export default PaymentsTab;
