import React, { useEffect, useRef, useState } from "react";
import photo from "../../assets/photo.png";
import view from "../../assets/eye.png";
import calende from "../../assets/calendar-2.png";
import { getNewsWidthPagination } from "../../core/Interceptor/Services/BlogsPageServices/get";
import { Link } from "react-router-dom";
import searchIcon from "../../core/Icons/search-normal.svg";
import nextPageIcon from "../../core/Icons/arrow-right.svg";
import previousPageIcon from "../../core/Icons/arrow-down.svg";
import { ClipLoader } from "react-spinners";
import ReactPaginate from "react-paginate";

const BlogCourse = () => {
  const topRef = useRef();
  const [overViewStatus, setoverViewStatus] = useState("score");
  const [rowsOfPage] = useState(9);
  const [News, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQValue, setSearchQValue] = useState("");
  const [sortCol, setSortCol] = useState("Score");
  const [sortType, setSortType] = useState("DESC");

  const getBtnClass = (status) =>
    overViewStatus === status
      ? "bg-[#2196f3] text-white"
      : "text-[#526a80] dark:text-gray-300";

  const dateToLocal = (a) => new Date(a).toLocaleDateString("fa-IR");
  const handlePagination = (page) => {
    setCurrentPage(page.selected + 1);
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchNews = async (page, rows, col, type, search) => {
    setIsLoading(true);

    try {
      const response = await getNewsWidthPagination({
        RowsOfPage: rows,
        Query: search,
        SortingCol: col,
        SortType: type,
        pageNumber: page,
        _t: Date.now(),
      });

      const news = response?.data?.news;

      setNews(Array.isArray(news) ? news : []);

      setTotalPages(
        response?.data?.totalCount
          ? Math.ceil(response.data.totalCount / rows)
          : 1,
      );
    } catch (error) {
      console.error("API ERROR:", error);

      setNews([]);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(currentPage, rowsOfPage, sortCol, sortType, searchQValue);
  }, [currentPage, searchQValue, sortCol, sortType]);

  const filters = [
    { label: "همه", col: "Score", type: "DESC", status: "score" },
    {
      label: "محبوب ترین ها",
      col: "currentLikeCount",
      type: "DESC",
      status: "Favorite",
    },
    {
      label: "پر بازدید ترین",
      col: "currentView",
      type: "DESC",
      status: "comments",
    },
    {
      label: "جدید ترین ها",
      col: "insertDate",
      type: "DESC",
      status: "Trending",
    },
  ];

  return (
    <>
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-4 mb-10 mt-10 px-4">
        <form className="w-full max-w-[790px] h-13 sm:h-14 flex justify-between items-center bg-white-100 dark:bg-custom-gray-6 text-custom-gray-1 dark:text-white-400 rounded-2xl z-50">
          <input
            type="text"
            name="mainSearch"
            id="mainSearch"
            ref={topRef}
            placeholder="دنبال چی می گردی..."
            value={searchQValue}
            onChange={(e) => setSearchQValue(e.target.value)}
            className="w-full h-full pb-0.75 pr-3 lg:text-[16px] sm:text-[14px] max-sm:text-[13px] outline-0 rounded-r-2xl min-w-0"
          />
          <label
            htmlFor="mainSearch"
            className="w-11 shrink-0 h-full pl-1 flex justify-center items-center rounded-l-2xl"
          >
            <img
              src={searchIcon}
              alt="searchIcon"
              className="w-6 max-sm:w-5 h-6 max-sm:h-5"
            />
          </label>
        </form>

        <div className="w-full max-w-[480px] h-auto sm:h-13 p-2 flex flex-wrap justify-around items-center gap-1 bg-white dark:bg-custom-gray-6 shadow-[0px_0px_20px_0px_#0000000D] rounded-2xl">
          {filters.map((f) => (
            <button
              key={f.status}
              className={`h-9 sm:h-full px-3 sm:px-4 pb-0.5 font-medium text-[13px] sm:text-[14px] lg:text-[16px] rounded-xl transition-colors cursor-pointer whitespace-nowrap ${getBtnClass(f.status)}`}
              onClick={() => {
                setoverViewStatus(f.status);
                setSortCol(f.col);
                setSortType(f.type);
                setCurrentPage(1);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex w-full justify-center px-4">
        {isLoading ? (
          <div className="w-full flex justify-center items-center py-10">
            <ClipLoader
              className="border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!"
              size={50}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-7xl">
            {News.map((item) => (
              <Link
                key={item.id}
                to={"/blogDetail/" + item.id}
                className="w-full h-auto min-h-[380px] p-3 flex flex-col gap-3 bg-white-100 dark:bg-custom-gray-6 text-custom-gray-1 dark:text-white-400 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] transition-all duration-150 rounded-3xl hover:-translate-y-2"
              >
                <img
                  src={item.currentImageAddress || photo}
                  alt="newsImg"
                  className="w-full h-48 sm:h-56 object-cover rounded-2xl"
                />
                <h2 className="text-custom-gray-1 dark:text-white-400 text-base sm:text-lg font-bold line-clamp-2">
                  {item.title}
                </h2>
                <div
                  className="
    text-custom-gray-2
    dark:text-white-300
    text-sm
    line-clamp-2

    [&_p]:m-0
    [&_strong]:font-bold
    [&_em]:italic

    [&_ul]:list-disc
    [&_ul]:pr-5
    [&_ul]:my-1

    [&_ol]:list-decimal
    [&_ol]:pr-5
    [&_ol]:my-1

    [&_li]:mb-1
  "
                  dangerouslySetInnerHTML={{
                    __html: item.describe || "",
                  }}
                />
                <div className="flex flex-wrap items-center gap-3 text-custom-blue-2 text-sm">
                  <div className="flex items-center gap-1">
                    <img src={view} alt="" className="w-4 h-4" />
                    <span>{item.currentView} بازدید</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <img src={calende} alt="" className="w-4 h-4" />
                    <span>{dateToLocal(item.insertDate)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <ReactPaginate
        pageCount={totalPages}
        forcePage={currentPage !== 0 ? currentPage - 1 : 0}
        onPageChange={handlePagination}
        previousLabel={
          <img
            src={previousPageIcon}
            alt="previousPageIcon"
            className="w-4 h-4 rotate-90"
          />
        }
        nextLabel={
          <img src={nextPageIcon} alt="nextPageIcon" className="w-4 h-4" />
        }
        breakLabel={"..."}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        containerClassName={
          "flex flex-row-reverse justify-center items-center gap-2 mt-10"
        }
        pageClassName={"flex justify-center items-center"}
        pageLinkClassName={
          "w-8 h-8 pt-px flex items-center justify-center font-medium text-custom-gray-1 bg-white-200 hover:bg-white-500 cursor-pointer rounded-full"
        }
        activeClassName={""}
        activeLinkClassName={"text-white-100! bg-custom-blue-1!"}
        previousClassName={"flex justify-center items-center"}
        previousLinkClassName={
          "w-8 h-8 flex justify-center items-center bg-white-400 cursor-pointer transition-all duration-100 rounded-full hover:bg-white-500"
        }
        nextClassName={"flex justify-center items-center"}
        nextLinkClassName={
          "w-8 h-8 flex justify-center items-center bg-custom-blue-1 cursor-pointer transition-all duration-100 rounded-full hover:bg-custom-blue-2"
        }
        breakClassName={"flex justify-center items-center"}
        breakLinkClassName={
          "w-8 h-8 flex justify-center items-center text-custom-gray-1 cursor-pointer"
        }
        disabledClassName={"opacity-40"}
      />
      {/* <div className="flex flex-wrap justify-center gap-3 mt-10 mb-10 px-4">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => {
              setCurrentPage(index + 1);
              topRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full text-sm font-medium transition-colors cursor-pointer ${
              currentPage === index + 1
                ? "bg-blue-500 text-white"
                : "bg-gray-200 dark:bg-custom-gray-6 dark:text-gray-300 text-black"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div> */}
    </>
  );
};

export default BlogCourse;
