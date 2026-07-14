import React, { useEffect, useState } from "react";
import { GetTeachers } from "../../core/Interceptor/Services/TeacherPageServices/get";
import pictureAddress from "../../assets/Rectangle 58(2).png";
import { Link } from "react-router-dom";
const TeacherCourse = () => {
  const [Teacher, setTeacher] = useState([]);
  const [isLoadingTecher, setisLoadingTecher] = useState(false);
  const fetchTeacher = async () => {
    setisLoadingTecher(true);

    try {
      const response = await GetTeachers({});
      console.log(response.data);

      setTeacher(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setisLoadingTecher(false);
    }
  };

  useEffect(() => {
    fetchTeacher();
  }, []);
  return (
    <>
      <div className="w-full h-fit flex flex-col justify-center gap-5">
        <div className="w-full h-fit flex justify-center">
          {" "}
          <input
            type="text"
            placeholder="نام اساتید...."
            className="w-200 h-15 rounded-2xl bg-white-100 dark:bg-custom-gray-6 text-custom-gray-1 dark:text-white-400 shadow-[0px_ 2px_ 5px_ 0px_ #00000026] pr-5 md:w-170 sm:w-150 max-2xl:w-130 max-xl:w-100 max-md:w-80 max-sm:w-50 outline-0"
          />
        </div>
        {isLoadingTecher ? (
          <p className="text-green-500 flex justify-center items-center ">
            {" "}
            درحال فراخانی دیتا
          </p>
        ) : (
          <>
            <div className="flex gap-8 flex-wrap items-center justify-center w-full h-fit text-custom-gray-1 dark:text-white-400">
              {Teacher.map((teacher) => (
                <Link
                  key={teacher.teacherId}
                  to={"/teacherDetail/" + teacher.teacherId}
                  className="w-74 max-md:w-100 max-sm:w-74 h-90 max-md:h-120 max-sm:h-97.25 p-3 pb-5 flex flex-col justify-between items-center bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2 dark:shadow-[0px_0px_15px_#3d3d3d]"
                >
                  <div className="w-full h-45.75">
                    <img
                      src={teacher.pictureAddress || pictureAddress}
                      alt="teacherImg"
                      className="w-full h-full rounded-[20px]"
                    />
                  </div>
                  <h2 className="flex justify-center mt-3" >
                    {teacher.fullName}
                  </h2>
                  <p className="text-custom-blue-1 mt-2">{teacher.linkdinProfileLink}</p>
                  <div className="flex justify-center mt-6">
                    <div className="flex  w-32 h-12.5 justify-around  items-center ">
                      <div className="flex flex-col    ">
                        {" "}
                        <h2 className="flex justify-center mt-3  dark:text-white-600">
                          {teacher.courseCounts}
                        </h2>
                        <h2 className="flex justify-center mt-3 w-15 text-custom-gray-5">
                          دوره ها
                        </h2>
                      </div>
                      {/* <div className="flex flex-col">
                        <h2 className="flex justify-center mt-3  dark:text-white-600">
                          {teacher.teacherId}
                        </h2>
                        <h2 className="flex justify-center mt-3 text-gray-400  dark:text-white-600">
                          مقالات{" "}
                        </h2>
                      </div> */}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>{" "}
    </>
  );
};

export default TeacherCourse;
