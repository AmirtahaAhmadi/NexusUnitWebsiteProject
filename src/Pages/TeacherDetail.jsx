import React, { useEffect, useState } from "react";
import { GetTeachersDetail } from "../core/Interceptor/Services/GetTeacherDetail/get";
import { Link, useParams } from "react-router-dom";
import pictureAddres from "../assets/Rectangle 58.png";
import courseImg from "/Images/CourseImg.png";
import likeIcon from "../core/Icons/heart.svg";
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
        <div className="w-full max-w-[1100px] flex flex-col lg:flex-row gap-10 items-start">
          <div className="w-full lg:w-[320px] flex flex-col items-center">
            <div className="w-full h-25 flex justify-center items-center">
              <h2 className="text-3xl text-BigText font-bold dark:text-white-600 ">مشخصات اساتید</h2>
            </div>

            {!isLoadingTecher && Teacher ? (
              <div className="w-79 h-86.75 rounded-[20px] bg-white-100 dark:bg-custom-gray-6">
                <div className="w-45 h-45 rounsed-[90px] mr-15 mt-6">
                  <img src={pictureAddres} alt="" />
                </div>

                <h2 className="flex justify-center  dark:text-white-600">{Teacher.fullName}</h2>

                <div className="flex justify-center mt-6">
                  <div className="flex w-32 h-12.5 justify-around items-center">
                    <div className="flex flex-col">
                      <h2 className="flex justify-center  dark:text-white-600">6</h2>
                      <h2 className="flex justify-center dark:text-white-600 text-gray-400">
                        دوره ها
                      </h2>
                    </div>

                    <div className="flex flex-col">
                      <h2 className="flex justify-center dark:text-white-600">
                        {Teacher.teacherId}
                      </h2>
                      <h2 className="flex justify-center  text-gray-400 dark:text-white-600">
                        مقالات
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p>دیتایی برای نمایش وجود ندارد.</p>
            )}
          </div>

          <div className="flex-1">
            {!isLoadingTecherCourse && TeacherCourse.length > 0 ? (
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                {TeacherCourse.map((course) => (
                  <Link
                    to={`/courseDetails/${course.courseId}`}
                    key={course.courseId}
                    className="w-74 max-md:w-100 max-sm:w-74 h-97.25 p-3 flex flex-col justify-between  dark:bg-custom-gray-6 bg-white-100 text-custom-gray-1 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2"
                  >
                    <div className="w-full h-45 cursor-pointer rounded-[20px]">
                      <img
                        src={courseImg}
                        alt="courseImg"
                        className="w-full h-full rounded-[20px]"
                      />
                    </div>

                    <div className="w-full">
                      <p className="text-[14px]  dark:text-white-600">{course.title}</p>
                    </div>

                    <div className="w-full flex justify-between items-center">
                      <p className="text-[13px]  dark:text-white-600">مدرس: {course.teacherName}</p>
                      <p className="text-[13px]  dark:text-white-600">{course.capacity} دانش آموز</p>
                    </div>

                    <div className="w-full flex justify-between items-center">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                        }}
                        className="flex items-center gap-1 bg-custom-red-2 text-custom-red-1 rounded-3xl px-2 py-1"
                      >
                        <img src={likeIcon} className="w-4 h-4" />
                        <span className="text-[14px]">{course.likeCount}</span>
                      </button>

                      <p className="text-[14px]">
                        <span className="text-custom-blue-1">
                          {course.cost}
                        </span>{" "}
                        تومان
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p>دیتایی برای نمایش وجود ندارد.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TeacherDetail;
