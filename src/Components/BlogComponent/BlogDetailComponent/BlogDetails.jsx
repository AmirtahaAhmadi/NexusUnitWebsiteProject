import React from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { NewsBlogDetail } from "../../../core/Interceptor/Services/BlogDetailsServices/get";
import photo2 from "../../../assets/Rectangle 34.png";
import eyes from "../../../assets/eye.png";
import calender from "../../../assets/calendar-2.png";
import face from "../../../assets/Rectangle 16.png";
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
  addNewsDissLike,
  addCommentLike,
  addReplyComment,
} from "../../../core/Interceptor/Services/BlogDetailsServices/post";
import Disslike from "../../../icons/Dislike";
import Like1 from "../../../icons/Like";
import Hearts from "../../../icons/Hearts";

const CoursesPage = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [isLoadingid, setIsLoadingid] = useState(false);
  const [userInfo, setUserInfo] = useState({});
  const [BlogDetails, setBlogDetails] = useState([]);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [BlogComment, setBlogComment] = useState([]);
  const [isLoadingComment, setisLoadingComment] = useState(false);

  // لایک/دیسلایک خبر
  const [newsLikeCount, setNewsLikeCount] = useState(0);
  const [newsDissLikeCount, setNewsDissLikeCount] = useState(0);
  const [newsLikeStatus, setNewsLikeStatus] = useState(null); // "like" | "disslike" | null
  const [isLikeLoading, setIsLikeLoading] = useState(false);

  // ریپلی
  const [activeReplyId, setActiveReplyId] = useState(null); // id کامنتی که فرم ریپلی باز است

  const { id } = useParams();

  const dateToLocal = (a) => {
    const d = new Date(a);
    return d.toLocaleDateString("fa-IR");
  };

  const validationSchema = Yup.object({
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const replyValidationSchema = Yup.object({
    describe: Yup.string().required("متن پاسخ الزامی است"),
  });

  const initialValues = { describe: "" };

  const fetchUserInfo = async () => {
    setIsLoadingid(true);
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingid(false);
    }
  };

  const fetchDetail = async (Id) => {
    setIsLoadingDetail(true);
    try {
      const response = await NewsBlogDetail({ Id: Id });
      const newsItem = response.data.news.find((item) => item.id === Id);
      setBlogDetails(newsItem);
      setNewsLikeCount(newsItem?.currentLikeCount || 0);
      setNewsDissLikeCount(newsItem?.currentDissLikeCount || 0);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingDetail(false);
    }
  };

  const fetchBlogComment = async (newsId) => {
    setisLoadingComment(true);
    try {
      const response = await NewsBlogDetail({ NewsId: newsId });
      setBlogComment(response.data.news);
    } catch (error) {
      console.error(error);
    } finally {
      setisLoadingComment(false);
    }
  };

  // لایک خبر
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
        if (newsLikeStatus === "disslike")
          setNewsDissLikeCount((prev) => prev - 1);
        setNewsLikeStatus("like");
      }
    } catch (error) {
      console.error("خطا در لایک:", error.response?.data);
    } finally {
      setIsLikeLoading(false);
    }
  };

  // دیسلایک خبر
  const handleNewsDissLike = async () => {
    if (isLikeLoading) return;
    setIsLikeLoading(true);
    try {
      await addNewsDissLike(id);
      if (newsLikeStatus === "disslike") {
        setNewsDissLikeCount((prev) => prev - 1);
        setNewsLikeStatus(null);
      } else {
        setNewsDissLikeCount((prev) => prev + 1);
        if (newsLikeStatus === "like") setNewsLikeCount((prev) => prev - 1);
        setNewsLikeStatus("disslike");
      }
    } catch (error) {
      console.error("خطا در دیسلایک:", error.response?.data);
    } finally {
      setIsLikeLoading(false);
    }
  };

  // لایک کامنت
  const handleCommentLike = async (commentId) => {
    try {
      await addCommentLike(commentId, "Like");
      setBlogComment((prev) =>
        prev.map((c) =>
          c.id === commentId
            ? { ...c, currentLikeCount: (c.currentLikeCount || 0) + 1 }
            : c,
        ),
      );
    } catch (error) {
      console.error("خطا در لایک کامنت:", error.response?.data);
    }
  };

  // ارسال کامنت اصلی
  const handleSubmitComment = async (values, { resetForm }) => {
    try {
<<<<<<< HEAD
      const response = await addComment(
        id,
        "",
        "",
        values.describe,
        userInfo.id,
      );
=======
      await addComment(id, "", "", values.describe, userInfo.id);
>>>>>>> feature/dashboard-MyComment
      const newComment = {
        id: Date.now().toString(),
        describe: values.describe,
        addUserFullName: userInfo.userName || "کاربر",
        currentLikeCount: 0,
        replies: [],
      };
      setBlogComment((prev) => [newComment, ...prev]);
      resetForm();
    } catch (error) {
      console.error("خطا:", error.response?.data);
    }
  };

