import React, { useEffect, useState, useRef } from "react";
import img from "../pictures/Rectangle 85.png";
import WebCam from "../icons/WebCam";
import CalendarTik from "../icons/CalendarTik";
import Adama from "../icons/Adama";
import Calendar2 from "../icons/Calendar2";
import TeacherKolah from "../icons/TeacherKolah";
import Hearts from "../icons/Hearts";
import Note from "../icons/Note";
import Clock from "../icons/Clock";
import ima from "../assets/Unsplash-Avatars_0005s_0007_emile-guillemot-vfijBqzoQE0-unsplash.png";
import likeCat from "../assets/heart.png";
import message from "../assets/messages-2.png";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import { useParams } from "react-router-dom";
import GetCourseByID from "../apiCore/GetCourseById";
import StarCreator from "../assets/StarCreator/StarCreator";
import DoreHayeMoshabeh from "../Components/DoreHayeMoshabeh";
import { getCourseWithPagination } from "../core/Interceptor/Services/LandingPageServices/get";
import { GetCommentsByID } from "../core/Interceptor/Services/GeCommentsById/GetCommentsByID";
import { ToRound } from "../assets/MakeRound/MakeRound";
import Navbar from "../Components/Navbar";
import Like1 from "../icons/Like";
import Disslike from "../icons/Dislike";
import { toast } from "react-toastify";

import { getUserProfileInfo } from "../core/Interceptor/Services/DashboardServices/get";
import {
  addCourseComment,
  addCommentLike,
  addCommentDissLike,
  addReplyComment,
} from "../core/Interceptor/Services/CoursesPageServices/postAddCourseFavorite";
import { putUpdateCourseComment } from "../core/Interceptor/Services/CoursesPageServices/put";

