import React from 'react';
import courseImg from '/Images/CourseImg.png'
import noteIcon from '../../../../core/Icons/note-2.svg';
import timeIcon from '../../../../core/Icons/clock-2.svg';
import calenderIcon from '../../../../core/Icons/calendar-2.svg';
import likeIcon from '../../../../core/Icons/heart.svg';
import teacherHatIcon from '../../../../core/Icons/teacherHat-2.svg';
import studentsIcon from '../../../../core/Icons/profile-user2.svg';
import { dateToLocal } from '../../../../assets/TolocalDate/TolocalDate';
import { AddCardToFavorites } from '../../../../Functions/AddCardToFavorites';

const CourseCardView2 = ({ course, favoriteCourses }) => {
  return (
    <>
      <div key={course.courseId} className='w-full [1360px]:h-53 p-4 flex max-[1360px]:flex-col justify-between items-center max-[1360px]:gap-2 bg-white-100 text-custom-gray-1 shadow-[0px_0px_15px_0px_#e1e1e1] transition-all duration-150 rounded-3xl hover:-translate-y-2'>
        <div className='w-66 max-[1360px]:w-80 h-45 max-[1360px]:h-55 relative rounded-[20px]'>
          <img src={courseImg} alt="courseImg" className='w-full h-full cursor-pointer rounded-[20px]' />
          <div className='absolute top-2 right-2 bg-white-100 rounded-3xl'>
            <button type='button' onClick={(e) => {
              e.stopPropagation()
              e.preventDefault()
              AddCardToFavorites(course.courseId)
            }} className='w-12.75 h-8 px-1 flex justify-around items-center bg-custom-red-2 text-custom-red-1 transition-all duration-100 cursor-pointer rounded-3xl hover:bg-custom-red-3'>
              <img src={likeIcon} alt="likeIcon" className='w-4 h-4' />
              <p className='pt-px text-[14px]'>{course.likeCount}</p>
            </button>
          </div>
        </div>
        <div className='w-157 max-[1360px]:w-full [1360px]:h-full flex flex-col justify-between items-center gap-2'>
          <p className='w-full text-[16px] font-bold'>{course.title}</p>
          <p className='w-full text-custom-gray-4 text-[13px]'>
            محبوب ترین کتابخانه ی جاوااسکریپت حل مساله به روش کدنویسی پیشرفته و تمیز؛
            برای مسائل واقعی دنیای نرم افزار  محبوب ترین کتابخانه ی جاوااسکریپت
            محبوب ترین کتابخانه ی جاوااسکریپت حل مساله به روش کدنویسی پیشرفته و تمیز؛
            محبوب ترین کتابخانه ی جاوااسکریپت حل مساله به روش کدنویسی پیشرفته و تمیز.
          </p>
          <div className='w-full h-11 flex justify-between items-center'>
            <div className='w-123.25 max-[700px]:w-[78%] h-11 px-1 flex justify-around items-center bg-white-400 rounded-3xl'>
              <div className='flex items-center gap-1'>
                <img src={teacherHatIcon} alt="teacherHatIcon" className='w-4 h-4' />
                <p className='pt-px text-[14px]'>{course.teacherName}</p>
              </div>
              <div className='flex items-center gap-1'>
                <img src={studentsIcon} alt="studentsIcon" className='w-4 h-4' />
                <p className='pt-px text-[14px]'>{course.capacity} دانش آموز</p>
              </div>
              <div className='flex items-center gap-1'>
                <img src={noteIcon} alt="noteIcon" className='w-4 h-4' />
                <p className='pt-px text-[14px]'>202 درس</p>
              </div>
              <div className='flex items-center gap-1'>
                <img src={timeIcon} alt="timeIcon" className='w-4 h-4' />
                <p className='pt-px text-[14px]'>14 درس</p>
              </div>
              <div className='flex items-center gap-1'>
                <img src={calenderIcon} alt="calenderIcon" className='w-4 h-4' />
                <p className='pt-0.5 text-[14px]'>{dateToLocal(course.startTime)}</p>
              </div>
            </div>
            <p className='text-[14px] max-[1100px]:text-[12px] max-[1000px]:text-[14px]'><span className='text-custom-blue-1 text-[18px]'>{course.cost}</span> تومان</p>
          </div>
        </div>
      </div>
    </>
  )
}

export default CourseCardView2;