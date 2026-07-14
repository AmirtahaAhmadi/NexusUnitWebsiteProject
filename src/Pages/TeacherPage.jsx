import React from "react";
import TeacherCourse from "../components/TeacherPage/TeacherCourse";
import Footer from "../Components/Footer/Footer";
import Navbar from "../Components/Navbar";

const TeacherPage = () => {
  return (
    <>
      <div className='w-full max-w-400 pt-8 flex justify-center items-center m-auto'>
        <Navbar />
      </div>
      <div className="w-full h-fit flex justify-center items-center flex-col">
        <div className="w-full h-30 flex justify-center items-center">
          {" "}
          <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
            <h2 className="text-4xl flex justify-center items-center font-bold text-custom-gray-1 dark:text-white-400">
              {" "}
              اساتید
            </h2>
          </div>
        </div>{" "}
        <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
          <TeacherCourse />
        </div>
      </div>
      <div className='overflow-hidden'>
        <Footer />
      </div>
    </>
  );
};

export default TeacherPage;
