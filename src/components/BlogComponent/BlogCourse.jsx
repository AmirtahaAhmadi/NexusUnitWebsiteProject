import React, { useEffect, useRef, useState } from "react";

import photo from "../../assets/photo.png";
import view from "../../assets/eye.png";
import calende from "../../assets/calendar-2.png";
import { getNewsWidthPagination } from "../../core/Interceptor/Services/BlogsPageServices/get";
import { Link, Outlet } from "react-router-dom";

const BlogCourse = () => {
  const topRef = useRef();
  const [overViewStatus, setoverViewStatus] = useState("score");

  const showALL = () => setoverViewStatus("score");
  const showFavorite = () => setoverViewStatus("Favorite");
  const showTopViewed = () => setoverViewStatus("comments");
  const showTrending = () => setoverViewStatus("Trending");

  const getBtnClass = (status) =>
    overViewStatus === status
      ? "bg-[#2196f3] text-white"
      : "bg-white dark:bg-custom-gray-6 text-[#526a80] dark:text-gray-300";

  const dateToLocal = (a) => {
    const d = new Date(a);
    return d.toLocaleDateString("fa-IR");
  };

  const [rowsOfPage, setRowsOfPage] = useState(9);
  const [News, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQValue, setSearchQValue] = useState("");
  const [sortOption, setSortOption] = useState("score");

  const fetchNews = async (page, rowsOfPage, sortOption, searchQValue) => {
    setIsLoading(true);
    try {
      const response = await getNewsWidthPagination({
        RowsOfPage: rowsOfPage,
        Query: searchQValue,
        SortingCol: sortOption,
        SortType: sortOption,
        pageNumber: page,
      });
      setNews(response.data.news);
      setTotalPages(Math.ceil(response.data.totalCount / rowsOfPage));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(currentPage, rowsOfPage, sortOption, searchQValue);
  }, [currentPage, rowsOfPage, searchQValue, sortOption]);

  return (
    <>
      <div className="w-full flex flex-wrap mb-20 justify-center mt-10">
        <div className="w-7xl h-14 flex gap-8 max-2xl:gap-0">
          <div className="flex w-180.5 h-14 max-lg:flex max-lg:justify-center lg:w-125 md:w-100 sm:w-75 max-2xl:w-75">
            <input
              type="text"
              name="blogSearch"
              id="blogSearch"
              value={searchQValue}
              placeholder="دنبال چی میگردی"
              className="text-custom-gray-2 w-180.5 h-14 rounded-2xl dark:bg-custom-gray-6 shadow-[0px_0px_20px_0px_#0000000D] pt-3.75 pr-5 pl-5 pb-3.75 lg:w-125 md:w-75 sm:w-75 max-2xl:w-50"
              onChange={(e) => setSearchQValue(e.target.value)}
            />
          </div>
          <Outlet />
          <div className="w-131.5 h-14 flex flex-wrap justify-around bg-white dark:bg-custom-gray-6 gap-2 shadow-[0px_0px_20px_0px_#0000000D] rounded-2xl lg:w-125 md:w-75 md:h-fit sm:h-fit sm:w-75 max-2xl:w-75 max-2xl:h-fit max-lg:hidden">
            <div
              className={`w-26 h-10 font-bold text-[16px] flex justify-center items-center rounded-[14px] ${getBtnClass("score")}`}
              onClick={() => {
                showALL();
                setSortOption("All");
              }}
            >
              <span className="font-bold text-[16px]">همه</span>
            </div>

            <div
              className={`w-30 h-10 font-bold text-[16px] flex justify-center items-center rounded-[14px] ${getBtnClass("Favorite")}`}
              onClick={() => {
                showFavorite();
                setSortOption("Favorite");
              }}
            >
              <span className="font-bold text-[16px]">محبوب ترین ها</span>
            </div>

            <div
              className={`w-32.5 h-10 font-bold text-[16px] flex justify-center items-center rounded-[14px] ${getBtnClass("comments")}`}
              onClick={() => {
                showTopViewed();
                setSortOption("TopViewed");
              }}
            >
              <span className="font-bold text-[16px]">پر بازدید ترین ها</span>
            </div>

            <div
              className={`w-26 h-10 font-bold text-[16px] flex justify-center items-center rounded-[14px] ${getBtnClass("Trending")}`}
              onClick={() => {
                showTrending();
                setSortOption("Trending");
              }}
            >
              <span className="font-bold text-[16px]">جدید ترین ها</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full justify-center" ref={topRef}>
        {isLoading ? (
          <p className="text-green-500 flex justify-center items-center">
            درحال فراخانی دیتا
          </p>
        ) : (
          <div className="flex gap-8 flex-wrap justify-center w-7xl h-355.25 max-xl:h-fit">
            {News.map((News, id) => (
              <Link
                key={News.id}
                className="w-101.25 h-111.75 max-xl:w-72.5 max-xl:h-105"
                to={"/BlogDetail/" + id}
              >
                <div className="w-101.25 h-70">
                  <img
                    src={photo}
                    alt=""
                    className="w-101.25 h-70 max-xl:w-72.5 max-xl:h-fit"
                  />
                </div>
                <div className="flex w-101.25 h-26.25 flex-col">
                  <h2 className="text-custom-gray-1 pt-2 xl:w-130 text-[24px] font-bold md:w-75 md:text-[18px] max-md:text-[18px]">
                    {News.title}
                  </h2>
                  <h2 className="text-custom-gray-2 xl:w-100 md:w-56.25 max-md:w-56.25 pt-2 text-[14px] font-medium ml-0">
                    {News.describe}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-4 mt-8">
                  <img src={view} alt="" />
                  <h2 className="text-custom-blue-2 -mr-3">
                    {News.currentView}بازدید
                  </h2>
                  <div className="flex flex-wrap gap-4 text-custom-blue-2">
                    <h2 className="text-custom-blue-2 flex-wrap flex">
                      <img src={calende} alt="" />
                      {dateToLocal(News.insertDate)}
                    </h2>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap w-full justify-center h-8 gap-4 max-xl:mt-9">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => {
              setCurrentPage(index + 1);
              topRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`w-10 h-10 rounded-full ${
              currentPage === index + 1
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-custom-gray-6 dark:text-gray-300 text-black"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </>
  );
};

export default BlogCourse;
