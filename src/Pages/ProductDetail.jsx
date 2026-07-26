import React, { useEffect, useRef, useState } from "react";
import img from "../pictures/Rectangle 85.png";
import WebCam from "../icons/WebCam";
import CalendarTik from "../icons/CalendarTik";
import Adama from "../icons/Adama";
import Calendar2 from "../icons/Calendar2";
import Hearts from "../icons/Hearts";
import Note from "../icons/Note";
import Clock from "../icons/Clock";
import ima from "../assets/Unsplash-Avatars_0005s_0007_emile-guillemot-vfijBqzoQE0-unsplash.png";
import likeCat from "../assets/heart.png";
import message from "../assets/messages-2.png";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import ProductDetailDislike from "../Components/ProductDetailComponents/ProductDetailDislike";
import { useParams, useNavigate, Link } from "react-router-dom";
import Disslike from "../icons/DislikeFalse";
// import GetCourseByID from "../apiCore/GetCourseById";
import StarCreator from "../assets/StarCreator/StarCreator";
import DoreHayeMoshabeh from "../Components/DoreHayeMoshabeh";
import { getCourseWithPagination } from "../core/Interceptor/Services/LandingPageServices/get";
import { GetCommentsByID } from "../core/Interceptor/Services/GeCommentsById/GetCommentsByID";
import { ToRound } from "../assets/MakeRound/MakeRound";
import Navbar from "../Components/Navbar";
import { GraduationCap } from "lucide-react";
import { Togglefavorite } from "../Functions/togglefavorite";
import { getUserProfileInfo } from "../core/Interceptor/Services/DashboardServices/get";
import { callmyFavoriteCourses } from "../core/Interceptor/CheckFavorite/CheckFavorite";
import EzafeKardan from "../Components/ProductDetailComponents/EzafeKardan";
import isAuthenticated from "../StatusChecking/AuthenticationStatus";
import { toast } from "react-toastify";
import PishNamayeshInFaslHa from "../Components/ProductDetailComponents/PishNamayeshInFaslHa";
import teacherpic from "./teacherpic.jpg";
import Footer from "../Components/Footer/Footer";
import {
  addCourseComment,
  addCommentLike,
  addCommentDissLike,
  addReplyComment,
  getCourseReplyComments,
} from "../core/Interceptor/Services/CoursesPageServices/postAddCourseFavorite";
import { getCourseById } from "../core/Interceptor/Services/CourseDetailsServices/get";

