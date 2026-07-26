import React from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  NewsBlogDetail,
  GetNewsComments,
} from "../../../core/Interceptor/Services/BlogDetailsServices/get";
import photo2 from "../../../assets/Rectangle 34.png";
import eyes from "../../../assets/eye.png";
import calender from "../../../assets/calendar-2.png";
import face from "../../../assets/Unsplash-Avatars_0005s_0017_harps-joseph-tAvpDE7fXgY-unsplash(1).png";
import share from "../../../assets/share.png";
import vidio from "../../../assets/Frame.png";
import face2 from "../../../assets/Unsplash-Avatars_0005s_0017_harps-joseph-tAvpDE7fXgY-unsplash(1).png";
import hart from "../../../assets/heart.png";
import faceBook from "../../../assets/Social Medias.png";
import toueter from "../../../assets/Social Medias(1).png";
import message from "../../../assets/messages-2.png";
import instagram from "../../../assets/Social Medias(2).png";
import star from "../../../assets/Stars.png";
import Navbar from "../../Navbar";
import Footer from "../../Footer/Footer";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import { getUserProfileInfo } from "../../../core/Interceptor/Services/DashboardServices/get";
import {
  addComment,
  addNewsLike,
  addCommentLike,
  addCommentDissLike,
  addReplyComment,
  deleteCommentLike,
} from "../../../core/Interceptor/Services/BlogDetailsServices/post";
import Hearts from "../../../icons/Hearts";
import { Heart, ThumbsDown } from "lucide-react";
import ClipLoader from "react-spinners/ClipLoader";

const MIN_LOADER_MS = 4000;

