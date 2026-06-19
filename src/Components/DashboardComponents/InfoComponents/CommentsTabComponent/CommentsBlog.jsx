import React, { useEffect, useState } from "react";
import { getMyNewsComments } from "../../../../core/Interceptor/Services/DashboardServices/get";
import vidible from "../../../../assets/eye.png";
import delet from "../../../../assets/icons8-delete-30.png";
import { useNavigate } from "react-router-dom";

const CommentsBlog = ({ userInfo }) => {
  const navigate = useNavigate();
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = (id) => {
    setComments((prev) => prev.filter((comment) => comment.id !== id));
  };

  const fetchComments = async () => {
    setIsLoading(true);
    try {
      const response = await getMyNewsComments();
      const data = response.data?.myNewsCommetDtos ?? [];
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
    <div className="flex flex-col gap-2 w-full">
      {/* جدول — فقط md به بالا */}
      <div className="hidden md:block">
        <div className="grid grid-cols-5 text-center bg-gray-100 rounded-xl px-4 py-3">
          <h2 className="text-custom-gray-1 text-[16px] font-semibold">
            کاربر
          </h2>
          <h2 className="text-custom-gray-1 text-[16px] font-semibold">
            عنوان دیدگاه
          </h2>
          <h2 className="text-custom-gray-1 text-[16px] font-semibold">
            متن خبر
          </h2>
          <h2 className="text-custom-gray-1 text-[16px] font-semibold">
            تاریخ
          </h2>
          <h2 className="text-custom-gray-1 text-[16px] font-semibold">
            عملیات
          </h2>
        </div>

        {comments.length === 0 ? (
          <p className="text-center mt-4">هیچ دیدگاهی ثبت نشده است.</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="grid grid-cols-5 text-center items-center px-4 py-3 rounded-xl shadow-sm bg-white mt-2"
            >
              <p className="text-gray-600">{comment.userId}</p>
              <p className="text-gray-600">{comment.title || "—"}</p>
              <p className="text-gray-600 truncate">{comment.describe}</p>
              <span className="text-sm text-gray-400">
                {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
              </span>
              <div className="flex justify-center items-center gap-3">
                <img
                  src={vidible}
                  alt="view"
                  className="cursor-pointer"
                  onClick={() => navigate("/blogDetail/" + comment.newsId)}
                />
                <img
                  src={delet}
                  alt="delete"
                  className="cursor-pointer"
                  onClick={() => handleDelete(comment.id)}
                />
              </div>
            </div>
          ))
        )}
      </div>

      {/* کارت — زیر md */}
      <div className="flex flex-col gap-3 md:hidden">
        {comments.length === 0 ? (
          <p className="text-center mt-4">هیچ دیدگاهی ثبت نشده است.</p>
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
              <div className="flex justify-end gap-4 mt-1">
                <img
                  src={vidible}
                  alt="view"
                  className="cursor-pointer w-5 h-5"
                  onClick={() => navigate("/blogDetail/" + comment.newsId)}
                />
                <img
                  src={delet}
                  alt="delete"
                  className="cursor-pointer w-5 h-5"
                  onClick={() => handleDelete(comment.id)}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsBlog;
