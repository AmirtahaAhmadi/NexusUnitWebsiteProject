import React, { useEffect, useState } from "react";
import { GetTeachersDetail } from "../core/Interceptor/Services/GetTeacherDetail/get";
import { Link, useParams } from "react-router-dom";
import pictureAddres from "../assets/Rectangle 58(2).png";
import courseImg from "/Images/CourseImg.png";
import likeIcon from "../core/Icons/heart.svg";
import nextPageIcon from '../core/Icons/arrow-right.svg';
import previousPageIcon from '../core/Icons/arrow-down.svg';
import Footer from "../Components/Footer/Footer";
import Navbar from "../components/Navbar";
import { getCourseWithPagination } from "../core/Interceptor/Services/LandingPageServices/get";
import { Card } from "../Components/Card";
import ReactPaginate from "react-paginate";
import { ClipLoader } from "react-spinners";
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
  const [isLoadingTecherCourse, setisLoadingTecherCourse] = useState(false);
  const [TeacherCourse, setTeacherCourse] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const handlePagination = (page) => {
    setCurrentPage(page.selected + 1)
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const fetchTeacherCourse = async (id) => {
    setisLoadingTecherCourse(true);

    try {
      const response = await getCourseWithPagination({
        rowOfPage: 9,
        pageNumber: currentPage,
        TeacherId: id,
      });
      console.log(response.data.courseFilterDtos);
      setTeacherCourse(response.data.courseFilterDtos);
      setTotalPages(Math.ceil(response.data.totalCount / 9)) || ''
    } catch (error) {
      console.error(error);
    } finally {
      setisLoadingTecherCourse(false);
    }
  };

  useEffect(() => {
    fetchTeacherCourse(id);
  }, [id, currentPage]);
  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>

      <div className="w-full max-w-450 px-4 sm:px-6 pt-8 flex flex-col items-center gap-6 sm:gap-8 m-auto">
        <h2 className="text-2xl sm:text-3xl text-custom-gray-1 font-bold text-center dark:text-white-400">
          مشخصات استاد
        </h2>

        <div className="w-full flex flex-col lg:flex-row lg:pr-20 justify-center items-center lg:items-start gap-6 lg:gap-0">
          <div className="w-full flex justify-center lg:w-auto lg:block">
            {!isLoadingTecher && Teacher?.fullName ? (
              <div className="w-full max-w-74 sm:w-74 h-auto sm:h-86.75 p-3 flex flex-col justify-between items-center rounded-[20px] bg-white-100 dark:bg-custom-gray-6 mx-auto lg:mx-0 lg:ml-8">
                <div className="w-full h-45.75 rounded-2xl">
                  <img src={Teacher.pictureAddress || pictureAddres} alt="teacherImg" className="w-full h-full rounded-[20px] object-cover" />
                </div>

                <h2 className="flex justify-center text-center dark:text-white-600">
                  {Teacher.fullName}
                </h2>
                <p className="text-custom-blue-1 mt-2 text-center break-words">{Teacher.linkdinProfileLink}</p>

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

          <div className="w-full flex flex-col items-center">
            {isLoadingTecherCourse ? (
              <div className='w-full flex justify-center items-center'>
                <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
              </div>
            ) : (
              <>
                {TeacherCourse?.length > 0 ? (
                  <>
                    <div className="w-full max-w-280 flex flex-wrap justify-center sm:justify-start gap-4">
                      {TeacherCourse.map((course) => (
                        <Card course={course} />
                      ))}
                    </div>
                    <ReactPaginate
                      pageCount={totalPages}
                      forcePage={currentPage !== 0 ? currentPage - 1 : 0}
                      onPageChange={handlePagination}
                      previousLabel={<img src={previousPageIcon} alt="previousPageIcon" className='w-4 h-4 rotate-90' />}
                      nextLabel={<img src={nextPageIcon} alt="nextPageIcon" className='w-4 h-4' />}
                      breakLabel={"..."}
                      marginPagesDisplayed={1}
                      pageRangeDisplayed={3}
                      containerClassName={"flex flex-row-reverse flex-wrap justify-center items-center gap-2 mt-7 px-2"}
                      pageClassName={"flex justify-center items-center"}
                      pageLinkClassName={"w-8 h-8 pt-px flex items-center justify-center font-medium text-custom-gray-1 bg-white-200 hover:bg-white-500 cursor-pointer rounded-full"}
                      activeClassName={""}
                      activeLinkClassName={"text-white-100! bg-custom-blue-1!"}
                      previousClassName={"flex justify-center items-center"}
                      previousLinkClassName={"w-8 h-8 flex justify-center items-center bg-white-400 cursor-pointer transition-all duration-100 rounded-full hover:bg-white-500"}
                      nextClassName={"flex justify-center items-center"}
                      nextLinkClassName={"w-8 h-8 flex justify-center items-center bg-custom-blue-1 cursor-pointer transition-all duration-100 rounded-full hover:bg-custom-blue-2"}
                      breakClassName={"flex justify-center items-center"}
                      breakLinkClassName={"w-8 h-8 flex justify-center items-center text-custom-gray-1 cursor-pointer"}
                      disabledClassName={"opacity-40"}
                    />
                  </>
                ) : (
                  <p>دیتایی برای نمایش وجود ندارد.</p>
                )}
              </>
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