const Blogdetail = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [userInfo, setUserInfo] = useState({});
  const [BlogDetails, setBlogDetails] = useState(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [detailTimedOut, setDetailTimedOut] = useState(false);
  const [BlogComment, setBlogComment] = useState([]);
  const [isLoadingComment, setisLoadingComment] = useState(false);
  const [newsLikeCount, setNewsLikeCount] = useState(0);
  const [newsLikeStatus, setNewsLikeStatus] = useState(null);
  const [isLikeLoading, setIsLikeLoading] = useState(false);
  const [activeReplyId, setActiveReplyId] = useState(null);

  const { id } = useParams();

  const dateToLocal = (a) => new Date(a).toLocaleDateString("fa-IR");

  const validationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const replyValidationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("متن پاسخ الزامی است"),
  });

  const initialValues = {
    title: "",
    describe: "",
  };
  const fetchUserInfo = async () => {
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchDetail = async (Id) => {
    setIsLoadingDetail(true);

    try {
      const response = await NewsBlogDetail(Id);

      console.log(response.data);

      setBlogDetails(response.data.detailsNewsDto);
      setBlogComment(response.data.commentDtos || []);
      setNewsLikeCount(response.data.detailsNewsDto.currentLikeCount || 0);
    } catch (error) {
      console.error(error);
      setBlogDetails(null);
    } finally {
      setIsLoadingDetail(false);
    }
  };
  const fetchBlogComment = async (newsId) => {
    setisLoadingComment(true);
    try {
      const response = await GetNewsComments({ NewsId: newsId });
      const comments =
        response.data?.comments ||
        response.data?.data ||
        (Array.isArray(response.data) ? response.data : []);
      setBlogComment(comments);
    } catch (error) {
      console.error(error);
      setBlogComment([]);
    } finally {
      setisLoadingComment(false);
    }
  };

  const handleNewsLike = async () => {
    if (isLikeLoading) return;
    setIsLikeLoading(true);
    try {
      await addNewsLike(id);
      if (newsLikeStatus === "like") {
        setNewsLikeCount((prev) => prev - 1);
        setNewsLikeStatus(null);
      } else {
        setNewsLikeCount((prev) => prev + 1);
        setNewsLikeStatus("like");
      }
    } catch (error) {
      console.error("خطا در لایک:", error.response?.data);
    } finally {
      setIsLikeLoading(false);
    }
  };

  const handleCommentLike = async (commentId, type) => {
    const isOptimistic = String(commentId).length === 13;
    if (isOptimistic) return;

    const comment = BlogComment.find((c) => c.id === commentId);

    if (type === "like") {
      const alreadyLiked = comment?.currentUserIsLike;
      setBlogComment((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? {
                ...c,
                likeCount: Math.max(
                  (c.likeCount || 0) + (alreadyLiked ? -1 : 1),
                  0,
                ),
                currentUserIsLike: !alreadyLiked,
              }
            : c,
        ),
      );
      try {
        if (alreadyLiked) {
          await deleteCommentLike(comment.currentUserLikeId);
        } else {
          await addCommentLike(commentId, "Like");
        }
      } catch (error) {
        const msg = error.response?.data?.message || "";
        if (msg.includes("قبلا ثبت شده")) return;
        setBlogComment((prev) =>
          prev.map((c) =>
            c.id === commentId
              ? {
                  ...c,
                  likeCount: Math.max(
                    (c.likeCount || 0) + (alreadyLiked ? 1 : -1),
                    0,
                  ),
                  currentUserIsLike: alreadyLiked,
                }
              : c,
          ),
        );
      }
    } else {
      const alreadyDissLiked = comment?.currentUserIsDissLike;
      setBlogComment((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? {
                ...c,
                dissLikeCount: Math.max(
                  (c.dissLikeCount || 0) + (alreadyDissLiked ? -1 : 1),
                  0,
                ),
                currentUserIsDissLike: !alreadyDissLiked,
              }
            : c,
        ),
      );
      try {
        await addCommentDissLike(commentId);
      } catch (error) {
        const msg = error.response?.data?.message || "";
        if (msg.includes("قبلا ثبت شده")) return;
        setBlogComment((prev) =>
          prev.map((c) =>
            c.id === commentId
              ? {
                  ...c,
                  dissLikeCount: Math.max(
                    (c.dissLikeCount || 0) + (alreadyDissLiked ? 1 : -1),
                    0,
                  ),
                  currentUserIsDissLike: alreadyDissLiked,
                }
              : c,
          ),
        );
      }
    }
  };

  const handleSubmitComment = async (values, { resetForm }) => {
    try {
      await addComment(id, "", values.title, values.describe, userInfo.id);

      await fetchBlogComment(id);

      resetForm();
    } catch (error) {
      console.error("خطا:", error.response?.data);
    }
  };

  const handleSubmitReply = async (commentId, values, { resetForm }) => {
    try {
      await addReplyComment(
        id,
        commentId,
        values.title,
        values.describe,
        userInfo.id,
      );
      const newReply = {
        id: Date.now().toString(),
        title: values.title,
        describe: values.describe,
        addUserFullName: userInfo.userName || "کاربر",
        likeCount: 0,
      };
      setBlogComment((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? { ...c, replies: [...(c.replies || []), newReply] }
            : c,
        ),
      );
      resetForm();
      setActiveReplyId(null);
    } catch (error) {
      console.error("خطا در ارسال پاسخ:", error.response?.data);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);
  useEffect(() => {
    fetchDetail(id);
  }, [id]);
  useEffect(() => {
    fetchBlogComment(id);
  }, [id]);

  useEffect(() => {
    setDetailTimedOut(false);
    const timer = setTimeout(() => {
      setDetailTimedOut(true);
    }, MIN_LOADER_MS);
    return () => clearTimeout(timer);
  }, [id]);

  const showLoader = !BlogDetails && (isLoadingDetail || !detailTimedOut);
  const showNoData = !BlogDetails && !isLoadingDetail && detailTimedOut;

  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-20 pt-8 max-w-screen-2xl mx-auto">
        <Outlet />

        {showLoader ? (
          <div className="w-full flex justify-center items-center py-20">
            <ClipLoader
              className="border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!"
              size={50}
            />
          </div>
        ) : BlogDetails ? (
          <>
            <div className="flex flex-col md:flex-row gap-8 mt-8 items-start justify-center">
              <div className="relative w-full md:w-1/2">
                <img
                  src={BlogDetails.currentImageAddress || photo2}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = photo2;
                  }}
                  className="w-full h-auto rounded-2xl object-cover"
                />
                {/* <div className="absolute flex items-center rounded-3xl right-4 top-4 bg-white py-2 px-3 gap-1">
                  <div className="w-6 select-none">
                    <Hearts />
                  </div>
                  <div className="text-khoshRed">12</div>
                </div> */}
              </div>
              <div className="flex flex-col gap-4 w-full md:w-1/2">
                <h2 className="text-2xl sm:text-3xl xl:text-[32px] font-bold dark:text-white-400">
                  {BlogDetails.title}
                </h2>
                <div
                  className="
    editor-content
    text-gray-700
    dark:text-gray-200
    leading-8

    [&_h1]:text-4xl
    [&_h1]:font-bold
    [&_h1]:mt-8
    [&_h1]:mb-4

    [&_h2]:text-3xl
    [&_h2]:font-bold
    [&_h2]:mt-7
    [&_h2]:mb-3

    [&_h3]:text-2xl
    [&_h3]:font-bold
    [&_h3]:mt-6
    [&_h3]:mb-3

    [&_h4]:text-xl
    [&_h4]:font-semibold
    [&_h4]:mt-5
    [&_h4]:mb-2

    [&_h5]:text-lg
    [&_h5]:font-semibold

    [&_h6]:text-base
    [&_h6]:font-semibold

    [&_p]:my-4
    [&_p]:leading-8

    [&_strong]:font-bold
    [&_em]:italic
    [&_mark]:bg-yellow-200

    [&_a]:text-blue-600
    [&_a]:underline
    [&_a:hover]:text-blue-800

    [&_ul]:list-disc
    [&_ul]:pr-7
    [&_ul]:my-4

    [&_ol]:list-decimal
    [&_ol]:pr-7
    [&_ol]:my-4

    [&_li]:mb-2
    [&_li]:leading-8

    [&_blockquote]:border-r-4
    [&_blockquote]:border-blue-500
    [&_blockquote]:bg-gray-50
    dark:[&_blockquote]:bg-custom-gray-6
    [&_blockquote]:pr-4
    [&_blockquote]:py-3
    [&_blockquote]:italic
    [&_blockquote]:rounded-lg
    [&_blockquote]:my-6

    [&_pre]:bg-gray-900
    [&_pre]:text-white
    [&_pre]:rounded-xl
    [&_pre]:p-4
    [&_pre]:overflow-x-auto
    [&_pre]:my-5

    [&_code]:bg-gray-100
    dark:[&_code]:bg-custom-gray-6
    [&_code]:px-1.5
    [&_code]:py-0.5
    [&_code]:rounded

    [&_table]:w-full
    [&_table]:border-collapse
    [&_table]:my-6

    [&_th]:border
    [&_th]:p-3
    [&_th]:bg-gray-100
    dark:[&_th]:bg-custom-gray-6
    [&_th]:font-bold

    [&_td]:border
    [&_td]:p-3

    [&_img]:rounded-xl
    [&_img]:w-full
    [&_img]:my-6

    [&_hr]:my-8
    [&_hr]:border-gray-300

    [&_.cdx-warning]:bg-yellow-50
    [&_.cdx-warning]:border
    [&_.cdx-warning]:border-yellow-300
    [&_.cdx-warning]:rounded-xl
    [&_.cdx-warning]:p-4

    [&_.cdx-checklist]:my-4
    [&_.cdx-checklist__item]:flex
    [&_.cdx-checklist__item]:gap-2
    [&_.cdx-checklist__item]:mb-2
  "
                  dangerouslySetInnerHTML={{
                    __html: BlogDetails.describe || "",
                  }}
                />
                <div className="flex justify-between items-center flex-wrap gap-4 mt-2">
                  <div className="flex gap-4 flex-wrap">
                    <div className="flex items-center gap-1">
                      <img src={eyes} alt="" className="w-4 h-4" />
                      <span className="text-custom-blue-1 text-sm">
                        {BlogDetails.currentView} بازدید
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <img src={calender} alt="" className="w-4 h-4" />
                      <span className="text-custom-blue-2 text-sm">
                        {dateToLocal(BlogDetails.insertDate)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shadow-[0px_0px_50px_0px_#0000000D] rounded-2xl px-3 py-2 dark:bg-custom-gray-6">
                    <img src={face} alt="" className="w-10 h-10 rounded-xl" />
                    <Link
                      to={`/teacherDetail/${BlogDetails.addUserId}`}
                      className="text-BigText dark:text-AsatidBartar text-[16px] font-bold"
                    >
                      {BlogDetails.addUserFullName}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-10">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <h1 className="text-BigText text-2xl font-bold dark:text-white-400">
                  چگونه اموزش ببینیم ؟filteredCourseLevel
                </h1>
                <p className="text-Text text-[16px] leading-8 dark:text-white-300">
                  فرض کنید شما در حال خواندن یک کتاب هستید، در صفحه 30 یک چیزی
                  را متوجه نشدین...
                </p>
                <p className="text-Text text-[16px] leading-8 dark:text-white-300">
                  افزایش انرژی: کافئین به‌عنوان یک محرک عصبی عمل می‌کند...
                </p>
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <div className="w-full max-w-4xl rounded-3xl overflow-hidden">
                <img src={vidio} alt="" className="w-full" />
              </div>
            </div>

            <div className="flex justify-center mt-8">
              <div className="w-full max-w-4xl flex flex-col gap-4">
                <p className="text-Text text-[16px] dark:text-white-400">
                  مثال برای آموزش از روی کتاب بود ولی برای ویدئو یا پادکست هم
                  صدق میکند.
                </p>
                <p className="text-Text text-[16px] dark:text-white-200">
                  امیدوارم مقاله مفیدی برای شما واقع بوده باشه.
                </p>
              </div>
            </div>

            <div className="flex justify-center mt-6">
              <div className="w-full max-w-4xl flex justify-between items-center bg-white-400 dark:bg-custom-gray-1 rounded-2xl px-6 py-4 flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <img src={share} alt="" className="h-5 w-5" />
                  <span className="font-bold text-Text text-[16px]">
                    اشتراک گذاری
                  </span>
                </div>
                <div className="flex gap-4">
                  <img src={faceBook} alt="" />
                  <img src={toueter} alt="" />
                  <img src={instagram} alt="" />
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-6">
              <div className="w-full max-w-4xl flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <img src={star} alt="" className="h-6" />
                  <span className="text-BigText text-[16px] font-medium dark:text-white-400">
                    امتیاز {BlogDetails.currentView} نفر
                  </span>
                  <button className="px-4 py-2 rounded-[80px] text-[12px] text-white-100 bg-BlueForSomeicons">
                    ثبت دیدگاه
                  </button>
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="font-medium text-[16px] text-Text dark:text-white-400">
                    آیا از این مقاله راضی بودید؟
                  </span>
                  <button
                    onClick={handleNewsLike}
                    disabled={isLikeLoading}
                    className={`flex items-center gap-1.5 rounded-[50px] px-4 py-2 transition-colors duration-200 ${newsLikeStatus === "like" ? "bg-green-100 text-green-600" : "bg-[#eceff1] text-gray-600"}`}
                  >
                    <Heart
                      className={`w-5 h-5 transition-all duration-200 ${
                        newsLikeStatus === "like"
                          ? "fill-red-500 text-red-500"
                          : "fill-transparent text-gray-400"
                      }`}
                    />
                    <span>{newsLikeCount}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-center mt-10 mb-10">
              <div className="w-full max-w-4xl shadow-[0px_0px_50px_0px_#0000000D] rounded-3xl p-6 flex flex-col gap-6">
                <h2 className="font-bold text-2xl text-center dark:text-white-400">
                  نظر کاربران درباره این مقاله
                </h2>

                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmitComment}
                >
                  <Form className="flex flex-col gap-4">
                    <Field
                      type="text"
                      name="title"
                      placeholder="عنوان دیدگاه"
                      className="w-full rounded-[10px] border-2 border-white-700 p-3 outline-none text-custom-gray-1 dark:text-white-400 dark:bg-custom-gray-6"
                    />

                    <ErrorMessage
                      name="title"
                      component="span"
                      className="text-red-700"
                    />
                    <Field
                      as="textarea"
                      name="describe"
                      placeholder="متن کامنت"
                      className="w-full h-25 text-[16px] rounded-[10px] resize-none dark:bg-custom-gray-6 outline-0 border-2 border-white-700 text-gray-400 p-3"
                    />
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="text-red-700"
                    />
                    <div className="flex justify-center">
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-[80px] text-[12px] text-white-100 bg-BlueForSomeicons"
                      >
                        ارسال
                      </button>
                    </div>
                  </Form>
                </Formik>

                <div className="flex flex-col gap-5">
                  {isLoadingComment ? (
                    <p className="text-green-400 text-center">
                      درحال فراخوانی دیتا
                    </p>
                  ) : BlogComment.length === 0 ? (
                    <p className="text-center text-gray-400">
                      هنوز نظری ثبت نشده است.
                    </p>
                  ) : (
                    <>
                      {BlogComment.slice(0, visibleCount).map((comment) => (
                        <div
                          key={comment.id}
                          className="flex flex-col gap-2 border-b pb-4"
                        >
                          <div className="flex justify-between items-center flex-wrap gap-2">
                            <div className="flex items-center gap-3">
                              <img
                                src={face2}
                                alt=""
                                className="w-10 h-10 rounded-full"
                              />
                              <span className="text-black dark:text-white-400">
                                {comment.userFullName ||
                                  comment.addUserFullName}
                              </span>
                            </div>
                            <span className="text-Text dark:text-white-400 text-sm">
                              {comment.inserDate
                                ? dateToLocal(comment.inserDate)
                                : "2 روز پیش"}
                            </span>
                          </div>

                          {comment.title && (
                            <h3 className="font-bold text-lg dark:text-white-400">
                              {comment.title}
                            </h3>
                          )}

                          <p className="text-Text dark:text-shadow-custom-blue-3-dark text-sm leading-7">
                            {comment.describe}
                          </p>
                          <div className="flex gap-4">
                            <button
                              onClick={() =>
                                handleCommentLike(comment.id, "like")
                              }
                              className={`flex items-center gap-1 transition-opacity ${comment.currentUserIsLike ? "opacity-50" : "hover:opacity-75"}`}
                            >
                              <span className="text-custom-red-1 text-[16px]">
                                {comment.likeCount || 0}
                              </span>
                              <Heart
                                className={`w-5 h-5 transition-all ${
                                  comment.currentUserIsLike
                                    ? "fill-red-500 text-red-500"
                                    : "fill-transparent text-red-500"
                                }`}
                              />{" "}
                            </button>
                            <button
                              onClick={() =>
                                handleCommentLike(comment.id, "dislike")
                              }
                              className={`flex items-center gap-1 transition-opacity ${comment.currentUserIsDissLike ? "opacity-50" : "hover:opacity-75"}`}
                            >
                              <span className="text-Text text-[16px]">
                                {comment.dissLikeCount || 0}
                              </span>
                              <span className="text-[14px]">
                                <ThumbsDown
                                  className={`w-5 h-5 transition-all ${
                                    comment.currentUserIsDissLike
                                      ? "fill-red-500 text-red-500"
                                      : "fill-transparent text-red-500"
                                  }`}
                                />{" "}
                              </span>
                            </button>
                            <button
                              onClick={() =>
                                setActiveReplyId(
                                  activeReplyId === comment.id
                                    ? null
                                    : comment.id,
                                )
                              }
                              className="flex items-center gap-1 cursor-pointer hover:opacity-75 transition-opacity"
                            >
                              <span className="text-Text text-[16px] dark:text-white-400">
                                پاسخ
                              </span>
                              <img src={message} alt="" className="w-4 h-4" />
                            </button>
                          </div>

                          {comment.replies && comment.replies.length > 0 && (
                            <div className="mr-8 flex flex-col gap-3 mt-2">
                              {comment.replies.map((reply) => (
                                <div
                                  key={reply.id}
                                  className="bg-gray-50 dark:bg-custom-gray-6 rounded-xl p-3 flex flex-col gap-1"
                                >
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={face2}
                                      alt=""
                                      className="w-7 h-7 rounded-full"
                                    />
                                    <span className="font-medium text-sm dark:text-white-400">
                                      {reply.userFullName ||
                                        reply.addUserFullName}
                                    </span>
                                  </div>

                                  {reply.title && (
                                    <h4 className="font-bold text-sm pr-9 dark:text-white-400">
                                      {reply.title}
                                    </h4>
                                  )}

                                  <p className="text-gray-600 dark:text-white-300 text-sm leading-6 pr-9">
                                    {reply.describe}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {activeReplyId === comment.id && (
                            <div className="mr-8 mt-2">
                              <Formik
                                initialValues={initialValues}
                                validationSchema={replyValidationSchema}
                                onSubmit={(values, helpers) =>
                                  handleSubmitReply(comment.id, values, helpers)
                                }
                              >
                                <Form className="flex flex-col gap-2">
                                  <Field
                                    type="text"
                                    name="title"
                                    placeholder="عنوان پاسخ"
                                    className="w-full rounded-xl outline-none border-2 border-[#cfd8dc] dark:bg-custom-gray-6 text-gray-400 p-3 text-sm"
                                  />
                                  <ErrorMessage
                                    name="title"
                                    component="span"
                                    className="text-red-600 text-xs"
                                  />
                                  <Field
                                    as="textarea"
                                    name="describe"
                                    placeholder="پاسخ خود را بنویسید..."
                                    className="w-full h-20 rounded-xl outline-none resize-none border-2 border-[#cfd8dc] dark:bg-custom-gray-6 text-gray-400 p-3 text-sm"
                                  />
                                  <ErrorMessage
                                    name="describe"
                                    component="span"
                                    className="text-red-600 text-xs"
                                  />
                                  <div className="flex gap-2">
                                    <button
                                      type="submit"
                                      className="px-4 py-2 rounded-full text-xs text-white bg-BlueForSomeicons"
                                    >
                                      ارسال پاسخ
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setActiveReplyId(null)}
                                      className="px-4 py-2 rounded-full text-xs text-gray-500 bg-gray-100"
                                    >
                                      انصراف
                                    </button>
                                  </div>
                                </Form>
                              </Formik>
                            </div>
                          )}
                        </div>
                      ))}

                      {visibleCount < BlogComment.length && (
                        <div className="flex justify-center mt-2 mb-4">
                          <button
                            onClick={() => setVisibleCount(visibleCount + 3)}
                            className="px-6 py-2 rounded-[80px] text-[12px] text-white-100 bg-BlueForSomeicons"
                          >
                            نمایش بیشتر
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : showNoData ? (
          <p className="text-center mt-10">دیتایی دریافت نشد.</p>
        ) : null}
      </div>
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
};

export default Blogdetail;
