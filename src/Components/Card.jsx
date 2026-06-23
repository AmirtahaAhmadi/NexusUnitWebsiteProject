import React, { useState } from "react";
import { Link } from "react-router-dom";
import { dateToLocal } from "../assets/TolocalDate/TolocalDate";
import courseImg from "/Images/CourseImg.png";
import noteIcon from "../core/Icons/note-2.svg";
import timeIcon from "../core/Icons/clock-2.svg";
import calenderIcon from "../core/Icons/calendar-2.svg";
import likeIcon from "../core/Icons/heart.svg";
// import like2Icon from '../core/Icons/heart-2.svg';
import { callmyFavoriteCourses } from "../core/Interceptor/CheckFavorite/CheckFavorite";
import { AddCardToFavorites } from "../Functions/AddCardToFavorites";
import Hearts from "../icons/Hearts";
import { useEffect } from "react";
import { DeleteCourseFavoritecall } from "../Functions/DeleteCourseFavoritecall";
import { Togglefavorite } from "../Functions/togglefavorite";
import isAuthenticated from "../StatusChecking/AuthenticationStatus";
import { useNavigate } from "react-router-dom";
export const Card = ({ course }) => {
  const [favOrNot, setfavOrNot] = useState(false);
  const [loaded, setloaded] = useState(false);
  const nav = useNavigate()
    const run = async () => {
        if(!isAuthenticated()) return
      const result = await callmyFavoriteCourses(course.courseId);
      setfavOrNot(result);
      setloaded(true);
    };



  useEffect(() => {
  

    run();
  }, [course.courseId,loaded]);

  // console.log(favoriteCourses)
  return (
    <div className="flex justify-center items-center DirectionRightToLeft ">
      <Link
        to={`/courseDetails/${course.courseId}`}
        key={course.courseId}
        className="w-74 max-md:w-100 max-sm:w-74 h-97.25 max-md:h-120 max-sm:h-97.25 p-3 flex flex-col justify-between items-center bg-white-100 text-custom-gray-1 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2">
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
          <button
          type="button"
           onClick={(e) =>{
              e.preventDefault()
            e.stopPropagation()
            if(!isAuthenticated()){
        
             return nav("/auth")
            }

              Togglefavorite(
          e,
           course.courseId,
           favOrNot,
           loaded,
           setfavOrNot,
           setloaded
          )
    
          }
           }
            
        
            className="w-12.75 h-8 px-1 flex justify-center items-center gap-1 bg-custom-red-2 text-custom-red-1 transition-all duration-100 cursor-pointer rounded-3xl hover:bg-custom-red-3">
            <div className="w-[18px]">
              <Hearts state={favOrNot} />
            </div>
            <p className="pt-px text-[14px]">{course.likeCount}</p>
          </button>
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
