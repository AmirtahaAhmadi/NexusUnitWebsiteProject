import React, { useEffect, useState } from "react";
import { GetTeachersDetail } from "../core/Interceptor/Services/GetTeacherDetail/get";
import { Link, useParams } from "react-router-dom";
import pictureAddres from "../assets/Rectangle 58.png";
import courseImg from "/Images/CourseImg.png";
import noteIcon from "../core/Icons/note-2.svg";
import timeIcon from "../core/Icons/clock-2.svg";
import calenderIcon from "../core/Icons/calendar-2.svg";
import likeIcon from "../core/Icons/heart.svg";
import { dateToLocal } from "../assets/TolocalDate/TolocalDate";
import Footer from "../Components/Footer/Footer";
import Navbar from "../components/Navbar";
const TeacherDetail = () => {
  const { TeacherId } = useParams();
  const [Teacher, setTeacher] = useState([]);
  const [isLoadingTecher, setisLoadingTecher] = useState(false);
  const fetchTeacher = async () => {
    setisLoadingTecher(true);

    try {
      const response = await GetTeachersDetail({
        TeacherId: 1,
      });
      console.log(response.data);

      setTeacher(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setisLoadingTecher(false);
    }
  };

  useEffect(() => {
    fetchTeacher(TeacherId);
  }, [TeacherId]);
  const [TeacherCourse, setTeacherCourse] = useState([]);
  const [isLoadingTecherCourse, setisLoadingTecherCourse] = useState(false);
  const fetchTeacherCourse = async () => {
    setisLoadingTecherCourse(true);

    try {
      const response = await GetTeachersDetail({
        TeacherId: 1,
      });
      console.log(response.data.courses);

      setTeacherCourse(response.data.courses);
    } catch (error) {
      console.error(error);
    } finally {
      setisLoadingTecherCourse(false);
    }
  };

  useEffect(() => {
    fetchTeacherCourse(TeacherId);
  }, [TeacherId]);
  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>
      <div className="w-full max-w-400 pt-8 flex justify-center m-auto">
        {" "}
        <div className="w-[600px] h-fit flex flex-wrap justify-around max">
          <div className="w-full h-25 flex justify-center items-center ">
            <h2 className="text-3xl text-BigText font-bold dark:text-AsatidBartar">
              مشخصات اساتید
            </h2>
          </div>
          <div className="flex w-full h-fit justify-center flex-col">
            <div className="flex w-full h-fit justify-center flex-wrap">
              {!isLoadingTecher && Teacher ? (
                <>
                  <div className="flex flex-wrap justify-center flex-col">
                    <div className="w-79 h-86.75 rounded-[20px] bg-white-100 dark:bg-custom-gray-6">
                      <div className="w-45 h-45 rounsed-[90px] mr-15 mt-6">
                        <img src={pictureAddres} alt="" />
                      </div>
                      <h2 className="flex justify-center mt-3 dark:text-white-600">
                        {Teacher.fullName}
                      </h2>
                      <div className="flex justify-center mt-6">
                        <div className="flex  w-32 h-12.5 justify-around  items-center ">
                          <div className="flex flex-col    ">
                            {" "}
                            <h2 className="flex justify-center mt-3  dark:text-white-600">
                              <h2  dark:text-white-600>6</h2>{" "}
                            </h2>
                            <h2 className="flex justify-center mt-3 w-15 text-gray-400  dark:text-white-600">
                              دوره ها
                            </h2>
                          </div>
                          <div className="flex flex-col">
                            <h2 className="flex justify-center mt-3  dark:text-white-600">
                              {Teacher.teacherId}
                            </h2>
                            <h2 className="flex justify-center mt-3 text-gray-400  dark:text-white-600" >
                              مقالات{" "}
                            </h2>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div></div>
                  </div>
                </>
              ) : (
                <p>دیتایی برای نمایش وجود ندارد.</p>
              )}
<<<<<<< HEAD
=======
              <div className="w-full [1440px]:h-97.25 flex md:flex-wrap max-md:flex-col justify-between items-center gap-3 max-md:gap-5">
                {!isLoadingTecherCourse && TeacherCourse.length > 0 ? (
                  <div className="flex justify-center items-center DirectionRightToLeft flex-wrap gap-4">
                    {TeacherCourse.map((course) => (
                      <Link
                        to={`/courseDetails/${course.courseId}`}
                        key={course.courseId}
                        className="w-74 max-md:w-100 max-sm:w-74 h-97.25 max-md:h-120 max-sm:h-97.25 p-3 flex flex-col justify-between items-center bg-white-100 text-custom-gray-1 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2 dark:shadow-[0px_0px_15px_#3d3d3d]"
                      >
                        <div className="w-full h-45 max-md:h-60 max-sm:h-45 cursor-pointer rounded-[20px]">
                          <img
                            src={courseImg}
                            alt="courseImg"
                            className="w-full h-full cursor-pointer rounded-[20px]"
                          />
                        </div>
                        <div className="w-full">
                          <p className="text-[14px] dark:text-white-400">{course.title}</p>
                        </div>
                        <div className="w-full h-10 px-1 flex justify-around items-center bg-white-400 rounded-3xl">
                          <div className="flex items-center gap-1">
                            <img
                              src={noteIcon}
                              alt="noteIcon"
                              className="w-3.5 h-3.5"
                            />
                            <p className="text-[12px] dark:text-custom-gray-2 pt-0.5">202 درس</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <img
                              src={timeIcon}
                              alt="timeIcon"
                              className="w-3.5 h-3.5"
                            />
                            <p className="text-[12px] pt-0.5 dark:text-custom-gray-2 ">14 درس</p>
                          </div>
                          <div className="flex items-center gap-1 dark:text-shadow-custom-gray-1">
                            <img
                              src={calenderIcon}
                              alt="calenderIcon"
                              className="w-3.5 h-3.5"
                            />
                            <p className="text-[12px] dark:text-custom-gray-2  pt-1">
                              {dateToLocal(course.startTime)}
                            </p>
                          </div>
                        </div>
                        <div className="w-full flex justify-between items-center">
                          <p className="text-[13px] dark:text-white-400">
                            مدرس: {course.teacherName}
                          </p>
                          <p className="text-[13px] dark:text-white-400">
                            {course.capacity} دانش آموز
                          </p>
                        </div>
                        <div className="w-full flex justify-between items-center">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                            }}
                            className="w-12.75 h-8 px-1 flex justify-center items-center gap-1 bg-custom-red-2 text-custom-red-1 transition-all duration-100 cursor-pointer rounded-3xl hover:bg-custom-red-3"
                          >
                            <img
                              src={likeIcon}
                              alt="likeIcon"
                              className="w-4 h-4"
                            />
                            <p className="pt-px text-[14px]">
                              {course.likeCount}
                            </p>
                          </button>
                          <div className="">
                            <p className="text-[14px]  dark:text-white-600">
                              <span className="text-custom-blue-1">
                                {course.cost}
                              </span>{" "}
                              تومان
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p>دیتایی برای نمایش وجود ندارد.</p>
                )}
              </div>
>>>>>>> feature/editDarkModeM
            </div>
          </div>
        </div>
        <div className="w-full [1440px]:h-97.25 flex md:flex-wrap max-md:flex-col justify-between items-center gap-3 max-md:gap-5">
          {!isLoadingTecherCourse && TeacherCourse.length > 0 ? (
            <div className="flex justify-center items-center DirectionRightToLeft flex-wrap gap-4">
              {TeacherCourse.map((course) => (
                <Link
                  to={`/courseDetails/${course.courseId}`}
                  key={course.courseId}
                  className="w-74 max-md:w-100 max-sm:w-74 h-97.25 max-md:h-120 max-sm:h-97.25 p-3 flex flex-col justify-between items-center bg-white-100 text-custom-gray-1 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2"
                >
                  <div className="w-full h-45 max-md:h-60 max-sm:h-45 cursor-pointer rounded-[20px]">
                    <img
                      src={courseImg}
                      alt="courseImg"
                      className="w-full h-full cursor-pointer rounded-[20px]"
                    />
                  </div>
                  <div className="w-full">
                    <p className="text-[14px] ">{course.title}</p>
                  </div>
                  <div className="w-full h-10 px-1 flex justify-around items-center bg-white-400 rounded-3xl">
                    <div className="flex items-center gap-1">
                      <img
                        src={noteIcon}
                        alt="noteIcon"
                        className="w-3.5 h-3.5"
                      />
                      <p className="text-[12px]  pt-0.5">202 درس</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <img
                        src={timeIcon}
                        alt="timeIcon"
                        className="w-3.5 h-3.5"
                      />
                      <p className="text-[12px] pt-0.5">14 درس</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <img
                        src={calenderIcon}
                        alt="calenderIcon"
                        className="w-3.5 h-3.5"
                      />
                      <p className="text-[12px]  pt-1">
                        {dateToLocal(course.startTime)}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex justify-between items-center">
                    <p className="text-[13px]">مدرس: {course.teacherName}</p>
                    <p className="text-[13px]">{course.capacity} دانش آموز</p>
                  </div>
                  <div className="w-full flex justify-between items-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                      }}
                      className="w-12.75 h-8 px-1 flex justify-center items-center gap-1 bg-custom-red-2 text-custom-red-1 transition-all duration-100 cursor-pointer rounded-3xl hover:bg-custom-red-3"
                    >
                      <img src={likeIcon} alt="likeIcon" className="w-4 h-4" />
                      <p className="pt-px text-[14px]">{course.likeCount}</p>
                    </button>
                    <div className="">
                      <p className="text-[14px]">
                        <span className="text-custom-blue-1">
                          {course.cost}
                        </span>{" "}
                        تومان
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p>دیتایی برای نمایش وجود ندارد.</p>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default TeacherDetail;
