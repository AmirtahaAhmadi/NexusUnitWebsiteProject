import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
import CommentsBlog from "./CommentsTabComponent/CommentsBlog";
import CommentsCourse from "./CommentsTabComponent/CommentsCourse";

const CommentsTab = () => {
  const userInfo = useOutletContext();
  const [infoTabSectionStatus, setInfoTabSectionStatus] =
    useState("generalInfoSection");
  const handleinfoSectionsStatus = (infoSectionName) => {
    setInfoTabSectionStatus(infoSectionName);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <>
      <div className="w-full h-full py-4 pb-20 flex flex-col items-center gap-5">
        <div className="w-full flex max-[420px]:justify-between items-center gap-4 max-[420px]:gap-0">
          <div
            onClick={() => {
              handleinfoSectionsStatus("CommentBlog");
            }}
            className={`w-27 max-[380px]:w-20 h-11 flex justify-center items-center text-[14px] max-[380px]:text-[11px] font-medium ${infoTabSectionStatus === "CommentBlog" ? "text-white-100 bg-custom-blue-1" : "text-custom-gray-5 border border-custom-gray-5 hover:bg-white-200"} transition-all duration-100 cursor-pointer rounded-2xl`}
          >
 اخبار ها           </div>
        
          <div
            onClick={() => {
              handleinfoSectionsStatus("CommentCourse");
            }}
            className={`w-27 max-[380px]:w-20 h-11 flex justify-center items-center text-[14px] max-[380px]:text-[11px] font-medium ${infoTabSectionStatus === "CommentCourse" ? "text-white-100 bg-custom-blue-1" : "text-custom-gray-5 border border-custom-gray-5 hover:bg-white-200"} transition-all duration-100 cursor-pointer rounded-2xl`}
          >
  دوره ها          </div>
        </div>
        {infoTabSectionStatus === "CommentBlog" ? (
          <CommentsBlog userInfo={userInfo} />
        ) : (
          <CommentsCourse userInfo={userInfo} />
        )}
      </div>
    </>
  );
};

export default CommentsTab;