const ProductDetail = () => {
  const { id } = useParams();
  const nav = useNavigate();

  const handleNotAuthorized = () => {
    toast.info('ابتدا لاگین کنید')
    const loadingToast = toast.loading('در حال انتقال به صفحه ورود...')
    setTimeout(() => {
      toast.update(loadingToast, {
        render: 'در حال انتقال...',
        type: 'info',
        isLoading: false,
        autoClose: 500,
      })
      nav("/auth")
    }, 5000)
    return;
  }

  const [userVotes, setUserVotes] = useState({});
  const [userInfo, setUserInfo] = useState({});
  const [course, setCourse] = useState({});
  const [productDetailCategory, setProductDetailCategory] = useState("");
  const [pos, setpos] = useState(15);
  const [DivWidth, setDivWith] = useState(65);
  const [online, setONline] = useState(0);
  const [similarCourses, setsimilarCourses] = useState([]);
  const [getComments, setGetComment] = useState([]);
  const [loadedComment, setloadedComment] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [similarLoaded, setsimilarLoaded] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const [favOrNot, setfavOrNot] = useState(false);
  const [loaded1, setloaded1] = useState(false);

  const [commentReplies, setCommentReplies] = useState({});

  const line = useRef();
  const firstWidth = useRef();
  const SecondWidth = useRef();
  const ThirdWidth = useRef();

  const dateToLocal = (a) => {
    const d = new Date(a);
    return d.toLocaleDateString("fa-IR");
  };

  const validationSchema = Yup.object({
    title: Yup.string().required("عنوان کامنت الزامی است"),
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const replyValidationSchema = Yup.object({
    replyTitle: Yup.string().required("عنوان پاسخ الزامی است"),
    reply: Yup.string().required("متن پاسخ الزامی است"),
  });

  const initialValues = { title: "", describe: "" };

  const fetchUserInfo = async () => {
    if (!isAuthenticated()) return;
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
        setGetComment(respond.data);
        setloadedComment(true);
      })
      .catch((err) => console.error("error", err));
  };
  useEffect(() => {
    fetchComments();
  }, [id]);

  const handleSubmitComment = async (values, { resetForm }) => {
    if (!isAuthenticated()) return;
    if (!userInfo.id) {
      toast("ابتدا لاگین کنید");
      return;
    }

    const tempId = `temp-${Date.now()}`;

    const newComment = {
      id: tempId,
      title: values.title,
      describe: values.describe,
      addUserFullName: userInfo.userName || "کاربر",
      likeCount: 0,
      dissLikeCount: 0,
      insertDate: new Date().toISOString(),
      isPending: true,
    };

    setGetComment((prev) => [newComment, ...prev]);
    resetForm();

    try {
      await addCourseComment(id, values.title, values.describe);
    } catch (error) {
      console.error("خطا:", error.response?.data);
      toast("خطا در ارسال نظر");
      setGetComment((prev) => prev.filter((c) => c.id !== tempId));
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const handleLike = async (commentId) => {
    if (!userInfo.id) {
      toast("ابتدا لاگین کنید");
      return;
    }

    const prevVote = userVotes[commentId];
    if (prevVote === "like") return;

    setGetComment((prev) =>
      prev.map((item) =>
        item.id === commentId
          ? {
            ...item,
            likeCount: (item.likeCount || 0) + 1,
            dissLikeCount:
              prevVote === "dislike"
                ? Math.max((item.dissLikeCount || 0) - 1, 0)
                : item.dissLikeCount,
          }
          : item,
      ),
    );
    setUserVotes((prev) => ({ ...prev, [commentId]: "like" }));

    try {
      await addCommentLike(commentId);
    } catch (err) {
      console.log(err.response);
      setGetComment((prev) =>
        prev.map((item) =>
          item.id === commentId
            ? {
              ...item,
              likeCount: Math.max((item.likeCount || 0) - 1, 0),
              dissLikeCount:
                prevVote === "dislike"
                  ? (item.dissLikeCount || 0) + 1
                  : item.dissLikeCount,
            }
            : item,
        ),
      );
      setUserVotes((prev) => ({ ...prev, [commentId]: prevVote }));
      toast("خطا در ثبت لایک، بعداً دوباره امتحان کنید");
    }
  };

  const handleDissLike = async (commentId) => {
    if (!userInfo.id) {
      toast("ابتدا لاگین کنید");
      return;
    }

    const prevVote = userVotes[commentId];
    if (prevVote === "dislike") return;

    setGetComment((prev) =>
      prev.map((item) =>
        item.id === commentId
          ? {
            ...item,
            dissLikeCount: (item.dissLikeCount || 0) + 1,
            likeCount:
              prevVote === "like"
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
      console.log(error.response);
      setGetComment((prev) =>
        prev.map((item) =>
          item.id === commentId
            ? {
              ...item,
              dissLikeCount: Math.max((item.dissLikeCount || 0) - 1, 0),
              likeCount:
                prevVote === "like"
                  ? (item.likeCount || 0) + 1
                  : item.likeCount,
            }
            : item,
        ),
      );
      setUserVotes((prev) => ({ ...prev, [commentId]: prevVote }));
      toast("خطا در ثبت دیسلایک، بعداً دوباره امتحان کنید");
    }
  };

  const fetchReplies = async (commentId) => {
    try {
      const res = await getCourseReplyComments(id, commentId);
      setCommentReplies((prev) => ({
        ...prev,
        [commentId]: { items: res.data || [], loaded: true },
      }));
    } catch (err) {
      console.log("خطا در گرفتن پاسخ‌ها:", err.response);
      setCommentReplies((prev) => ({
        ...prev,
        [commentId]: { items: prev[commentId]?.items || [], loaded: true },
      }));
    }
  };

  const handleToggleReplyBox = (commentId) => {
    const willOpen = replyingTo !== commentId;
    setReplyingTo(willOpen ? commentId : null);
    if (willOpen) {
      fetchReplies(commentId);
    }
  };

  const handleSubmitReply = async (values, { resetForm }, commentId) => {
    if (!userInfo.id) {
      toast("ابتدا لاگین کنید");
      return;
    }

    try {
      await addReplyComment(id, commentId, values.replyTitle, values.reply);
      resetForm();
      toast("پاسخ شما ثبت شد و پس از تایید ادمین نمایش داده می‌شود");
      fetchReplies(commentId);
    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("DATA:", error.response?.data);
      console.log("STATUS:", error.response?.status);
      toast("خطا در ارسال پاسخ");
    }
  };

  const SecondIcon = () => {
    if (online === 1) return;
    setDivWith(SecondWidth.current.getBoundingClientRect().width);
    setpos(100);
    setONline(1);
  };
  const firstIcon = () => {
    if (online === 0) return;
    setONline(0);
    setpos(15);
    setDivWith(firstWidth.current.getBoundingClientRect().width);
  };
  const thirdIcon = () => {
    if (online === 2) return;
    setpos(202);
    setDivWith(ThirdWidth.current.getBoundingClientRect().width);
    setONline(2);
  };

  useEffect(() => {
    if (line.current) {
      line.current.style.right = pos + "px";
      line.current.style.width = DivWidth + "px";
    }
  }, [pos, DivWidth]);

  useEffect(() => {
    getCourseById(id)
      .then((respond) => {
        if (respond?.data) {
          setCourse(respond.data);

          const techString =
            respond.data?.courseTech
              ?.map((item) => item?.tech?.techName)
              .join(",") || "";

          setProductDetailCategory(techString);
          setLoaded(true);
        }
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, [id]);

  // useEffect(() => {
  //   if (loaded && course?.googleTitle) {
  //     document.title = course.googleTitle;
  //   }
  // }, [loaded, course]);

  useEffect(() => {
    // if (!productDetailCategory) return;

    getCourseWithPagination({
      pageNumber: 1,
      rowOfPage: 6,
      listTech: productDetailCategory,
    })
      .then((res) => {
        setsimilarCourses(res.data.courseFilterDtos);
        setsimilarLoaded(true);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [productDetailCategory]);

  useEffect(() => {
    const run = async () => {
      if (!isAuthenticated()) return;
      const result = await callmyFavoriteCourses(id);
      setfavOrNot(result);
      setloaded1(true);
    };
    run();
  }, [id]);

  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>
      <div className="max-w-[1900px] flex justify-center mt-10 gap-4 flex-wrap mx-auto dark:bg-[#242424] dark:text-white">
        <div className="w-[97%] mx-auto xl:mx-0 xl:w-[848px] flex flex-col">
          <div className="w-full relative rounded-3xl overflow-hidden">
            <img
              src={course.imageAddress || img}
              alt="courseImg"
              className="w-full h-137 max-[852px]:h-120 max-[620px]:h-100 max-[570px]:h-80 max-[400px]:h-70 rounded-3xl"
            />

            <div
              onClick={(e) => {
                if (!isAuthenticated()) return handleNotAuthorized();
                Togglefavorite(
                  e,
                  course.courseId,
                  favOrNot,
                  loaded1,
                  setfavOrNot,
                  setloaded1,
                  nav,
                );
              }}
              className="absolute flex w-fit items-center cursor-pointer rounded-[24px] right-4 top-4 bg-[#FFFFFF] dark:bg-[#242424] py-2 px-3 gap-1"
            >
              <div className="w-[24px] select-none">
                <Hearts state={favOrNot} />
              </div>
            </div>

            <div className="absolute flex w-fit items-center rounded-[24px] left-4 bottom-4 bg-[#FFFFFF] dark:bg-[#cccccc] text-[#000000] py-2 px-3 gap-1">
              <div className="w-[25px] select-none">
                <Clock />
              </div>
              <div>120</div>
              <div>درس</div>
            </div>

            <div className="absolute flex w-fit items-center rounded-[24px] left-35 bottom-4 bg-[#FFFFFF] dark:bg-[#cccccc] text-[#000000] py-2 px-3 gap-1">
              <div className="w-[24px] select-none">
                <Note />
              </div>
              <div>120</div>
              <div>ساعت</div>
            </div>
          </div>

          <div className="w-full font-bold text-[32px] max-[570px]:text-[25px] my-8 dark:text-white">
            {loaded && course?.title}
          </div>

          <div
            className="
    w-full max-[400px]:text-[12px] dark:text-gray-300

    [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:my-4
    [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:my-3
    [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:my-2

    [&_p]:my-3 [&_p]:leading-8

    [&_ul]:list-disc [&_ul]:pr-6 [&_ul]:my-3
    [&_ol]:list-decimal [&_ol]:pr-6 [&_ol]:my-3
    [&_li]:my-2

    [&_img]:max-w-full [&_img]:rounded-xl

    [&_.text-small]:text-sm
    [&_.text-big]:text-2xl
    [&_.text-huge]:text-4xl

    [&_.pen-green]:bg-green-300
    [&_.pen-red]:bg-red-300
    [&_.pen-yellow]:bg-yellow-300
  "
            dangerouslySetInnerHTML={{
              __html: loaded ? course?.describe || "" : "",
            }}
          />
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
                  className="font-bold text-[12px] px-4 py-2 bg-BlueForSomeicons dark:bg-[#1f8be4] text-white rounded-[80px] cursor-pointer"
                >
                  ثبت دیدگاه
                </div>
              </div>

              <div className="flex gap-2">
                <ProductDetailDislike
                  disslikecount={course.dissLikeCount}
                  courseId={course.courseId}
                  currentUserDissLike={course.userIsDissLike}
                  likecount={course.likeCount}
                  currentUserLike={course.userIsLiked}
                  userDissLikeId={course.userDissLikeId}
                  userLikedId={course.userLikeId}
                />
              </div>
            </div>
          </div>

          <div className="border rounded-[24px] border-[#ECEFF1] dark:border-[#3d3d3d] bg-white dark:bg-[#242424]">
            <div className="w-full">
              <div className="w-full pt-5 px-5 flex mb-2 gap-5 font-bold text-[#607D8B] dark:text-[#cfd8dc] max-[400px]:text-[15px] select-none">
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
                  پیش نمایش
                </div>
                <div
                  ref={ThirdWidth}
                  className="cursor-pointer"
                  onClick={thirdIcon}
                >
                  نظرات کاربران
                </div>
              </div>

              <div className="w-[100%] mx-auto h-[1px] mt-1 bg-[#ECEFF1] dark:bg-[#3d3d3d] relative">
                <div
                  ref={line}
                  className="absolute w-[65px] bg-BlueForSomeicons dark:bg-[#1f8be4] h-[2px] transition-all duration-200 mb-8"
                />
              </div>
            </div>

            <div className="min-h-[200px]">
              <div className={`${online === 0 ? "flex flex-col" : "hidden"}`}>
                <div className="w-full mt-4 px-4 font-bold text-[20px] color-[#263238] dark:text-white">
                  {loaded && course.miniDescribe}
                </div>

                <div
                  className="
    w-full max-[400px]:text-[12px] dark:text-gray-300

    [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:my-4
    [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:my-3
    [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:my-2

    [&_p]:my-3 [&_p]:leading-8

    [&_ul]:list-disc [&_ul]:pr-6 [&_ul]:my-3
    [&_ol]:list-decimal [&_ol]:pr-6 [&_ol]:my-3
    [&_li]:my-2

    [&_img]:max-w-full [&_img]:rounded-xl

    [&_.text-small]:text-sm
    [&_.text-big]:text-2xl
    [&_.text-huge]:text-4xl

    [&_.pen-green]:bg-green-300
    [&_.pen-red]:bg-red-300
    [&_.pen-yellow]:bg-yellow-300
  "
                  dangerouslySetInnerHTML={{
                    __html: loaded ? course?.describe || "" : "",
                  }}
                />
              </div>

              <div className={`${online === 2 ? "flex flex-col" : "hidden"}`}>
                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmitComment}
                >
                  <Form className="flex flex-col gap-4 mt-6 px-4 text-custom-gray-1 dark:text-white-400">
                    <Field
                      name="title"
                      placeholder="عنوان نظر..."
                      className="w-full text-[14px] rounded-2xl focus:border-[#2196F3] dark:bg-custom-gray-6 outline-0 p-4 bg-[#F5F7F8] transition-colors"
                    />
                    <ErrorMessage
                      name="title"
                      component="span"
                      className="text-red-500 text-[12px] pr-1"
                    />

                    <Field
                      as="textarea"
                      name="describe"
                      placeholder="نظر خود را بنویسید..."
                      className="w-full text-[14px] h-32 resize-none rounded-2xl focus:border-[#2196F3] dark:bg-custom-gray-6 outline-0 p-4 bg-[#F5F7F8] transition-colors"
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
                        className="bg-[#F5F7F8] rounded-2xl dark:bg-custom-gray-6 p-4"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="rounded-full overflow-hidden shrink-0 w-[42px] h-[42px] bg-gray-200">
                            <img
                              className="w-full h-full object-cover"
                              src={ima}
                              alt=""
                            />
                          </div>
                          <div className="flex flex-1 justify-between items-center">
                            <span className="text-[14px] font-semibold text-[#263238] dark:text-white-400">
                              {el.addUserFullName || el.author || "کاربر"}
                            </span>
                            {el.insertDate && (
                              <span className="text-[11px] text-white-400">
                                {dateToLocal(el.insertDate)}
                              </span>
                            )}
                          </div>
                        </div>

                        {el.title && (
                          <p className="text-[13px] font-bold text-[#263238] dark:text-white mb-1 pr-1">
                            {el.title}
                          </p>
                        )}

                        <p className="text-[13px] text-[#455A64] dark:text-white-300 leading-6 mb-3 pr-1">
                          {el.describe}
                        </p>

                        {el.isPending && (
                          <span className="inline-block text-[10px] text-orange-500 bg-orange-50 px-2 py-1 rounded-full mb-3">
                            در انتظار تایید ادمین
                          </span>
                        )}

                        <div className="flex items-center gap-4 mt-2">
                          <div
                            onClick={() => {
                              if (el.isPending) {
                                toast("این نظر هنوز تایید نشده است");
                                return;
                              }
                              handleLike(el.id);
                            }}
                            className={`flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-[#ECEFF1] transition-colors ${el.isPending
                                ? "opacity-50 cursor-not-allowed"
                                : "cursor-pointer hover:bg-green-50"
                              }`}
                          >
                            <img src={likeCat} alt="" className="w-4 h-4" />
                            <span className="text-[12px] text-[#607D8B]">
                              {el.likeCount || 0}
                            </span>
                          </div>

                          <div
                            onClick={() => {
                              if (el.isPending) {
                                toast("این نظر هنوز تایید نشده است");
                                return;
                              }
                              handleDissLike(el.id);
                            }}
                            className={`flex items-center gap-1 bg-white px-3 py-1.5 rounded-full border border-[#ECEFF1] transition-colors ${el.isPending
                                ? "opacity-50 cursor-not-allowed"
                                : "cursor-pointer hover:bg-red-50"
                              }`}
                          >
                            <span className="text-[12px]">👎</span>
                            <span className="text-[12px] text-[#607D8B]">
                              {el.dissLikeCount || 0}
                            </span>
                          </div>

                          <div
                            onClick={() => {
                              if (el.isPending) {
                                toast("این نظر هنوز تایید نشده است");
                                return;
                              }
                              handleToggleReplyBox(el.id);
                            }}
                            className={`flex items-center gap-1 transition-opacity ${el.isPending
                                ? "opacity-50 cursor-not-allowed"
                                : "cursor-pointer hover:opacity-70"
                              }`}
                          >
                            <img src={message} alt="" className="w-4 h-4" />
                            <span className="text-[12px] text-[#607D8B] dark:text-white-300">
                              پاسخ
                            </span>
                            {commentReplies[el.id]?.items?.length > 0 && (
                              <span className="text-[11px] text-[#90A4AE]">
                                ({commentReplies[el.id].items.length})
                              </span>
                            )}
                          </div>
                        </div>

                        {replyingTo === el.id && !el.isPending && (
                          <div className="mt-3">
                            <Formik
                              initialValues={{ replyTitle: "", reply: "" }}
                              validationSchema={replyValidationSchema}
                              onSubmit={(values, helpers) =>
                                handleSubmitReply(values, helpers, el.id)
                              }
                            >
                              <Form className="flex flex-col gap-2">
                                <Field
                                  name="replyTitle"
                                  placeholder="عنوان پاسخ..."
                                  className="w-full text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] focus:border-[#2196F3] text-[#455A64] p-3 bg-white transition-colors"
                                />
                                <ErrorMessage
                                  name="replyTitle"
                                  component="span"
                                  className="text-red-500 text-[11px]"
                                />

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

                            {commentReplies[el.id]?.loaded &&
                              commentReplies[el.id]?.items?.length > 0 ? (
                              <div className="mt-3 pr-6 flex flex-col gap-2 border-r-2 border-[#ECEFF1] dark:border-[#3d3d3d]">
                                {commentReplies[el.id].items.map((reply, i) => (
                                  <div
                                    key={reply.id || i}
                                    className="bg-white dark:bg-[#2d2d2d] rounded-xl p-3"
                                  >
                                    <div className="flex justify-between items-center mb-1">
                                      <span className="text-[12px] font-semibold text-[#263238] dark:text-white">
                                        {reply.addUserFullName ||
                                          reply.author ||
                                          "کاربر"}
                                      </span>
                                      {reply.insertDate && (
                                        <span className="text-[10px] text-[#90A4AE]">
                                          {dateToLocal(reply.insertDate)}
                                        </span>
                                      )}
                                    </div>
                                    {reply.title && (
                                      <p className="text-[12px] font-bold text-[#263238] dark:text-white">
                                        {reply.title}
                                      </p>
                                    )}
                                    <p className="text-[12px] text-[#455A64] dark:text-white-300">
                                      {reply.describe}
                                    </p>
                                    {reply.isAccept === false && (
                                      <span className="inline-block text-[10px] text-orange-500 mt-1">
                                        در انتظار تایید ادمین
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            ) : commentReplies[el.id]?.loaded ? (
                              <div className="mt-3 pr-2 text-[12px] text-[#90A4AE]">
                                هنوز پاسخی ثبت نشده
                              </div>
                            ) : null}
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

              {/* <div className={`${online === 1 ? "flex flex-col" : "hidden"}`}>
              <div className="mt-4 w-full">
                <div className="w-[90%] bg-[#2196F3] dark:bg-[#1f8be4] h-[56px] rounded-[12px] mx-auto my-2"></div>
                <div className="w-[90%] bg-[#2196F3] dark:bg-[#1f8be4] h-[56px] rounded-[12px] mx-auto my-2"></div>
              </div>
            </div> */}
              <div
                className={`${online == 1 ? " flex flex-col py-2 w-[100%] " : "hidden"}`}
              >
                <PishNamayeshInFaslHa />
                <PishNamayeshInFaslHa />
                <PishNamayeshInFaslHa />
              </div>
            </div>
          </div>
        </div>

        <div className="w-[97%] mx-auto xl:w-[405px] xl:mx-0">
          <div className="flex flex-col justify-center items-center w-full rounded-[24px] shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)] dark:shadow-[0px_10px_1px_rgba(0,0,0,0.35),_0px_10px_20px_rgba(0,0,0,0.6)] dark:bg-[#242424]">
            <div className="text-center font-semibold text-[24px] p-5 my-4">
              مشخصات دوره
            </div>

            <div className="w-[90%] mx-auto">
              <div className="p-2 border-y border-[#ECEFF1] dark:border-[#3d3d3d] flex justify-between">
                <div className="flex gap-2">
                  <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons dark:bg-[#1f8be4] rounded-full">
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

              <div className="p-2 border-b border-[#ECEFF1] dark:border-[#3d3d3d] flex justify-between">
                <div className="flex gap-2">
                  <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons dark:bg-[#1f8be4] rounded-full">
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

              <div className="p-2 border-b border-[#ECEFF1] dark:border-[#3d3d3d] flex justify-between">
                <div className="flex gap-2">
                  <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons dark:bg-[#1f8be4] rounded-full">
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

              <div className="p-2 border-b border-[#ECEFF1] dark:border-[#3d3d3d] flex justify-between">
                <div className="flex gap-2">
                  <div className="flex justify-center items-center w-[40px] h-[40px] bg-BlueForSomeicons dark:bg-[#1f8be4] rounded-full">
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

              {loaded && (
                <EzafeKardan
                  CourseCost={course.cost}
                  CourseId={course.courseId}
                />
              )}
            </div>
          </div>

          {/* <div className="p-6 flex gap-2 items-center w-full my-8 rounded-[24px] shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)] dark:shadow-[0px_10px_1px_rgba(0,0,0,0.35),_0px_10px_20px_rgba(0,0,0,0.6)] dark:bg-[#242424]">
          <div className="w-[64px]">
            <img className="w-full" src="#" alt="" />
          </div>
          <div className="font-normal">
            <div className="flex gap-3">
              <div className="w-[17px]">
                <GraduationCap />
              </div>
              <div className="pt-1"> دکتر بحرالعلوم</div>
            </div>
            <div>برنامه نویسی تحت فرانت و بکند</div>
          </div>
        </div> */}
          <div
            onClick={() => {
              nav(`/teacherDetail/${course.teacherId}`);
            }}
            className="p-6 flex gap-2 items-center cursor-pointer w-full my-8 rounded-[24px] shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)] dark:shadow-[0px_10px_1px_rgba(0,0,0,0.35),_0px_10px_20px_rgba(0,0,0,0.6)] dark:bg-[#242424]"
          >
            <div className="w-[64px] rounded-[12px] overflow-hidden">
              <img className="w-full" src={teacherpic} />
            </div>

            <div className="font-normal">
              <div className="flex gap-3">
                <div className="w-[17px] ">
                  <GraduationCap />
                </div>

                <div className="pt-1"> {course.teacherName}</div>
              </div>

              <div>برنامه نویسی تحت فرانت و بکند</div>
            </div>
          </div>
        </div>

        {/* <div className="overflow-hidden py-8 dark:bg-[#242424]">
        {similarLoaded && <DoreHayeMoshabeh courses={similarCourses} />}
      </div> */}
        <div className="overflow-hidden py-8 dark:bg-[#242424]">
          {similarLoaded && <DoreHayeMoshabeh courses={similarCourses} />}
        </div>
      </div>
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
};

export default ProductDetail;
