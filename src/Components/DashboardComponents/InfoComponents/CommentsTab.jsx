import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import CommentsBlog from "./CommentsTabComponent/CommentsBlog";
import CommentsCourse from "./CommentsTabComponent/CommentsCourse";

const CommentsTab = () => {
  const { userInfo } = useOutletContext();

  const [infoTabSectionStatus, setInfoTabSectionStatus] =
    useState("CommentBlog");

  const handleinfoSectionsStatus = (sectionName) => {
    setInfoTabSectionStatus(sectionName);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div
      className="w-full h-full py-4 pb-20 flex flex-col items-center gap-5 dark:text-gray-100"
      dir="rtl"
    >
      <div className="w-full flex justify-start items-center gap-3">
        <div
          className="
          flex flex-wrap
          bg-[#F6F6F6]
          dark:bg-[#101828]
          rounded-[16px]
          px-4
          gap-2.5
          py-2
          "
        >
          <div
            onClick={() => handleinfoSectionsStatus("CommentBlog")}
            className={`
            px-6
            h-11
            flex
            items-center
            justify-center
            text-[14px]
            font-medium
            cursor-pointer
            rounded-2xl
            transition-all
            duration-150

            ${
              infoTabSectionStatus === "CommentBlog"
                ? "bg-white dark:bg-[#1e2939] text-black dark:text-white shadow"
                : "text-custom-gray-5 dark:text-gray-300 hover:bg-white dark:hover:bg-[#1e2939]"
            }
            `}
          >
            اخبار ها
          </div>

          <div
            onClick={() => handleinfoSectionsStatus("CommentCourse")}
            className={`
            px-6
            h-11
            flex
            items-center
            justify-center
            text-[14px]
            font-medium
            cursor-pointer
            rounded-2xl
            transition-all
            duration-150

            ${
              infoTabSectionStatus === "CommentCourse"
                ? "bg-white dark:bg-[#1e2939] text-black dark:text-white shadow"
                : "text-custom-gray-5 dark:text-gray-300 hover:bg-white dark:hover:bg-[#1e2939]"
            }
            `}
          >
            دوره ها
          </div>
        </div>
      </div>

      <div className="w-full">
        {infoTabSectionStatus === "CommentBlog" ? (
          <CommentsBlog userInfo={userInfo} />
        ) : (
          <CommentsCourse userInfo={userInfo} />
        )}
      </div>
    </div>
  );
};

export default CommentsTab;
