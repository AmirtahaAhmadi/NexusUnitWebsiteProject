import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dateToLocal } from "../assets/TolocalDate/TolocalDate";
import Eye from "../icons/Eye";
import Calendar from "../icons/Calendar";
import teacher from "../pictures/photo.png";
import GetNews from "../apiCore/GetNews";
import newsImg from '/Images/NewsImg.png';
import { Link } from "react-router-dom";

const NewsAndjournal = () => {
  const [news, setnews] = useState([]);
  const [PageNumber, setPageNumber] = useState(1);
  const [RowsOfPage, setRowsOfPage] = useState(4);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setisLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setisLoading(true);
    setLoaded(false);
    GetNews(PageNumber, RowsOfPage)
      .then((respond) => {
        if (respond?.data) {
          setnews(respond.data.news);
          setTotalCount(respond.data.totalCount);
          setLoaded(true);
        }
      })
      .catch((err) => {
        console.log(err.message);
      })
      .finally(() => {
        setisLoading(false);

      });
  }, []);
  const navigateToNewsPage = useNavigate();
  const handleNavigationN = () => {
    navigateToNewsPage('/blog')
  }
  // useEffect(() => {
  //   console.log("new:", news);
  //   console.log("totalCount", totalCount);
  // }, [news, totalCount]);
  return (
    <div className="max-w-[1800px] mx-auto overflow-x-hidden mt-10">
      <div className="text-custom-gray-1 dark:text-white-400 font-black text-[40px] mt-4 flex justify-center items-center mx-auto w-fit p-4  relative">
        اخبار و مقالات
        <div class="absolute bottom-3 left-0 w-full h-[4px] bg-gradient-to-r from-BlueForSomeicons/10 via-BlueForSomeicons to-BlueForSomeicons/10"></div>
      </div>

      <div className="xl:flex mx-auto justify-between  gap-0 my-10 border border-BigText">
        {isLoading ? (<div>در حال اتصال به سرور</div>) : loaded ? (<div className="xl:w-fit  mx-auto   flex flex-col ">
          <div className="w-[90%] mx-auto  my-4 gap-4  border  ">
            <div className="w-[100%] mx-auto  rounded-[24px] overflow-hidden  ">
              <img className="w-[100%]" src={teacher} />
            </div>

            <div className="flex   gap-2 items-center   my-2 ">
              <div className="flex items-center gap-1  bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
                <div className="text-[14px] text-BlueForSomeicons flex gap-1">
                  <div className="pt-0.5"> {loaded && <div>{news[0].currentView}</div>}</div>
                  <div className="pt-0.5">بازدید</div>

                </div>
                <Eye />
              </div>

              <div className="flex items-center gap-1 bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
                <div className="text-[14px] text-BlueForSomeicons  ">
                  {loaded && <div className="pt-1">{dateToLocal(news[0].insertDate)}</div>}
                </div>
                <Calendar />
              </div>
              {/* <div className="flex items-center gap-1 bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
                <div className="text-[14px] text-BlueForSomeicons  ">
            {loaded && (<div>{news[0].keyword}</div>)}
                </div>
                <Calendar />
              </div> */}
            </div>

            <div className="     w-[100%]    mx-auto ">
              <div className="text-[20px] font-bold text-BigText dark:text-white-400">
                {loaded && <div>{news[0].title}</div>}
              </div>
              <div className="text-custom-gray-4 dark:text-white-300 text-[14px] my-2">
                {loaded && <div>{news[0].describe}</div>}{" "}
              </div>
            </div>
          </div>
        </div>) : (<div className="text-red text-center mx-auto">failed to load the Data</div>)}


        <div className="w-[100%] xl:w-[50%] xl:flex xl:flex-col xl:items-center shrink-0   mx-auto    ">
          {isLoading ? (
            <div className="text-center">در حال اتصال به سرور</div>
          ) : loaded ? (
            news?.map((el, index) => (
              <div className="w-[90%] mx-auto    md:flex  shrink-0  xl:mx-0    gap-4 ">
                {index > 0 && (
                  <div className="w-[90%] mx-auto  md:flex  shrink-0  xl:mx-0   my-4 gap-2    ">
                    <div className="md:w-[300px]  w-[100%] h-fit shrink-0  rounded-[24px] overflow-hidden   ">
                      <img className="w-[100%]" src={newsImg} alt="newsImg"/>
                    </div>

                    <div className="flex   gap-2 items-center my-2  ">
                      <div className="flex items-center justify-center gap-2  px-4 py-2 md:px-0 md:hidden md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
                        <div className="  text-[14px] text-BlueForSomeicons flex gap-0  ">


                          {" "}
                          <div className="pt-0.5">{el.currentView}</div>
                          <div className="pt-0.5">بازدید</div>

                        </div>
                        <Eye />
                      </div>

                      <div className="flex items-center gap-1 px-4 py-2 md:px-0 md:hidden  md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
                        <div className="text-[14px] text-BlueForSomeicons pt-1 ">
                          {dateToLocal(el.insertDate)}
                        </div>
                        <Calendar />
                      </div>
                    </div>

                    <div className="flex flex-col  overflow-hidden  justify-center">
                      <div className="text-[20px] font-bold text-BigText dark:text-white-400 max-w-[500] ">
                        {el.title}
                      </div>
                      <div className="text-custom-gray-4 dark:text-white-300 text-[14px] my-2 max-w-[500]">
                        {el.describe}
                      </div>

                      <div className="flex   gap-2 items-center ">
                        <div className="md:flex items-center gap-1 hidden ">
                          <div className="text-[14px] text-BlueForSomeicons pt-1  ">
                            {el.currentView}
                          </div>
                          <Eye />
                        </div>
                        <div className="w-[8px] h-[8px] rounded-full bg-BlueForSomeicons hidden md:flex"></div>
                        <div className="md:flex items-center gap-1 hidden">
                          <div className="text-[14px] text-BlueForSomeicons pt-1 ">
                            {dateToLocal(el.insertDate)}
                          </div>
                          <Calendar />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (<div className="text-red-600 text-center">
            failed to load
          </div>)}
        </div>
      </div>

      <div onClick={() => { handleNavigationN() }} className=" flex justify-center items-center w-32.75 h-12 rounded-[80px] text-white-100 dark:text-white-400 text-[14px] mx-auto transition-all duration-100 bg-BlueForSomeicons cursor-pointer hover:bg-custom-blue-2">
        مشاهده همه
      </div>
    </div>
  );
};

export default NewsAndjournal;