<<<<<<< HEAD
=======
  // ارسال ریپلی
  const handleSubmitReply = async (commentId, values, { resetForm }) => {
    try {
      await addReplyComment(id, commentId, values.describe, userInfo.id);
      const newReply = {
        id: Date.now().toString(),
        describe: values.describe,
        addUserFullName: userInfo.userName || "کاربر",
        currentLikeCount: 0,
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

>>>>>>> feature/dashboard-MyComment
  useEffect(() => {
    fetchUserInfo();
  }, []);
  useEffect(() => {
    fetchDetail(id);
  }, [id]);
  useEffect(() => {
    fetchBlogComment(id);
  }, [id]);

  return (
    <>
      <div className="flex justify-center">
        <Navbar />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-20 pt-8 max-w-screen-2xl mx-auto">
        <Outlet />

        {!isLoadingDetail && BlogDetails ? (
          <>
            <div className="flex flex-col md:flex-row gap-8 mt-8 items-start justify-center">
              <div className="relative w-full md:w-1/2">
                <img
                  src={photo2}
                  alt=""
                  className="w-full h-auto rounded-2xl object-cover"
                />
<<<<<<< HEAD
                <div className="absolute flex items-center rounded-3xl right-4 top-4 bg-white py-2 px-3 gap-1">
=======
                <div className="absolute flex items-center rounded-3xl right-3 top-3 bg-white py-2 px-3 gap-1">
>>>>>>> feature/dashboard-MyComment
                  <div className="w-6 select-none">
                    <Hearts />
                  </div>
                  <div className="text-khoshRed">12</div>
                </div>
              </div>

              <div className="flex flex-col gap-4 w-full md:w-1/2">
<<<<<<< HEAD
                <h2 className="text-2xl sm:text-3xl xl:text-[32px] font-bold dark:text-white-400">
                  {BlogDetails.title}
                </h2>
                <p className="text-base text-gray-600 dark:text-white-300">
=======
                <h2 className="text-2xl sm:text-3xl font-bold">
                  {BlogDetails.title}
                </h2>
                <p className="text-base text-gray-600">
>>>>>>> feature/dashboard-MyComment
                  {BlogDetails.describe}
                </p>

                <div className="flex justify-between items-center flex-wrap gap-4 mt-2">
                  <div className="flex gap-4 flex-wrap">
                    <div className="flex items-center gap-1">
                      <img src={eyes} alt="" className="w-4 h-4" />
<<<<<<< HEAD
                      <span className="text-custom-blue-1 text-sm">
=======
                      <span className="text-sm text-custom-blue-1">
>>>>>>> feature/dashboard-MyComment
                        {BlogDetails.currentView} بازدید
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <img src={calender} alt="" className="w-4 h-4" />
<<<<<<< HEAD
                      <span className="text-custom-blue-2 text-sm">
=======
                      <span className="text-sm text-custom-blue-2">
>>>>>>> feature/dashboard-MyComment
                        {dateToLocal(BlogDetails.insertDate)}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shadow-[0px_0px_50px_0px_#0000000D] rounded-2xl px-3 py-2 dark:bg-custom-gray-6">
                    <img src={face} alt="" className="w-10 h-10 rounded-xl" />
<<<<<<< HEAD
                    <Link
                      to={`/teacherDetail/${BlogDetails.addUserId}`}
                      className="text-BigText dark:text-AsatidBartar text-[16px] font-bold"
                    >
                      {BlogDetails.addUserFullName}
                    </Link>
=======
                    <span className="font-bold text-sm">
                      {BlogDetails.addUserFullName}
                    </span>
>>>>>>> feature/dashboard-MyComment
                  </div>
                </div>
              </div>
            </div>

<<<<<<< HEAD
            <div className="flex justify-center mt-10">
              <div className="w-full max-w-4xl flex flex-col gap-6">
                <h1 className="text-BigText text-2xl font-bold dark:text-white-400">
                  چگونه اموزش ببینیم ؟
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
                  <div className="flex gap-3">
                    <div className="flex items-center gap-1.5 bg-[#eceff1] rounded-[50px] px-4 py-2">
                      <Like1 />
                      <span>{BlogDetails.currentLikeCount}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#eceff1] rounded-[50px] px-4 py-2">
                      <Disslike />
                      <span>{BlogDetails.currentDissLikeCount}</span>
                    </div>
                  </div>
=======
            {/* متن بلاگ */}
            <div className="mt-10 flex flex-col gap-4">
              <h1 className="text-xl font-bold">چگونه اموزش ببینیم ؟</h1>
              <p className="text-base text-gray-600 leading-8">
                فرض کنید شما در حال خواندن یک کتاب هستید، در صفحه 30 یک چیزی را
                متوجه نشدین...
              </p>
              <p className="text-base text-gray-600 leading-8">
                افزایش انرژی: کافئین به‌عنوان یک محرک عصبی عمل می‌کند...
              </p>
            </div>

            {/* ویدیو */}
            <div className="mt-8 w-full flex justify-center">
              <img
                src={vidio}
                alt=""
                className="w-full max-w-3xl rounded-3xl"
              />
            </div>

            {/* متن پایانی */}
            <div className="mt-6 flex flex-col gap-3">
              <p className="text-base text-gray-600 leading-8">
                مثال برای آموزش از روی کتاب بود ولی برای ویدئو یا پادکست هم صدق
                میکند.
              </p>
              <p className="text-base text-gray-600">
                امیدوارم مقاله مفیدی برای شما واقع بوده باشه.
              </p>
            </div>

            {/* اشتراک گذاری */}
            <div className="mt-6 flex justify-between items-center bg-white rounded-2xl px-6 py-4 shadow-sm">
              <div className="flex items-center gap-2">
                <img src={share} alt="" className="h-5 w-5" />
                <span className="font-bold text-base">اشتراک گذاری</span>
              </div>
              <div className="flex gap-4">
                <img src={faceBook} alt="" />
                <img src={toueter} alt="" />
                <img src={instagram} alt="" />
              </div>
            </div>

            {/* امتیاز و لایک/دیسلایک خبر */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4 flex-wrap">
                <img src={star} alt="" className="h-6" />
                <span className="text-sm">
                  امتیاز {BlogDetails.currentView} نفر
                </span>
                <button className="px-4 py-2 rounded-full text-xs text-white bg-BlueForSomeicons">
                  ثبت دیدگاه
                </button>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm">آیا از این مقاله راضی بودید؟</span>
                <div className="flex gap-3">
                  {/* دکمه لایک */}
                  <button
                    onClick={handleNewsLike}
                    disabled={isLikeLoading}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 transition-colors duration-200 ${
                      newsLikeStatus === "like"
                        ? "bg-green-100 text-green-600"
                        : "bg-[#eceff1] text-gray-600"
                    }`}
                  >
                    <Like1 />
                    <span>{newsLikeCount}</span>
                  </button>
                  {/* دکمه دیسلایک */}
                  <button
                    onClick={handleNewsDissLike}
                    disabled={isLikeLoading}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 transition-colors duration-200 ${
                      newsLikeStatus === "disslike"
                        ? "bg-red-100 text-red-500"
                        : "bg-[#eceff1] text-gray-600"
                    }`}
                  >
                    <Disslike />
                    <span>{newsDissLikeCount}</span>
                  </button>
>>>>>>> feature/dashboard-MyComment
                </div>
              </div>
            </div>

<<<<<<< HEAD
            <div className="flex justify-center mt-10 mb-10">
              <div className="w-full max-w-4xl shadow-[0px_0px_50px_0px_#0000000D] rounded-3xl p-6 flex flex-col gap-6">
                <h2 className="font-bold text-2xl text-center dark:text-white-400">
=======
            {/* بخش کامنت‌ها */}
            <div className="mt-10 mb-10">
              <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col gap-6">
                <h2 className="font-bold text-2xl text-center">
>>>>>>> feature/dashboard-MyComment
                  نظر کاربران درباره این مقاله
                </h2>

                {/* فرم کامنت اصلی */}
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmitComment}
                >
                  <Form className="flex flex-col gap-4">
                    <Field
                      as="textarea"
                      name="describe"
                      placeholder="متن کامنت"
                      className="w-full h-25 text-[16px] rounded-[10px] resize-none dark:bg-custom-gray-6 outline-0 border-2 border-[#cfd8dc] text-gray-400 p-3"
                    />
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="text-red-700"
                    />
<<<<<<< HEAD
=======
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="text-red-600 text-sm"
                    />
>>>>>>> feature/dashboard-MyComment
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

                {/* لیست کامنت‌ها */}
                <div className="flex flex-col gap-5">
                  {isLoadingComment ? (
                    <p className="text-green-400 text-center">
                      درحال فراخوانی دیتا
                    </p>
                  ) : (
                    <>
                      {BlogComment.slice(0, visibleCount).map((comment) => (
                        <div
                          key={comment.id}
                          className="flex flex-col gap-2 border-b pb-4"
                        >
<<<<<<< HEAD
                          <div className="flex justify-between items-center flex-wrap gap-2">
=======
                          {/* هدر کامنت */}
                          <div className="flex justify-between items-center">
>>>>>>> feature/dashboard-MyComment
                            <div className="flex items-center gap-3">
                              <img
                                src={face2}
                                alt=""
                                className="w-10 h-10 rounded-full"
                              />
<<<<<<< HEAD
                              <span className="text-black dark:text-white-400">
                                {comment.addUserFullName}
                              </span>
                            </div>
                            <span className="text-Text dark:text-white-400 text-sm">
                              2 روز پیش
                            </span>
                          </div>
                          <p className="text-Text dark:text-shadow-custom-blue-3-dark text-sm leading-7">
                            {comment.describe}
                          </p>
                          <div className="flex gap-4">
                            <div className="flex items-center gap-1">
                              <span className="text-custom-red-1 text-[16px]">
                                {comment.currentLikeCount}
                              </span>
                              <img src={hart} alt="" className="w-4 h-4" />
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer">
                              <span className="text-Text text-[16px] dark:text-white-400">
=======
                              <span className="font-medium">
                                {comment.addUserFullName}
                              </span>
                            </div>
                            <span className="text-sm text-gray-400">
                              2 روز پیش
                            </span>
                          </div>

                          {/* متن کامنت */}
                          <p className="text-gray-600 text-sm leading-7">
                            {comment.describe}
                          </p>

                          {/* اکشن‌های کامنت */}
                          <div className="flex gap-4">
                            {/* لایک کامنت */}
                            <button
                              onClick={() => handleCommentLike(comment.id)}
                              className="flex items-center gap-1 hover:opacity-75 transition-opacity"
                            >
                              <span className="text-red-400 text-sm">
                                {comment.currentLikeCount}
                              </span>
                              <img src={hart} alt="" className="w-4 h-4" />
                            </button>

                            {/* دکمه پاسخ */}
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
                              <span className="text-sm text-gray-500">
>>>>>>> feature/dashboard-MyComment
                                پاسخ
                              </span>
                              <img src={message} alt="" className="w-4 h-4" />
                            </button>
                          </div>

                          {/* ریپلی‌های موجود */}
                          {comment.replies && comment.replies.length > 0 && (
                            <div className="mr-8 flex flex-col gap-3 mt-2">
                              {comment.replies.map((reply) => (
                                <div
                                  key={reply.id}
                                  className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1"
                                >
                                  <div className="flex items-center gap-2">
                                    <img
                                      src={face2}
                                      alt=""
                                      className="w-7 h-7 rounded-full"
                                    />
                                    <span className="font-medium text-sm">
                                      {reply.addUserFullName}
                                    </span>
                                  </div>
                                  <p className="text-gray-600 text-sm leading-6 pr-9">
                                    {reply.describe}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* فرم ریپلی */}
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
                                    as="textarea"
                                    name="describe"
                                    placeholder="پاسخ خود را بنویسید..."
                                    className="w-full h-20 rounded-xl outline-none resize-none border-2 border-[#cfd8dc] text-gray-400 p-3 text-sm"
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
        ) : (
          <p className="text-center mt-10">دیتایی برای نمایش وجود ندارد.</p>
        )}
      </div>

      <Footer />
    </>
  );
};

<<<<<<< HEAD
export default CoursesPage;
=======
export default blogdetail;
>>>>>>> feature/dashboard-MyComment
