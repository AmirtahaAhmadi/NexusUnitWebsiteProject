import React, { useState } from "react";
import { Link } from "react-router-dom";
import { dateToLocal } from "../assets/TolocalDate/TolocalDate";
import courseImg from "/Images/CourseImg.png";
import noteIcon from "../core/Icons/note-2.svg";
import timeIcon from "../core/Icons/clock-2.svg";
import calenderIcon from "../core/Icons/calendar-2.svg";
import { callmyFavoriteCourses } from "../core/Interceptor/CheckFavorite/CheckFavorite";
import { AddCardToFavorites } from "../Functions/AddCardToFavorites";
import Hearts from "../icons/Hearts";
import { useEffect } from "react";
import { DeleteCourseFavoritecall } from "../Functions/DeleteCourseFavoritecall";
import { Togglefavorite } from "../Functions/togglefavorite";
import isAuthenticated from "../StatusChecking/AuthenticationStatus";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const Card = ({
  course,
  isCompareSelected = false,
  onToggleCompare,
  compareDisabled = false,
}) => {
  const [favOrNot, setfavOrNot] = useState(false);
  const [loaded, setloaded] = useState(false);
  const nav = useNavigate();
  const handleNotAuthorized = () => {
    toast.info('ابتدا لاگین کنید')
    const loadingToast = toast.loading('در حال انتقال به صفحه ورود...')
    setTimeout(() => {
      toast.update(loadingToast, {
        render: 'در حال انتقال...',
        type: 'info',
        isLoading: false,
        autoClose: 500,
      })
      nav("/auth")
    }, 5000)
    return;
  }

  const run = async () => {
    if (!isAuthenticated()) return;
    const result = await callmyFavoriteCourses(course.courseId);
    setfavOrNot(result);
    setloaded(true);
  };

  useEffect(() => {
    run();
  }, [course.courseId, loaded]);

  return (
    <div className="flex justify-center items-center DirectionRightToLeft">
      <Link
        to={`/courseDetails/${course.courseId}`}
        key={course.courseId}
        className="w-74 max-md:w-100 max-sm:w-74 h-97.25 max-md:h-120 max-sm:h-97.25 p-3 flex flex-col justify-between items-center bg-white-100 dark:bg-custom-gray-6 text-custom-gray-1 dark:text-white-400 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] transition-all duration-150 rounded-3xl hover:-translate-y-2"
      >
        <div className="w-full h-45 max-md:h-60 max-sm:h-45 relative cursor-pointer rounded-[20px]">
          <img
            src={course.imageAddress || courseImg}
            alt="courseImg"
            className="w-full h-full cursor-pointer rounded-[20px]"
          />

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (compareDisabled && !isCompareSelected) return;
              onToggleCompare?.(course.courseId);
            }}
            disabled={compareDisabled && !isCompareSelected}
            className={`absolute top-2 left-2 w-8 h-8 flex justify-center items-center rounded-full border-2 transition-all duration-150 cursor-pointer
              ${isCompareSelected
                ? "bg-custom-blue-1 border-custom-blue-1"
                : "bg-white-100/90 dark:bg-custom-gray-6/90 border-white-400 dark:border-custom-gray-2"
              }
              ${compareDisabled && !isCompareSelected ? "opacity-40 cursor-not-allowed" : ""}
            `}
          >
            {isCompareSelected ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 3v18M15 3v18M4 8h5M15 8h5M4 16h5M15 16h5" />
              </svg>
            )}

          </button>
        </div>

        <div className="w-full">
          <p className="text-[14px] ">{course.title}</p>
        </div>
        <div className="w-full h-10 px-1 flex justify-around items-center bg-white-400 dark:bg-custom-gray-2 rounded-3xl">
          <div className="flex items-center gap-1">
            <img src={noteIcon} alt="noteIcon" className="w-3.5 h-3.5" />
            <p className="text-[12px]  pt-0.5">202 درس</p>
          </div>
          <div className="flex items-center gap-1">
            <img src={timeIcon} alt="timeIcon" className="w-3.5 h-3.5" />
            <p className="text-[12px] pt-0.5">14 درس</p>
          </div>
          <div className="flex items-center gap-1">
            <img
              src={calenderIcon}
              alt="calenderIcon"
              className="w-3.5 h-3.5"
            />
            <p className="text-[12px]  pt-1">{dateToLocal(course.startTime)}</p>
          </div>
        </div>
        <div className="w-full flex justify-between items-center">
          <p className="text-[13px]">مدرس: {course.teacherName}</p>
          <p className="text-[13px]">{course.capacity} دانش آموز</p>
        </div>
        <div className="w-full flex justify-between items-center">
          <div className="bg-white-100 dark:bg-custom-black-2 rounded-3xl">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!isAuthenticated()) return handleNotAuthorized();
                Togglefavorite(
                  e,
                  course.courseId,
                  favOrNot,
                  loaded,
                  setfavOrNot,
                  setloaded,
                );
              }}
              className="w-9 h-9 pl-px pt-px flex justify-center items-center gap-1 bg-custom-red-2 text-custom-red-1 transition-all duration-100 cursor-pointer rounded-full hover:bg-custom-red-3"
            >
              <div className="w-4.5">
                <Hearts state={favOrNot} />
              </div>
            </button>
          </div>
          <div className="">
            <p className="text-[14px]">
              <span className="text-custom-blue-1">{course.cost}</span> تومان
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
};
