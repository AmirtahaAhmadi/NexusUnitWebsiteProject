import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "../../Card";

const CoursesListView1 = ({ courses, positionCalling }) => {
  const [selectedIds, setSelectedIds] = useState([]);
  const nav = useNavigate();

  const handleToggleCompare = (courseId) => {
    setSelectedIds((prev) => {
      if (prev.includes(courseId)) {
        return prev.filter((id) => id !== courseId);
      }
      if (prev.length >= 2) return prev; 
      return [...prev, courseId];
    });
  };

  const handleCompareClick = () => {
    if (selectedIds.length === 2) {
      nav(`/courseComparison?id1=${selectedIds[0]}&id2=${selectedIds[1]}`);
    }
  };

  return (
    <>
      <div className={`w-full [1440px]:h-97.25 flex md:flex-wrap max-md:flex-col items-center ${positionCalling == 'landingPage' ? 'gap-4 justify-between max-[1440px]:justify-center' : 'gap-6.5 justify-center'}`}>
        {courses.map((course) => (
          <Card
            key={course.courseId}
            course={course}
            isCompareSelected={selectedIds.includes(course.courseId)}
            onToggleCompare={handleToggleCompare}
            compareDisabled={selectedIds.length >= 2}
          />
        ))}
      </div>

      {/* نوار شناور مقایسه */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-120 flex justify-between items-center gap-3 px-5 py-3 max-[400px]:px-3 max-[400px]:py-2 bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_20px_0px_#00000022] rounded-3xl">
          <p className="text-[13px] max-[400px]:text-[12px] text-custom-gray-1 dark:text-white-400">
            {selectedIds.length} از 2 دوره انتخاب شد
          </p>
          <button
            type="button"
            onClick={handleCompareClick}
            disabled={selectedIds.length !== 2}
            className={`px-4 py-2 max-[400px]:px-3 max-[400px]:py-1.5 text-[13px] max-[400px]:text-[12px] rounded-2xl transition-all duration-150 cursor-pointer
              ${
                selectedIds.length === 2
                  ? "bg-custom-blue-1 text-white hover:opacity-90"
                  : "bg-white-400 dark:bg-custom-gray-2 text-custom-gray-4 dark:text-white-300 cursor-not-allowed"
              }
            `}
          >
            مقایسه دوره‌ها
          </button>
        </div>
      )}
    </>
  );
};

export default CoursesListView1;