const ProductDetail = () => {
  const { id } = useParams();
  const dateToLocal = (a) => new Date(a).toLocaleDateString("fa-IR");
  const [userVotes, setUserVotes] = useState({});
  const [userInfo, setUserInfo] = useState({});
  const [course, setCourse] = useState([]);
  const [productDetailCategory, setProductDetailCategory] = useState([]);
  const [pos, setpos] = useState(15);
  const [DivWidth, setDivWith] = useState(65);
  const [online, setONline] = useState(0);
  const [similarCourses, setsimilarCourses] = useState([]);
  const [getComments, setGetComment] = useState([]);
  const [loadedComment, setloadedComment] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [similarLoaded, setsimilarLoaded] = useState(false);
  const [added, setadded] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const [editingComment, setEditingComment] = useState(null);

  const line = useRef();
  const firstWidth = useRef();
  const SecondWidth = useRef();
  const ThirdWidth = useRef();

  const validationSchema = Yup.object({
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const replyValidationSchema = Yup.object({
    reply: Yup.string().required("متن پاسخ الزامی است"),
  });

  const updateValidationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const fetchUserInfo = async () => {
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const fetchComments = () => {
    GetCommentsByID(id)
      .then((respond) => {
        console.log("کامنت اول:", respond.data[0]);
        setGetComment(respond.data);
        setloadedComment(true);
      })
      .catch((err) => console.error("error", err));
  };

  useEffect(() => {
    fetchComments();
  }, [id]);

  const handleSubmitComment = async (values, { resetForm }) => {
    if (!userInfo.id) {
      toast("   ابتدا لاگین کنید");
      return;
    }

    try {
      const newComment = {
        id: Date.now(),
        describe: values.describe,
        addUserFullName: userInfo.userName || "کاربر",
        likeCount: 0,
        dissLikeCount: 0,
        insertDate: new Date().toISOString(),
      };

      setGetComment((prev) => [newComment, ...prev]);
      await addCourseComment(id, values.describe, Number(userInfo.id));
      resetForm();
    } catch (error) {
      console.error("خطا:", error.response?.data);
      fetchComments();
    }
  };

  const handleUpdateComment = async (values, { setSubmitting }) => {
    console.log("commentId:", editingComment.id);
    console.log("courseId:", id);
    console.log("title:", values.title);
    console.log("describe:", values.describe);
    try {
      await putUpdateCourseComment(
        editingComment.id,
        id,
        values.title,
        values.describe,
      );
      setGetComment((prev) =>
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

  const handleLike = async (commentId) => {
    if (!userInfo.id) {
      toast("   ابتدا لاگین کنید");
      return;
    }

    const currentVote = userVotes[commentId];
    if (currentVote === "like") return;

    setGetComment((prev) =>
      prev.map((item) =>
        item.id === commentId
          ? {
              ...item,
              likeCount: (item.likeCount || 0) + 1,
              dissLikeCount:
                currentVote === "dislike"
                  ? Math.max((item.dissLikeCount || 0) - 1, 0)
                  : item.dissLikeCount,
            }
          : item,
      ),
    );

    setUserVotes((prev) => ({ ...prev, [commentId]: "like" }));

    try {
      await addCommentLike(commentId);
    } catch (error) {
      fetchComments();
    }
  };

  const handleDissLike = async (commentId) => {
    if (!userInfo.id) {
      toast("   ابتدا لاگین کنید");
      return;
    }

    const currentVote = userVotes[commentId];
    if (currentVote === "dislike") return;

    setGetComment((prev) =>
      prev.map((item) =>
        item.id === commentId
          ? {
              ...item,
              dissLikeCount: (item.dissLikeCount || 0) + 1,
              likeCount:
                currentVote === "like"
                  ? Math.max((item.likeCount || 0) - 1, 0)
                  : item.likeCount,
            }
          : item,
      ),
    );

    setUserVotes((prev) => ({ ...prev, [commentId]: "dislike" }));

    try {
      await addCommentDissLike(commentId);
    } catch (error) {
      fetchComments();
    }
  };

  const handleSubmitReply = async (values, { resetForm }, commentId) => {
    if (!userInfo.id) {
      toast("   ابتدا لاگین کنید");
      return;
    }

    try {
      await addReplyComment(commentId, values.reply, Number(userInfo.id));
      resetForm();
      setReplyingTo(null);
      fetchComments();
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("DATA:", error.response?.data);
      console.log("STATUS:", error.response?.status);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const AddtoBasket = () => {
    const Basket = JSON.parse(localStorage.getItem("basketlist")) || [];
    if (!Basket.find((el) => el === id)) {
      Basket.push(id);
      localStorage.setItem("basketlist", JSON.stringify(Basket));
      setadded(true);
    }
  };

  useEffect(() => {
    const basket = JSON.parse(localStorage.getItem("basketlist")) || [];
    if (basket.find((el) => el === id)) setadded(true);
  }, [id]);

  const removeFromBasket = () => {
    const basket = JSON.parse(localStorage.getItem("basketlist")) || [];
    localStorage.setItem(
      "basketlist",
      JSON.stringify(basket.filter((el) => el !== id)),
    );
    setadded(false);
  };

  const SecondIcon = () => {
    if (online == 1) return;
    setDivWith(SecondWidth.current.getBoundingClientRect().width);
    setpos(100);
    setONline(1);
  };

  const firstIcon = () => {
    if (online == 0) return;
    setONline(0);
    setpos(15);
    setDivWith(firstWidth.current.getBoundingClientRect().width);
  };

  const thirdIcon = () => {
    if (online == 2) return;
    setpos(215);
    setDivWith(ThirdWidth.current.getBoundingClientRect().width);
    setONline(2);
  };

  useEffect(() => {
    line.current.style.right = pos + "px";
    line.current.style.width = DivWidth + "px";
  }, [pos, DivWidth]);

  useEffect(() => {
    GetCourseByID(id)
      .then((respond) => {
        if (respond?.data) {
          setCourse(respond?.data);
          const techString = respond?.data?.courseTech
            .map((item) => item?.tech?.techName)
            .join(",");
          setProductDetailCategory(techString);
          setLoaded(true);
        }
      })
      .catch((err) => console.log(err.message));
  }, [id]);

  useEffect(() => {
    if (loaded) document.title = course?.googleTitle;
  }, [course]);

  useEffect(() => {
    getCourseWithPagination({
      pageNumber: 1,
      rowOfPage: 6,
      listTech: productDetailCategory,
    })
      .then((res) => {
        setsimilarCourses(res.data.courseFilterDtos);
        setsimilarLoaded(true);
      })
      .catch((err) => console.log(err));
  }, [productDetailCategory]);

  return (
    <div className="max-w-[1900px] flex justify-center mt-5 gap-4 flex-wrap mx-auto">
      <Navbar />

      {/* مودال ویرایش کامنت */}
      {editingComment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setEditingComment(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-[90%] max-w-md p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-[#263238]">
                ویرایش نظر
              </h2>
              <button
                onClick={() => setEditingComment(null)}
                className="text-[#90A4AE] hover:text-[#455A64] transition-colors text-xl leading-none"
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
                    <label className="text-[13px] font-semibold text-[#607D8B]">
                      عنوان
                    </label>
                    <Field
                      name="title"
                      type="text"
                      placeholder="عنوان نظر..."
                      className="w-full text-[14px] rounded-xl outline-none border-2 border-[#ECEFF1] focus:border-[#2196F3] text-[#455A64] px-4 py-2.5 bg-[#F5F7F8] transition-colors"
                    />
                    <ErrorMessage
                      name="title"
                      component="span"
                      className="text-red-500 text-[11px] pr-1"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[13px] font-semibold text-[#607D8B]">
                      متن نظر
                    </label>
                    <Field
                      as="textarea"
                      name="describe"
                      placeholder="نظر خود را بنویسید..."
                      className="w-full text-[14px] h-28 resize-none rounded-xl outline-none border-2 border-[#ECEFF1] focus:border-[#2196F3] text-[#455A64] p-3 bg-[#F5F7F8] transition-colors"
                    />
                    <ErrorMessage
                      name="describe"
                      component="span"
                      className="text-red-500 text-[11px] pr-1"
                    />
                  </div>

                  <div className="flex gap-3 justify-end mt-1">
                    <button
                      type="button"
                      onClick={() => setEditingComment(null)}
                      className="px-5 py-2 text-[13px] text-[#607D8B] bg-[#ECEFF1] rounded-full hover:bg-[#CFD8DC] transition-colors"
                    >
                      انصراف
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-5 py-2 text-[13px] font-semibold text-white bg-[#2196F3] rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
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

      <div className="w-[97%] mx-auto xl:mx-0 xl:w-[848px] flex flex-col">
        <div className="w-[100%] relative rounded-[24px] overflow-hidden">
          <img src={img} />
          <div className="absolute flex w-fit items-center rounded-[24px] right-4 top-4 bg-[#FFFFFF] py-2 px-3 gap-1">
            <div className="w-[24px] select-none">
              <Hearts />
            </div>
            <div className="text-khoshRed">12</div>
          </div>
          <div className="absolute flex w-fit items-center rounded-[24px] left-4 bottom-4 bg-[#FFFFFF] py-2 px-3 gap-1">
            <div className="w-[25px] select-none">
              <Clock />
            </div>
            <div className="">120</div>
            <div className="">درس</div>
          </div>
          <div className="absolute flex w-fit items-center rounded-[24px] left-35 bottom-4 bg-[#FFFFFF] py-2 px-3 gap-1">
            <div className="w-[24px] select-none">
              <Note />
            </div>
            <div className="">120</div>
            <div className="">ساعت</div>
          </div>
        </div>

        <div className="font-bold text-[32px] my-8">
          {loaded && course?.title}
        </div>
        <div>{loaded && course?.describe}</div>

        <div className="flex justify-between flex-wrap">
          <div className="flex gap-3 my-5 justify-between items-center w-full flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex">
                <StarCreator num={course.currentRate} />
              </div>
              <div className="text-[16px] mt-1">
                {loaded && ToRound(course.courseRate)}
              </div>
              <div
                onClick={thirdIcon}
                className="font-bold text-[12px] px-4 py-2 bg-BlueForSomeicons text-white rounded-[80px] cursor-pointer"
              >
                ثبت دیدگاه
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex p-1 justify-center items-center gap-1.5 pt-2 group cursor-pointer bg-[#ECEFF1] rounded-[50px] w-[83px]">
                <div className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all">
                  <Like1 />
                </div>
                <div>{loaded && course.likeCount}</div>
              </div>
              <div className="flex p-1 bg-[#ECEFF1] gap-1.5 pt-2 justify-center group items-center cursor-pointer rounded-[50px] w-[83px]">
                <div className="group-hover:-translate-y-1 pt-1 group-hover:rotate-20 transition-all">
                  <Disslike />
                </div>
                <div className="">{loaded && course.dissLikeCount}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border rounded-[24px] border-[#ECEFF1] bg-white">
          <div className="w-full">
            <div className="w-full pt-5 px-5 flex mb-2 gap-5 font-bold text-[#607D8B] select-none">
              <div
                ref={firstWidth}
                className="cursor-pointer"
                onClick={firstIcon}
              >
                توضیحات
              </div>
              <div
                ref={SecondWidth}
                className="cursor-pointer"
                onClick={SecondIcon}
              >
                پیش‌نمایش‌ها
              </div>
              <div
                ref={ThirdWidth}
                className="cursor-pointer"
                onClick={thirdIcon}
              >
                نظرات کاربران
              </div>
            </div>
            <div className="w-[100%] mx-auto h-[1px] mt-1 bg-[#ECEFF1] relative">
              <div
                ref={line}
                className="absolute w-[65px] bg-BlueForSomeicons h-[2px] transition-all duration-200 mb-8"
              ></div>
            </div>
          </div>

          <div className="min-h-[200px]">
            <div className={`${online == 0 ? "flex flex-col" : "hidden"}`}>
              <div className="mt-4 px-4 font-bold text-[20px]">
                {loaded && course.miniDescribe}
              </div>
              <div className="px-4 my-3 text-[16px]">
                {loaded && course.describe}
              </div>
            </div>

            <div className={`${online == 2 ? "flex flex-col" : "hidden"}`}>
              <Formik
                initialValues={{ describe: "" }}
                validationSchema={validationSchema}
                onSubmit={handleSubmitComment}
              >
                <Form className="flex flex-col gap-4 mt-6 px-4">
                  <Field
                    as="textarea"
                    name="describe"
                    placeholder="نظر خود را بنویسید..."
                    className="w-full text-[14px] h-32 resize-none rounded-2xl outline-none border-2 border-[#ECEFF1] focus:border-[#2196F3] text-[#455A64] p-4 bg-[#F5F7F8] transition-colors"
                  />
                  <ErrorMessage
                    name="describe"
                    component="span"
                    className="text-red-500 text-[12px] pr-1"
                  />
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="px-8 py-3 text-[13px] font-semibold flex justify-center items-center text-white bg-BlueForSomeicons rounded-[80px] hover:opacity-90 transition-opacity"
                    >
                      ارسال نظر
                    </button>
                  </div>
                </Form>
              </Formik>

              {loadedComment && getComments.length > 0 ? (
                <div className="flex flex-col gap-3 mt-6 px-4 pb-4">
                  {getComments.map((el, index) => (
                    <div
                      key={el.id || index}
                      className="bg-[#F5F7F8] rounded-2xl p-4"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="rounded-full overflow-hidden shrink-0 w-[42px] h-[42px] bg-gray-200">
                          <img
                            className="w-full h-full object-cover"
                            src={ima}
                            alt=""
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[14px] font-semibold text-[#263238]">
                            {el.addUserFullName || el.author || "کاربر"}
                          </span>
                          {el.insertDate && (
                            <span className="text-[11px] text-[#90A4AE]">
                              {dateToLocal(el.insertDate)}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-[13px] text-[#455A64] leading-6 mb-3 pr-1">
                        {el.describe}
                      </p>

                      <div className="flex items-center gap-4 mt-2">
                        <div
                          onClick={() => handleLike(el.id)}
                          className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-[#ECEFF1] cursor-pointer hover:bg-green-50 transition-colors"
                        >
                          <img src={likeCat} alt="" className="w-4 h-4" />
                          <span className="text-[12px] text-[#607D8B]">
                            {el.likeCount || 0}
                          </span>
                        </div>
                        <div
                          onClick={() => handleDissLike(el.id)}
                          className="flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-[#ECEFF1] cursor-pointer hover:bg-red-50 transition-colors"
                        >
                          <span className="text-[12px]">👎</span>
                          <span className="text-[12px] text-[#607D8B]">
                            {el.dissLikeCount || 0}
                          </span>
                        </div>
                        <div
                          onClick={() =>
                            setReplyingTo(replyingTo === el.id ? null : el.id)
                          }
                          className="flex items-center gap-1 cursor-pointer hover:opacity-70 transition-opacity"
                        >
                          <img src={message} alt="" className="w-4 h-4" />
                          <span className="text-[12px] text-[#607D8B]">
                            پاسخ
                          </span>
                        </div>
                        <div
                          onClick={() => setEditingComment(el)}
                          className="flex items-center gap-1 cursor-pointer hover:opacity-70 transition-opacity"
                        >
                          <span className="text-[12px]">✏️</span>
                          <span className="text-[12px] text-[#607D8B]">
                            ویرایش
                          </span>
                        </div>
                      </div>

                      {replyingTo === el.id && (
                        <div className="mt-3">
                          <Formik
                            initialValues={{ reply: "" }}
                            validationSchema={replyValidationSchema}
                            onSubmit={(values, helpers) =>
                              handleSubmitReply(values, helpers, Number(el.id))
                            }
                          >
                            <Form className="flex flex-col gap-2">
                              <Field
                                as="textarea"
                                name="reply"
                                placeholder="پاسخ خود را بنویسید..."
                                className="w-full text-[13px] h-20 resize-none rounded-xl outline-none border-2 border-[#ECEFF1] focus:border-[#2196F3] text-[#455A64] p-3 bg-white transition-colors"
                              />
                              <ErrorMessage
                                name="reply"
                                component="span"
                                className="text-red-500 text-[11px]"
                              />
                              <div className="flex gap-2">
                                <button
                                  type="submit"
                                  className="px-4 py-2 text-[12px] font-semibold text-white bg-BlueForSomeicons rounded-full hover:opacity-90"
                                >
                                  ارسال پاسخ
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setReplyingTo(null)}
                                  className="px-4 py-2 text-[12px] text-[#607D8B] bg-white border border-[#ECEFF1] rounded-full hover:bg-gray-50"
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
                </div>
              ) : loadedComment && getComments.length === 0 ? (
                <div className="text-center text-[#90A4AE] py-8 text-[14px]">
                  هنوز نظری ثبت نشده، اولین نفر باشید!
                </div>
              ) : null}
            </div>

            <div className={`${online == 1 ? "flex col" : "hidden"}`}>
              <div className="mt-4 w-full">
                <div className="w-[90%] bg-[#2196F3] h-[56px] rounded-[12px] mx-auto my-2"></div>
                <div className="w-[90%] bg-[#2196F3] h-[56px] rounded-[12px] mx-auto my-2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[97%] mx-auto xl:w-[405px] xl:mx-0">
        <div className="flex flex-col justify-center items-center w-full rounded-[24px] shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)]">
          <div className="text-center font-semibold text-[24px] p-5 my-4">
            مشخصات دوره
          </div>
          <div className="w-[90%] mx-auto">
            <div className="p-2 border-y border-[#ECEFF1] flex justify-between">
              <div className="flex gap-2">
                <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons rounded-full">
                  <div className="w-[25px] mx-auto">
                    <Adama />
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  تعداد دانشجو
                </div>
              </div>
              <div className="flex justify-center items-center">
                {loaded && course.studentCount}
              </div>
            </div>
            <div className="p-2 border-b border-[#ECEFF1] flex justify-between">
              <div className="flex gap-2">
                <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons rounded-full">
                  <div className="w-[25px] mx-auto">
                    <WebCam />
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  وضعیت دوره
                </div>
              </div>
              <div className="flex justify-center items-center font-semibold">
                {loaded && course.statusName === "active" ? (
                  <div>فعال</div>
                ) : (
                  <div>غیرفعال</div>
                )}
              </div>
            </div>
            <div className="p-2 border-b border-[#ECEFF1] flex justify-between">
              <div className="flex gap-2">
                <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons rounded-full">
                  <div className="w-[25px] mx-auto">
                    <Calendar2 state={true} />
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  تاریخ شروع
                </div>
              </div>
              <div className="flex justify-center items-center font-semibold">
                {loaded && dateToLocal(course.startTime)}
              </div>
            </div>
            <div className="p-2 border-b border-[#ECEFF1] flex justify-between">
              <div className="flex gap-2">
                <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons rounded-full">
                  <div className="w-[25px] mx-auto">
                    <CalendarTik />
                  </div>
                </div>
                <div className="flex justify-center items-center">
                  تاریخ پایان
                </div>
              </div>
              <div className="flex justify-center items-center font-semibold">
                {loaded && dateToLocal(course.endTime)}
              </div>
            </div>
            <div className="flex justify-between items-center my-6">
              {!added ? (
                <div
                  onClick={AddtoBasket}
                  className="p-4 bg-BlueForSomeicons cursor-pointer text-white rounded-[80px] font-semibold"
                >
                  اضافه کردن
                </div>
              ) : (
                <div
                  onClick={removeFromBasket}
                  className="p-4 bg-custom-red-4 cursor-pointer text-white rounded-[80px] font-semibold"
                >
                  تجدید نظر
                </div>
              )}
              <div className="flex gap-1 items-center">
                <div className="text-BlueForSomeicons font-semibold">
                  {loaded && course.cost}
                </div>
                <div className="font-semibold">تومان</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 w-fit flex gap-2 justify-start items-center w-full my-8 rounded-[24px] shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)]">
          <div className="w-[64px]">
            <img className="w-full" src="#" />
          </div>
          <div className="font-normal">
            <div className="flex gap-1">
              <div className="w-[17px] pt-1">
                <TeacherKolah />
              </div>
              <div>دکتر بحرالعلوم</div>
            </div>
            <div>برنامه نویسی تحت فرانت و بکند</div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden py-8">
        {similarLoaded && <DoreHayeMoshabeh courses={similarCourses} />}
      </div>
    </div>
  );
};

export default ProductDetail;
