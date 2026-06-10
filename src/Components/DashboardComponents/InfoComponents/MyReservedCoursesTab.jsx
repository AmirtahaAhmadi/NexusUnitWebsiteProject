import React, { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { GetMyCoursesReserve } from "../../../core/Interceptor/Services/MYreservedCourseTab/get";

const MyReservedCoursesTab = () => {
  localStorage.getItem("token");

  const dateToLocal = (a) => {
    const d = new Date(a);
    const f = d.toLocaleDateString("fa-IR");
    return f;
  };
  const userInfo = useOutletContext();
  console.log(userInfo);
  const [searchQValue, setSearchQValue] = useState("");
  const [MyreservedCourseTab, setMyreservedCourseTab] = useState([]);
  const [isLoadingreserved, setIsLoadingreserved] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchDashBoard = async () => {
      setIsLoadingreserved(true);
      try {
        const response = await GetMyCoursesReserve();
        if (isMounted) {
          setMyreservedCourseTab(response.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (isMounted) {
          setIsLoadingreserved(false);
        }
      }
    };

    fetchDashBoard();

    return () => {
      isMounted = false;
    };
  }, []);
  const navigateToCourseDetails = useNavigate();
  const handleNavigationTCD = (courseId) => {
    navigateToCourseDetails("/courses/" + courseId);
  };

  return (
    <>
      {" "}
      <div className="flex justify-around  ">
        <div className="flex w-250 h-16 max-lg:flex max-lg:justify-center   ">
          <input
            type="text"
            name="blogSearch"
            id="blogSearch"
            value={searchQValue}
            placeholder="دنبال چی میگردی "
            className="text-custom-gray-2 w-230 h-16 rounded-[10px] border-2  border-custom-blue-2 outline-0  pt-3.75 pr-5 pl-5 pb-3.75 "
            onChange={(e) => {
              setSearchQValue(e.target.value);
            }}
          />
        </div>
        <select
          name="popularty"
          id="populerty"
          className=" rounded-sm text-[#1C1A4A] w-20 bg-white h-15 border-2  border-custom-blue-2 "
        >
          <option value="8"> 8</option>
          <option value="7">7</option>
          <option value="6"> 6</option>
          <option value="5">5</option>
          <option value="4"> 4</option>
          <option value="3">3</option>
          <option value="2"> 2</option>
          <option value="1">1</option>
        </select>
        {isLoadingreserved ? (
          <div className="bg-red-600 w-[700px] h-[97px] flex justify-center items-center">
            <p className="text-white flex justify-center items-center ">
              {" "}
              درحال فراخانی دیتا
            </p>
          </div>
        ) : (
          <div className=" flex flex-col gap-1 mt-4">
            {MyreservedCourseTab.map((DashBoard) => (
              <div
                key={DashBoard.id}
                className="flex flex-wrap w-[817px] h-[40px] bg-[#C8C1ED] rounded-[5px] gap-13"
              >
                <div className="text-[#161439] flex items-center text-[14px]">
                  {DashBoard.courseTitle}
                </div>
                <div className="text-[#161439] flex items-center text-[14px]">
                  دوره های اموزشی
                </div>
                <div className="text-[#161439]">
                  {dateToLocal(DashBoard.course.startTime)}
                </div>
                <div className="text-[#161439] flex items-center text-[14px]">
                  {" "}
                  {DashBoard.teacheName}
                </div>
                <div className="flex flex-wrap">
                  <div
                    className="flex justify-center items-center"
                    onClick={() => {
                      handleNavigationTCD(DashBoard.course.courseId);
                    }}
                  >
                    {" "}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default MyReservedCoursesTab;
