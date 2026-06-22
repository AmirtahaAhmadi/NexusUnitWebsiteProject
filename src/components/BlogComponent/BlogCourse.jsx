import React, { useEffect, useRef, useState } from "react";
import photo from "../../assets/photo.png";
import view from "../../assets/eye.png";
import calende from "../../assets/calendar-2.png";
import { getNewsWidthPagination } from "../../core/Interceptor/Services/BlogsPageServices/get";
import { Link } from "react-router-dom";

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
      : "bg-white dark:bg-custom-gray-6 text-[#526a80] dark:text-gray-300";

  const dateToLocal = (a) => new Date(a).toLocaleDateString("fa-IR");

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
        <input
          type="text"
          value={searchQValue}
          placeholder="دنبال چی میگردی"
          className="text-custom-gray-2 w-full lg:w-180 h-14 rounded-2xl dark:bg-custom-gray-6 shadow-[0px_0px_20px_0px_#0000000D] px-5"
          onChange={(e) => setSearchQValue(e.target.value)}
        />

        <div className="w-full lg:w-auto flex flex-wrap justify-center gap-2 bg-white dark:bg-custom-gray-6 shadow-[0px_0px_20px_0px_#0000000D] rounded-2xl p-3">
          {filters.map((f) => (
            <button
              key={f.status}
              className={`px-4 py-2 font-bold text-sm rounded-xl transition-colors ${getBtnClass(f.status)}`}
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

      <div className="flex w-full justify-center px-4" ref={topRef}>
        {isLoading ? (
          <p className="text-green-500">درحال فراخوانی دیتا</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
            {News.map((item) => (
              <Link
                key={item.id}
                to={"/blogDetail/" + item.id}
                className="flex flex-col gap-3"
              >
                <img
                  src={photo}
                  alt=""
                  className="w-full h-56 object-cover rounded-2xl"
                />
                <h2 className="text-custom-gray-1 dark:text-white-400 text-lg font-bold line-clamp-2">
                  {item.title}
                </h2>
                <p className="text-custom-gray-2 text-sm line-clamp-2 dark:text-white-300">
                  {item.describe}
                </p>
                <div className="flex items-center gap-3 text-custom-blue-2 text-sm">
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

      <div className="flex flex-wrap justify-center gap-3 mt-10 mb-10 px-4">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => {
              setCurrentPage(index + 1);
              topRef.current?.scrollIntoView({ behavior: "smooth" });
            }}
            className={`w-10 h-10 rounded-full text-sm font-medium transition-colors ${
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
