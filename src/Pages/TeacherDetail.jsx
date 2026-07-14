import React, { useEffect, useState } from "react";
import { GetTeachersDetail } from "../core/Interceptor/Services/GetTeacherDetail/get";
import { Link, useParams } from "react-router-dom";
import pictureAddres from "../assets/Rectangle 58(2).png";
import courseImg from "/Images/CourseImg.png";
import likeIcon from "../core/Icons/heart.svg";
import Footer from "../Components/Footer/Footer";
import Navbar from "../components/Navbar";
const TeacherDetail = () => {
  const { id } = useParams();
  const [Teacher, setTeacher] = useState([]);
  const [isLoadingTecher, setisLoadingTecher] = useState(false);
  const fetchTeacher = async (id) => {
    setisLoadingTecher(true);
    try {
      const response = await GetTeachersDetail({
        TeacherId: id,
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
    fetchTeacher(id);
  }, [id]);
  const [TeacherCourse, setTeacherCourse] = useState([]);
  const [isLoadingTecherCourse, setisLoadingTecherCourse] = useState(false);
  const fetchTeacherCourse = async (id) => {
    setisLoadingTecherCourse(true);

    try {
      const response = await GetTeachersDetail({
        TeacherId: id,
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
    fetchTeacherCourse(id);
  }, [id]);
  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>

      <div className="w-full max-w-400 pt-8 flex flex-col items-center gap-8 m-auto">

        <h2 className="text-3xl text-custom-gray-1 font-bold dark:text-white-400">
          مشخصات استاد
        </h2>

        <div className="w-full max-w-[1100px] flex flex-col lg:flex-row gap-10 items-start">
          <div className="w-full lg:w-[320px] flex flex-col items-center gap-4">
            {!isLoadingTecher && Teacher?.fullName ? (
              <div className="w-74 h-86.75 p-3 flex flex-col justify-between items-center rounded-[20px] bg-white-100 dark:bg-custom-gray-6">

                <div className="w-full h-45.75 rounded-2xl">
                  <img src={Teacher.pictureAddress || pictureAddres} alt="teacherImg" className="w-full h-full rounded-[20px]" />
                </div>

                <h2 className="flex justify-center dark:text-white-600">
                  {Teacher.fullName}
                </h2>

                <div className="flex justify-center mt-6">
                  <div className="flex w-32 h-12.5 justify-around items-center">

                    <div className="flex flex-col">
                      <h2 className="flex justify-center dark:text-white-600">
                        {Teacher.courses.length}
                      </h2>
                      <h2 className="flex justify-center text-gray-400 dark:text-white-600">
                        دوره ها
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
            {!isLoadingTecherCourse && TeacherCourse?.length > 0 ? (
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">

                {TeacherCourse.map((course) => (
                  <Link
                    to={`/courseDetails/${course.courseId}`}
                    key={course.courseId}
                    className="w-74 h-97.25 p-3 flex flex-col justify-between rounded-3xl bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3d3d3d] transition-all duration-150 hover:-translate-y-2 "
                  >

                    <img
                      src={courseImg}
                      className="w-full h-45 rounded-[20px]"
                      alt="course"
                    />

                    <p className="text-[14px] dark:text-white-600">
                      {course.title}
                    </p>

                    <div className="flex justify-between">
                      <span className="text-[13px] dark:text-white-600">
                        مدرس: {course.teacherName}
                      </span>
                      <span className="text-[13px] dark:text-white-600">
                        {course.capacity} دانش آموز
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <button className="flex items-center gap-1 bg-custom-red-2 text-custom-red-1 rounded-3xl px-2 py-1">
                        <img src={likeIcon} className="w-4 h-4" />
                        {course.likeCount}
                      </button>

                      <span className="text-[14px]">
                        <span className="text-custom-blue-1">
                          {course.cost}
                        </span>{" "}
                        تومان
                      </span>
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
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
}
export default TeacherDetail
