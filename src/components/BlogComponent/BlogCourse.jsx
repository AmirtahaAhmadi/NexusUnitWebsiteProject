import React, { useEffect, useState } from "react";
import photo from "../../assets/photo.png";
import view from "../../assets/eye.png";
import calende from "../../assets/calendar-2.png";
import { getNewsWidthPagination } from "../../core/Interceptor/Services/BlogsPageServices/get";
const BlogCourse = () => {
  const [overViewStatus, setoverViewStatus] = useState("score");
  const showALL = () => {
    setoverViewStatus("score");
  };
  const ALLBtnStyle =
    overViewStatus == "score"
      ? { background: "#2196f3", color: "#ffffff" }
      : { background: "#ffffff", color: "#526a80" };

  const showFavorite = ({ thisProductData }) => {
    setoverViewStatus("Favorite");
  };
  const FavoriteBtnStyle =
    overViewStatus == "Favorite"
      ? { background: "#2196f3", color: "#ffffff" }
      : { background: "#ffffff", color: "#526a80" };

  const showTopViewed = () => {
    setoverViewStatus("comments");
  };
  const TopViewedBtnStyle =
    overViewStatus == "comments"
      ? { background: "#2196f3", color: "#ffffff" }
      : { background: "#ffffff", color: "#526a80" };

  const showTrending = ({ thisProductData }) => {
    setoverViewStatus("Trending");
  };
  const TrendingBtnStyle =
    overViewStatus == "Trending"
      ? { background: "#2196f3", color: "#ffffff" }
      : { background: "#ffffff", color: "#526a80" };

  const dateToLocal = (a) => {
    const d = new Date(a);
    const f = d.toLocaleDateString("fa-IR");
    return f;
  };

  const [rowsOfPage, setRowsOfPage] = useState(9);

  const [News, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQValue, setSearchQValue] = useState("");
  const [sortOption, setSortOption] = useState("score");

  const fetchNews = async (page, rowsOfPage,sortOption, searchQValue) => {
    setIsLoading(true);

    try {
      const response = await getNewsWidthPagination({
        RowsOfPage: rowsOfPage,
        Query: searchQValue,
        SortingCol:sortOption ,
        SortType:sortOption ,
        pageNumber: page,
      });
      console.log("Page:", page);
      console.log(response.data);
      console.log("data:",sortOption);
      

      setNews(response.data.news);

      setTotalPages(Math.ceil(response.data.totalCount / rowsOfPage));
      console.log(response.data.news.map((item) => item.id));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(currentPage, rowsOfPage,sortOption, searchQValue,sortOption);
  }, [currentPage, rowsOfPage, searchQValue,sortOption]);
  return (
    <>
      <div
        className="w-full flex  flex-wrap mb-10    justify-center mt-10"
        dir="rtl"
      >
        <div className="  w-[1280px] h-[56px] flex gap-8">
          <div className="flex w-180.5 h-14">
            <input
              type="text"
              name="blogSearch"
              id="blogSearch"
              value={searchQValue}
              placeholder="دنبال چی میگردی "
              className="text-custom-gray-2 w-180.5 h-14 rounded-2xl  shadow-[0px_0px_20px_0px_#0000000D]  pt-[15px] pr-5 pl-5 pb-[15px] "
              onChange={(e) => {
                setSearchQValue(e.target.value);
              }}
            />
          </div>
          <div
            className="w-[526px] h-[56px] flex flex-wrap justify-around bg-[#FFFFFF] gap-2 shadow-[0px_0px_20px_0px_#0000000D] rounded-2xl
"
          >
            <div
              className="w-[88px] h-[40px]  font-bold text-[16px]  flex justify-center items-center  rounded-[14px]  mt-2

 "
              onClick={showALL}
              style={ALLBtnStyle}
            >
              <span
                onClick={() => setSortOption("All")}
                className="font-bold text-[16px]"
              >
                همه
              </span>
            </div>
            <div
              className="w-[90px] h-[40px]  font-bold text-[16px] flex justify-center items-center  rounded-[14px]  mt-2 "
              onClick={showFavorite}
              style={FavoriteBtnStyle}
            >
              <span
                className="font-bold text-[16px]"
                onClick={() => setSortOption("Favorite")}
              >
                {" "}
                محبوب ترین ها
              </span>
            </div>
            <div
              className="w-[110px] h-[40px]  font-bold text-[16px] flex justify-center items-center  rounded-[14px]  mt-2 "
              onClick={showTopViewed}
              style={TopViewedBtnStyle}
            >
              <span
                onClick={() => setSortOption("TopViewed")}
                className="font-bold text-[16px]"
              >
                پر بازدید ترین ها
              </span>
            </div>
            <div
              className="w-[90px] h-[40px]  font-bold text-[16px]  flex justify-center items-center rounded-[14px]  mt-2 "
              onClick={showTrending}
              style={TrendingBtnStyle}
            >
              {" "}
              <span
                onClick={() => setSortOption("Trending")}
                className="font-bold text-[16px]"
              >
                جدید ترین ها
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full justify-center" dir="rtl">
        {isLoading ? (
          <div className="bg-red-600 w-[1125px] h-[97px] flex justify-center items-center">
            <p className="text-white flex justify-center items-center ">
              {" "}
              درحال فراخانی دیتا
            </p>
          </div>
        ) : (
          <>
            <div className="flex gap-8 flex-wrap  justify-center w-[1280px] h-[1421px]  ">
              {News.map((News) => (
                <div key={News.id} className=" w-[405px] h-[447px]">
                  <div className="w-[405px] h-[280px]">
                    <img src={photo} alt="" className="w-[405px] h-[280px]" />
                  </div>
                  <div className="flex  w-[405px] h-[105px] flex-col ">
                    <h2 className="text-custom-gray-1  ml-30 pt-2 text-[20px] font-bold ">
                      {News.title}
                    </h2>
                    <h2 className="text-custom-gray-2   pt-2 text-[14px] font-medium ml-0 ">
                      {News.describe}
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <img src={view} alt="" />
                    <h2 className="text-custom-blue-2 mr-[-12px]">
                      {News.currentView}بازدید
                    </h2>
                    <div className="flex flex-wrap gap-4 text-custom-blue-2 ">
                      <h2 className=" text-custom-blue-2 flex-wrap flex">
                        <img src={calende} alt="" />
                        {dateToLocal(News.insertDate)}
                      </h2>
                    </div>{" "}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="flex flex-wrap w-full justify-center h-[32px] gap-4 ">
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => setCurrentPage(index + 1)}
            className={`w-10 h-10 rounded-full ${
              currentPage === index + 1
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-black"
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
