import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer/Footer";
import GetCourseByID from "../apiCore/GetCourseById";
import courseImg from "/Images/CourseImg.png";

const CourseComparison = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const id1 = searchParams.get("id1");
  const id2 = searchParams.get("id2");

  const dateToLocal = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("fa-IR");
  };

  useEffect(() => {
    if (!id1 || !id2) {
      setError("دو دوره برای مقایسه انتخاب نشده است");
      setLoading(false);
      return;
    }

    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);

        const [course1, course2] = await Promise.all([
          GetCourseByID(id1),
          GetCourseByID(id2),
        ]);

        setCourses([course1.data, course2.data]);
      } catch (err) {
        console.error(err);
        setError("خطا در دریافت اطلاعات دوره‌ها");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [id1, id2]);

  const rows = [
    { label: "توضیح", key: "miniDescribe" },
    { label: "مدرس", key: "teacherName" },
    { label: "قیمت", key: "cost", suffix: " تومان" },
    { label: "دانشجو", key: "studentCount" },
    { label: "وضعیت", key: "statusName" },
    { label: "شروع", key: "startTime", format: dateToLocal },
    { label: "پایان", key: "endTime", format: dateToLocal },
    { label: "امتیاز", key: "courseRate" },
    { label: "لایک", key: "likeCount" },
  ];

  const renderValue = (course, row) => {
    if (!course) return "—";

    const value = course[row.key];

    if (value === undefined || value === null || value === "") {
      return "—";
    }

    const formatted = row.format ? row.format(value) : value;

    return row.suffix ? `${formatted}${row.suffix}` : formatted;
  };

  const imgHeightClass =
    "h-64 max-lg:h-52 max-md:h-48 max-[380px]:h-36 max-[320px]:h-32";

  const goToCourseDetail = (course) => {
    const courseId = course?.courseId || course?.id;

    if (!courseId) return;

    navigate(`/courseDetails/${courseId}`);
  };

  const renderCard = (course) => (
    <div className="flex-1 w-full md:max-w-105 flex flex-col rounded-3xl overflow-hidden bg-white-100 dark:bg-custom-gray-6 shadow-lg">
      <img
        src={course.imageAddress || courseImg}
        alt={course.title}
        onClick={() => goToCourseDetail(course)}
        className={`w-full ${imgHeightClass} object-cover cursor-pointer`}
      />

      <div className="p-5 max-md:p-4 max-[380px]:p-3 border-b border-white-400 dark:border-custom-gray-2">
        <h2 className="font-bold text-xl max-md:text-base max-[380px]:text-sm text-center text-custom-gray-1 dark:text-white-400 line-clamp-2">
          {course.title}
        </h2>
      </div>

      <div className="flex flex-col divide-y divide-white-400 dark:divide-custom-gray-2">
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex justify-between items-center gap-4 px-5 py-3.5 max-lg:px-4 max-md:px-4 max-md:py-3 max-[380px]:px-3 max-[380px]:py-2.5 max-[320px]:px-2.5 max-[320px]:py-2"
          >
            <span className="text-[14px] max-md:text-[13px] max-[380px]:text-[12px] max-[320px]:text-[11px] shrink-0 whitespace-nowrap text-custom-gray-4 dark:text-white-300">
              {row.label}
            </span>
            <span className="text-[14px] max-md:text-[13px] max-[380px]:text-[12px] max-[320px]:text-[11px] font-semibold break-words text-left text-custom-gray-1 dark:text-white-400">
              {renderValue(course, row)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center mx-auto">
        <Navbar />
      </div>

      <div className="w-full max-w-6xl mx-auto px-8 max-lg:px-6 max-md:px-5 max-[380px]:px-4 py-10 max-md:py-8 max-[380px]:py-6">
        <h1 className="text-3xl max-md:text-2xl max-[380px]:text-xl font-bold text-center mb-12 max-lg:mb-9 max-md:mb-7 max-[380px]:mb-5 text-custom-gray-1 dark:text-white-400">
          مقایسه دوره‌ها
        </h1>

        {loading && (
          <p className="text-center py-16 text-custom-gray-4 dark:text-white-300">
            در حال بارگذاری...
          </p>
        )}

        {error && !loading && (
          <div className="text-center py-16">
            <p className="text-custom-red-1 mb-6">{error}</p>

            <button
              onClick={() => navigate("/courses")}
              className="px-6 py-2.5 rounded-full bg-custom-blue-1 text-white cursor-pointer hover:opacity-90 transition-opacity duration-200"
            >
              بازگشت
            </button>
          </div>
        )}

        {!loading && !error && courses.length === 2 && (
          <>
            <div className="hidden md:flex justify-center items-center gap-x-0">
              {renderCard(courses[0])}

              <div className="shrink-0 flex items-center justify-center px-6 max-lg:px-5 select-none">
                <h1
                  className="text-[200px] max-lg:text-[130px] max-md:text-[90px] font-black leading-none whitespace-nowrap"
                  style={{
                    color: "#2196F3",
                    textShadow: "0 6px 14px rgba(33,150,243,.28)",
                  }}
                >
                  VS
                </h1>
              </div>

              {renderCard(courses[1])}
            </div>

            <div className="flex md:hidden flex-col items-center gap-y-3">
              {renderCard(courses[0])}

              <h1
                className="select-none text-[64px] max-[380px]:text-[48px] max-[320px]:text-[38px] font-black leading-none"
                style={{
                  color: "#2196F3",
                  textShadow: "0 6px 14px rgba(33,150,243,.28)",
                }}
              >
                VS
              </h1>

              {renderCard(courses[1])}
            </div>
          </>
        )}
      </div>
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
};
export default CourseComparison;
