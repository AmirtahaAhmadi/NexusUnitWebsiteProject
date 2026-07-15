import React, { useEffect, useState } from "react";
import { getMyCoursesComments } from "../../../../core/Interceptor/Services/DashboardServices/get";
import { useNavigate } from "react-router-dom";
import vidible from "../../../../assets/eye.png";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import { putUpdateCourseComment } from "../../../../core/Interceptor/Services/CoursesPageServices/put";
import { ClipLoader } from "react-spinners";

const CommentsCourse = ({ userInfo }) => {
  const [editingComment, setEditingComment] = useState(null);

  const updateValidationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("متن کامنت الزامی است"),
  });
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
      console.log(response.data.myCommentsDtos);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const StatusBadge = ({ accept }) => (
    <span
      className={`text-[10px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${accept
          ? "text-green-500 bg-green-50 dark:bg-green-900/30"
          : "text-orange-400 bg-orange-50 dark:bg-orange-900/30"
        }`}
    >
      {accept ? "تایید شده" : "در انتظار تایید"}
    </span>
  );

  if (isLoading) return <div className='w-full flex justify-center items-center'>
    <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
  </div>;

  const handleUpdateComment = async (values, { setSubmitting }) => {
    try {
      await putUpdateCourseComment(
        editingComment.id,
        editingComment.courseId,
        values.title,
        values.describe,
      );
      setComments((prev) =>
        prev.map((c) =>
          c.id === editingComment.id
            ? { ...c, title: values.title, describe: values.describe }
            : c,
        ),
      );
      setEditingComment(null);
    } catch (error) {
      console.error("خطا در ویرایش:", error.response?.data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full text-gray-900 dark:text-gray-200">
      {editingComment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setEditingComment(null)}
        >
          <div
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-[92%] max-w-md p-4 flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-bold text-[#263238]">
                ویرایش نظر
              </h2>
              <button
                onClick={() => setEditingComment(null)}
                className="text-[#90A4AE] hover:text-[#455A64] transition-colors text-lg leading-none"
              >
                ✕
              </button>
            </div>

            <Formik
              initialValues={{
                title: editingComment.title || "",
                describe: editingComment.describe || "",
              }}
              validationSchema={updateValidationSchema}
              onSubmit={handleUpdateComment}
            >
              {({ isSubmitting }) => (
                <Form className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[12px] font-semibold text-[#607D8B] dark:text-gray-400">
                      عنوان
                    </label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="عنوان نظر..."
                      className="w-full text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] dark:border-gray-700 focus:border-[#2196F3] text-[#455A64] dark:text-gray-200 px-3 py-2 bg-[#F5F7F8] dark:bg-gray-800 transition-colors"
                    />
                    <ErrorMessage
                      name="title"
                      component="span"
                      className="text-red-500 text-[11px] pr-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[12px] font-semibold text-[#607D8B] dark:text-gray-400">
                      متن نظر
                    </label>
                    <Field
                      as="textarea"
                      name="describe"
                      placeholder="نظر خود را بنویسید..."
                      className="w-full text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] dark:border-gray-700 focus:border-[#2196F3] text-[#455A64] dark:text-gray-200 px-3 py-2 bg-[#F5F7F8] dark:bg-gray-800 transition-colors"
                    />
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="text-red-500 text-[11px] pr-1"
                    />
                  </div>

                  <div className="flex gap-2 justify-end mt-1">
                    <button
                      type="button"
                      onClick={() => setEditingComment(null)}
                      className="px-4 py-1.5 text-[12px] text-[#607D8B] bg-[#ECEFF1] rounded-full hover:bg-[#CFD8DC] transition-colors"
                    >
                      انصراف
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-1.5 text-[12px] font-semibold text-white bg-[#2196F3] rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
                    >
                      {isSubmitting ? "در حال ارسال..." : "ذخیره تغییرات"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}

      <div className="hidden md:block overflow-x-auto rounded-2xl shadow-sm">
        <table className="w-full text-sm text-center text-gray-500 dark:text-gray-400 dark:text-gray-300">
          <thead className="text-[14px] text-gray-700 dark:text-gray-300 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 dark:bg-gray-900">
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
                <td colSpan={6} className="text-center text-gray-400 py-8">
                  هیچ دیدگاهی ثبت نشده است.
                </td>
              </tr>
            ) : (
              comments.map((comment) => (
                <tr
                  key={comment.id}
                  className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300 dark:text-gray-300">{comment.userId}</td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300 dark:text-gray-300">{comment.title || "—"}</td>
                  <td className="px-6 py-4 max-w-[200px] truncate">
                    {comment.describe}
                  </td>
                  <td className="px-6 py-4 text-gray-400 text-xs">
                    {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
                  </td>
                  <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                    <StatusBadge accept={comment.accept} />{" "}
                  </td>
                  <td className="px-6 py-4 flex flex-wrap gap-2.5">
                    <img
                      src={vidible}
                      alt="view"
                      className="cursor-pointer w-5 h-5 mx-auto"
                      onClick={() =>
                        navigate("/courseDetails/" + comment.courseId)
                      }
                    />
                    <div
                      onClick={() => setEditingComment(comment)}
                      className="flex items-center gap-1 cursor-pointer hover:opacity-70 transition-opacity"
                    >
                      <span className="text-[12px]">✏️</span>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile cards — optimized for 320px */}
      <div className="flex flex-col gap-2 md:hidden px-1">
        {comments.length === 0 ? (
          <p className="text-center mt-4 text-gray-400 text-[13px]">
            هیچ دیدگاهی ثبت نشده است.
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-3 flex flex-col gap-2 text-right"
            >
              <div className="flex justify-between items-center gap-1 flex-wrap">
                <span className="text-[10px] text-gray-400">
                  {new Date(comment.inserDate).toLocaleDateString("fa-IR")}
                </span>
                <span className="text-[12px] font-semibold text-gray-700 dark:text-gray-300 truncate max-w-[160px]">
                  کاربر: {comment.userId}
                </span>
              </div>
              <p className="text-[12px] text-gray-500 dark:text-gray-400 font-medium truncate">
                {comment.title || "بدون عنوان"}
              </p>
              <p className="text-[12px] text-gray-600 dark:text-gray-400 line-clamp-2 leading-5">
                {comment.describe}
              </p>
              <div className="flex justify-between items-center mt-1">
                <StatusBadge accept={comment.accept} />{" "}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      navigate("/courseDetails/" + comment.courseId)
                    }
                    className="flex items-center gap-1 text-[11px] text-blue-500 bg-blue-50 dark:bg-blue-900/30 rounded-lg px-3 py-1.5 active:opacity-70"
                  >
                    <img src={vidible} alt="view" className="w-3.5 h-3.5" />
                    مشاهده
                  </button>
                  <button
                    onClick={() => setEditingComment(comment)}
                    className="flex items-center gap-1 text-[11px] text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-1.5 active:opacity-70"
                  >
                    <span className="text-[11px]">✏️</span>
                    ویرایش
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsCourse;
