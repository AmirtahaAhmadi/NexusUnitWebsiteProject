import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GetCourseGroupCall } from "../../../core/Interceptor/Services/UserHomeWork/GetCourseGroupId";

const Morortaklif = ({ courseId, teacherId }) => {
  const [groups, setGroups] = useState([]);

  useEffect(() => {
    const loadGroups = async () => {
      const result = await GetCourseGroupCall(teacherId, courseId);
      setGroups(result || []);
    };

    if (teacherId && courseId) {
      loadGroups();
    }
  }, [teacherId, courseId]);

  return (
    <div className="dark:bg-[#242424] no-scrollbar dark:text-white shadow-md fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1000] bg-[#f9fafb] w-full max-w-[800px] min-w-[300px] h-[800px] max-h-[90vh] overflow-y-auto rounded-2xl p-6">
      {groups.length > 0 ? (
        groups.map((group) => (
          <Link
            key={group.id}
            to={`/session/${group.id}`}
            className="block mb-4 border-b border-gray-300 pb-3 cursor-pointer  hover:text-BlueForSomeicons"
          >
            <h2 className="font-bold text-lg">گروه: {group.groupName}</h2>
          </Link>
        ))
      ) : (
        <p className="text-gray-500">برای این کلاس گروهی پیدا نشد</p>
      )}
    </div>
  );
};

export default Morortaklif;
