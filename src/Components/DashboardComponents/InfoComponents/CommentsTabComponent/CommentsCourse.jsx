import React, { useEffect, useState } from "react";
import { getMyCoursesComments } from "../../../../core/Interceptor/Services/DashboardServices/get";
import { useNavigate } from "react-router-dom";
import vidible from "../../../../assets/eye.png";

const CommentsCourse = ({ userInfo }) => {
  const navigate = useNavigate();
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchComments = async () => {
    setIsLoading(true);
    try {
      const response = await getMyCoursesComments();
      const data = Array.isArray(response.data.myCommentsDtos)
        ? response.data.myCommentsDtos
        : [];
      setComments(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const StatusBadge = ({ isAccepted }) => {
    if (isAccepted) {
      return (
        <span className="text-green-500 text-xs font-medium bg-green-50 px-2 py-1 rounded-full">
          تایید شده
        </span>
      );
    }
    return (
      <span className="text-orange-400 text-xs font-medium bg-orange-50 px-2 py-1 rounded-full">
        در انتظار تایید
      </span>
    );
  };

  if (isLoading) return <p className="text-center mt-4  text-gray-700 bg-gray-100  dark:bg-gray-900  dark:text-gray-300">در حال بارگذاری...</p>;

  return (
    <div className="w-full">
      <div className="hidden md:block overflow-x-auto rounded-2xl shadow-sm">
        <table className="w-full text-sm text-center text-gray-500">
          <thead className="text-[14px] text-gray-700 bg-gray-100  dark:hover:bg-gray-800 dark:bg-custom-gray-6 dark:text-gray-300 ">
            <tr>
              <th className="px-6 py-4 font-semibold">کاربر</th>
              <th className="px-6 py-4 font-semibold">عنوان دوره</th>
              <th className="px-6 py-4 font-semibold">متن کامنت</th>
              <th className="px-6 py-4 font-semibold">تاریخ</th>
              <th className="px-6 py-4 font-semibold">وضعیت</th>
              <th className="px-6 py-4 font-semibold">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {comments.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-gray-400 py-8  dark:hover:bg-gray-800 dark:bg-custom-gray-6 dark:text-gray-300">
                  هیچ دیدگاهی ثبت نشده است.
                </td>
              </tr>
            ) : (
              comments.map((comment) => (
                <tr
                  key={comment.id}
                  className="bg-white border-b hover:bg-gray-50  dark:hover:bg-gray-800 dark:bg-custom-gray-6 dark:text-gray-300 transition-colors"
                >
                  <td className="px-6 py-4">{comment.userId}</td>
                  <td className="px-6 py-4">{comment.title || "—"}</td>
                  <td className="px-6 py-4 max-w-[200px] truncate">
                    {comment.describe}
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs">
                    {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge isAccepted={comment.isAccepted} />
                  </td>
                  <td className="px-6 py-4">
                    <img
                      src={vidible}
                      alt="view"
                      className="cursor-pointer w-5 h-5 mx-auto"
                      onClick={() =>
                        navigate("/courseDetails/:id" + comment.courseId)
                      }
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {comments.length === 0 ? (
          <p className="text-center mt-4 text-gray-400">
            هیچ دیدگاهی ثبت نشده است.
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-2 text-right"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">
                  {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
                </span>
                <span className="text-sm font-semibold text-gray-700">
                  کاربر: {comment.userId}
                </span>
              </div>
              <p className="text-sm text-gray-500 font-medium">
                {comment.title || "بدون عنوان"}
              </p>
              <p className="text-sm text-gray-600">{comment.describe}</p>
              <div className="flex justify-between items-center mt-1">
                <StatusBadge isAccepted={comment.isAccepted} />
                <img
                  src={vidible}
                  alt="view"
                  className="cursor-pointer w-5 h-5"
                  onClick={() => navigate("/courseDetail/" + comment.courseId)}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsCourse;
