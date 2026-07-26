import React, { useEffect, useState } from "react";
import shoppingBagIcon from "../../core/Icons/shopping-bag.svg";
import im from "./asd.webp";
import { GetMyCoursesReserve } from "../../core/Interceptor/Services/Reserve/GetMyCoursesReserve";
import { X } from "lucide-react";
import { DeleteReserveCourseCall } from "../../core/Interceptor/Services/Reserve/DeleteReserveCourseCall";
import { Link } from "react-router-dom";
import isAuthenticated from "../../StatusChecking/AuthenticationStatus";
import { Check } from "lucide-react";
import { getCourseById } from "../../core/Interceptor/Services/CourseDetailsServices/get";
import courseImg from "../../pictures/Rectangle 85.png";

const ShoppingBasket = ({ view }) => {
  const [Rcourses, setRCourses] = useState([]);
  const [open, setOpen] = useState(false);
  const [loaded, setloaded] = useState(false);
  const [itemsCount, setitemCount] = useState(0);
  const [refresh, setrefresh] = useState(false);

  const [RCoursesCost, setRCoursesCost] = useState({});
  const [RCoursesCostsSum, setRCoursesCostsSum] = useState(0);

  const OutsideClick = () => {
    setOpen(false);
  };

  const callmyCourses = async () => {
    const result = await GetMyCoursesReserve();
    // console.log("reserves here", result.data);
    const requests = result.data.map((vals) =>
      getCourseById(vals.courseId),
    );
    const responses = await Promise.all(requests);
    const coursesCost = {};
    setRCoursesCostsSum(0);
    responses.forEach((r) => {
      coursesCost[r.data.courseId] = r.data.cost;
      setRCoursesCostsSum(prev => prev + r.data.cost);
    });
    // console.log(responses);
    setRCoursesCost(coursesCost);

    setRCourses(result?.data || []);
    setitemCount(result?.data?.length || 0);
    setloaded(true);
  };

  const DeleteHandler = async (id) => {
    const res = await DeleteReserveCourseCall(id);

    if (res) {
      setrefresh(!refresh);
    }
  };

  useEffect(() => {
    document.addEventListener("click", OutsideClick);

    return () => {
      document.removeEventListener("click", OutsideClick);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated()) return;
    callmyCourses();
  }, [refresh]);

  useEffect(() => {
    const update = () => {
      setrefresh((p) => !p);
    };

    window.addEventListener("basketUpdate", update);

    return () => {
      window.removeEventListener("basketUpdate", update);
    };
  }, []);




  return (
    <div className="relative  ">
      <div
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 pr-3 max-lg:pr-2.5 max-sm:pr-2 relative flex justify-between items-center ${view == 1 ? 'bg-white-100 dark:bg-custom-gray-6' : 'bg-white-200 dark:bg-custom-gray-1'} transition-all duration-100 cursor-pointer rounded-[100%] hover:bg-white-400 dark:hover:bg-custom-gray-4`}>
        <img
          src={shoppingBagIcon}
          alt="shoppingBagIcon"
          className="w-6 max-lg:w-5 max-sm:w-4"
        />
        <div className={`w-4.5 max-sm:w-3.5 h-4.5 max-sm:h-3.5 pt-0.5 max-sm:pt-px max-sm:pb-[0.5px] absolute -top-1 -right-px flex justify-center items-center bg-custom-blue-1 border-3 max-sm:border-2 ${view == 1 ? 'border-custom-green-1 dark:border-custom-green-1-dark' : 'border-white-200 dark:border-custom-gray-1'} text-white-100 text-[8px] max-sm:text-[6px] rounded-[100%]`}>{itemsCount}</div>
      </div>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40"></div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="
       
   
              fixed
              inset-x-0
              top-16
              mx-auto
              z-50
              w-[95vw]
              max-w-[500px]
              rounded-[12px]
              bg-[#fcfcfc]
              shadow-2xl
     
              
              p-5 
              no-scrollbar         
             
              md:absolute
              md:top-14
              md:left-0
              md:right-auto
              md:mx-0
              md:w-[500px]
              dark:bg-[#242424]
            ">
            <div className="flex flex-col overflow-y-auto max-h-[300px]        no-scrollbar    bg-[#f3f3f3]  dark:bg-[#313131] rounded-[12px]">
              {loaded && Rcourses.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                  سبد خرید خالی است
                </div>
              )}

              {loaded &&
                Rcourses.map((el) => (
                  <div key={el.id} className="w-full h-25 relative ">
                    <Link to={`/courseDetails/${el.courseId}`}>
                      <div className="flex gap-2 items-center w-full h-full relative  hover:bg-[#ececec] dark:hover:bg-[#3d3d3d] cursor-pointer">
                        <div className="w-[30%] h-full shrink-0 flex justify-center items-center">
                          <img className="w-full " src={el.image || courseImg} className='w-full h-full' />
                        </div>

                        <div className="flex flex-col justify-center items-start text-sm  max-w-[220px] text-[14px]  py-1">
                          نام دوره: {el.courseName}
                          <div className="my-1 flex gap-1">
                            <div>نام مدرس:</div>
                            {el.teacher}
                          </div>

                          <div className=" flex gap-1">
                            <div> قیمت:</div>
                            <div>{RCoursesCost[el.courseId]} تومان</div>
                          </div>
                          {el.accept ? (<div className="text-green-500  mt-2">قابل پرداخت</div>) : (<div className="text-red-500 mt-2">در انتظار تایید</div>)}
                        </div>
                      </div>
                    </Link>

                    <div
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        DeleteHandler(el.id);
                      }}
                      className="absolute left-2  p-2 -translate-y-[50%] top-[20%] text-red-500 cursor-pointer">
                      <X />
                    </div>
                    {/* {el.accept ? (<div className="text-green-500"><Check/></div>) 
                   : (<div className="text-red-500 absolute left-1  p-2 -translate-y-[50%] top-[50%]"><Check/></div>)}  */}
                  </div>
                ))}
            </div>

            <div dir="ltr" className="w-full flex justify-between  items-end ">
              {/* <div className="flex gap-1 justify-center p-2 mt-5">
                <div>قیمت کل: </div>
                <div>{RCoursesCostsSum} تومان</div>
              </div> */}

              <Link
                to={"/dashboard/reserved-courses"}
                className="p-2 px-3 text-center cursor-pointer text-white bg-custom-blue-1 transition-all duration-100 rounded-xl mt-5 hover:bg-custom-blue-2">
                ثبت سفارش
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ShoppingBasket;
