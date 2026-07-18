import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dateToLocal } from "../assets/TolocalDate/TolocalDate";
import { getNews } from "../core/Interceptor/Services/LandingPageServices/get";
import Eye from "../icons/Eye";
import Calendar from "../icons/Calendar";
import teacher from "../pictures/photo.png";
import newsImg from '/Images/NewsImg.png';
import { Link } from "react-router-dom";
import { ClipLoader } from "react-spinners";

const NewsAndjournal = () => {
  const [news, setnews] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    setLoaded(false);
    getNews(1, 4)
      .then((respond) => {
        if (respond?.data) {
          setnews(respond.data.news);
          console.log(respond.data)
          setLoaded(true);
        }
      })
      .catch((err) => {
        console.log(err.message);
      })
      .finally(() => {
        setIsLoading(false);

      });
  }, []);
  const navigateToNewsPage = useNavigate();
  const handleNavigationN = () => {
    navigateToNewsPage('/blog')
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }
  return (
    <div className="max-w-[1800px] mx-auto overflow-x-hidden mt-10">
      <div className="text-custom-gray-1 dark:text-white-400 font-black text-[40px] mt-4 flex justify-center items-center mx-auto w-fit p-4  relative">
        اخبار و مقالات
        <div class="absolute bottom-3 left-0 w-full h-[4px] bg-gradient-to-r from-BlueForSomeicons/10 via-BlueForSomeicons to-BlueForSomeicons/10"></div>
      </div>

      <div className="xl:flex mx-auto justify-between  gap-0 my-10">
        {isLoading ? (
          <div className='w-full flex justify-center items-center'>
            <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
          </div>
        ) : news.length > 0 ? (<div className="xl:w-fit  mx-auto   flex flex-col ">
          <Link to={`/blogDetail/${news[0].id}`}>
            <div className="w-[90%] mx-auto my-4 gap-4 cursor-pointer transition-all duration-150 hover:-translate-y-2">
              <div className="w-full mx-auto  rounded-3xl overflow-hidden  ">
                <img className="w-full" src={news[0]?.currentImageAddress || teacher} />
              </div>

              <div className="flex   gap-2 items-center   my-2 ">
                <div className="flex items-center gap-1  bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
                  <Eye />
                  <div className="text-[14px] text-BlueForSomeicons flex gap-1">
                    <div className="pt-0.5"> {<div>{news[0]?.currentView}</div>}</div>
                    <div className="pt-0.5">بازدید</div>
                  </div>
                </div>

                <div className="flex items-center gap-1 bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
                  <Calendar />
                  <div className="text-[14px] text-BlueForSomeicons  ">
                    {<div className="pt-1">{dateToLocal(news[0]?.insertDate)}</div>}
                  </div>
                </div>
              </div>

              <div className="     w-[100%]    mx-auto ">
                <div className="text-[20px] font-bold text-BigText dark:text-white-400">
                  {<div>{news[0]?.title}</div>}
                </div>
                <div className="text-custom-gray-4 dark:text-white-300 text-[14px] my-2">
                  {<div>{news[0]?.describe}</div>}{" "}
                </div>
              </div>
            </div>
          </Link>
        </div>) : (<div className="text-red text-center mx-auto">خبری وجود ندارد</div>)}


        <div className="w-[100%] xl:w-[50%] xl:flex xl:flex-col xl:items-center shrink-0   mx-auto    ">
          {isLoading ? (
            <div className='w-full flex justify-center items-center'>
              <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
            </div>
          ) : loaded ? (
            news?.map((el, index) => (
              <Link to={`/blogDetail/${el.id}`} className="w-[90%]">
                <div className="w-full mx-auto md:flex shrink-0 xl:mx-0 gap-4 transition-all duration-150 hover:-translate-y-2">
                  {index > 0 && (
                    <div className="w-[90%] mx-auto  md:flex  shrink-0  xl:mx-0   my-4 gap-4 cursor-pointer">
                      <div className="md:w-[300px]  w-[100%] h-fit shrink-0  rounded-[24px] overflow-hidden   ">
                        <img className="w-[100%]" src={el.currentImageAddress || teacher} alt="newsImg" />
                      </div>
                      <div className="flex flex-col  overflow-hidden  justify-center">
                        <div className="text-[20px] font-bold text-BigText dark:text-white-400 max-w-[500] ">
                          {el.title}
                        </div>
                        <div className="text-custom-gray-4 dark:text-white-300 text-[14px] my-2 max-w-[500]">
                          {el.describe}
                        </div>

                        <div className="flex gap-4 items-center ">
                          <div className="md:flex items-center gap-1 hidden ">
                            <Eye />
                            <div className="text-[14px] text-BlueForSomeicons pt-1  ">
                              {el.currentView}
                            </div>
                          </div>
                          <div className="w-[8px] h-[8px] rounded-full bg-BlueForSomeicons hidden md:flex"></div>
                          <div className="md:flex items-center gap-1 hidden">
                            <Calendar />
                            <div className="text-[14px] text-BlueForSomeicons pt-1 ">
                              {dateToLocal(el.insertDate)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Link>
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
