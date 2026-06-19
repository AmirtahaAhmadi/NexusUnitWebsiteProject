import React, { useEffect, useState } from "react";
import { getMyCoursesComments } from "../../../../core/Interceptor/Services/DashboardServices/get";

const CommentsCourse = ({ userInfo }) => {
   const dateToLocal = (a) => {
    const d = new Date(a);
    return d.toLocaleDateString("fa-IR");
  };
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchComments = async () => {
    setIsLoading(true);
    try {
      const response = await getMyCoursesComments();
      console.log("data =>", response.data.myCommentsDtos);
      const data = Array.isArray(response.data.myCommentsDtos)
        ? response.data.myCommentsDtos
        : (response.data?.data.myCommentsDtos ?? []);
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

  if (isLoading) return <p>در حال بارگذاری...</p>;

  return (
    <div className="flex flex-col gap-4">
      {comments.length === 0 ? (
        <p>هیچ دیدگاهی ثبت نشده است.</p>
      ) : (
        comments.map((comment) => (
          <div
            key={comment.id}
            className="p-4 rounded-2xl shadow-md flex flex-col gap-2"
          >
            <p className="text-gray-600">{comment.describe}</p>
            <span className="text-sm text-gray-400">
              {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
            </span>
          </div>
        ))
      )}
    </div>
  );
};

export default CommentsCourse;
