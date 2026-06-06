import React from 'react';
import CourseCardView2 from './CourseCardViews/CourseCardView2';

const CoursesListView2 = ({ courses, dateToLocalFunction }) => {
  return (
    <>
      <div className='w-full flex flex-col justify-between items-center gap-3'>
        {courses.map((course) => (
          <CourseCardView2 course={course} dateToLocalFunction={dateToLocalFunction} />
        ))}
      </div>
    </>
  )
}

export default CoursesListView2;