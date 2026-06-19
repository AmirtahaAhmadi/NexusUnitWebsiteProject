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
import { addComment } from "../../../core/Interceptor/Services/BlogDetailsServices/post";
import Disslike from "../../../icons/Dislike";
import Like1 from "../../../icons/Like";
import Hearts from "../../../icons/Hearts";

const blogdetail = () => {
  const [visibleCount, setVisibleCount] = useState(3);
  const [isLoadingid, setIsLoadingid] = useState(false);
  const [userInfo, setUserInfo] = useState({});
  const [BlogDetails, setBlogDetails] = useState([]);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [BlogComment, setBlogComment] = useState([]);
  const [isLoadingComment, setisLoadingComment] = useState(false);

  const { id } = useParams();

  const dateToLocal = (a) => {
    const d = new Date(a);
    return d.toLocaleDateString("fa-IR");
  };

  const validationSchema = Yup.object({
    describe: Yup.string().required("متن کامنت الزامی است"),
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

  const handleSubmitComment = async (values, { resetForm }) => {
    try {
      const response = await addComment(id, "", "", values.describe, userInfo.id);
      const newComment = {
        id: Date.now().toString(),
        describe: values.describe,
        addUserFullName: userInfo.userName || "کاربر",
        currentLikeCount: 0,
      };
      setBlogComment((prev) => [newComment, ...prev]);
      resetForm();
    } catch (error) {
      console.error("خطا:", error.response?.data);
    }
  };

  useEffect(() => { fetchUserInfo(); }, []);
  useEffect(() => { fetchDetail(id); }, [id]);
  useEffect(() => { fetchBlogComment(id); }, [id]);

  return (
    <>
      <div className="flex justify-center">
        <Navbar />
      </div>

<<<<<<< HEAD
      <div className="w-full px-4 sm:px-6 lg:px-8 pt-8 max-w-7xl mx-auto">
        <Outlet />

        {!isLoadingDetail && BlogDetails ? (
          <>
            {/* هدر بلاگ */}
            <div className="flex flex-col md:flex-row gap-6 mt-8 items-start">
              <div className="relative w-full md:w-1/2">
                <img src={photo2} alt="" className="w-full h-auto rounded-2xl object-cover" />
                <div className="absolute flex items-center rounded-3xl right-3 top-3 bg-white py-2 px-3 gap-1">
                  <div className="w-6 select-none"><Hearts /></div>
                  <div className="text-khoshRed">12</div>
                </div>
              </div>

              <div className="flex flex-col gap-4 w-full md:w-1/2">
                <h2 className="text-2xl sm:text-3xl font-bold">{BlogDetails.title}</h2>
                <p className="text-base text-gray-600">{BlogDetails.describe}</p>

                <div className="hidden md:flex justify-between items-center">
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1">
                      <img src={eyes} alt="" className="w-4 h-4" />
                      <span className="text-sm text-custom-blue-1">{BlogDetails.currentView} بازدید</span>
=======
          <div className="flex w-full h-fit justify-center flex-col">
            {!isLoadingDetail && BlogDetails ? (
              <>
                <div className="text-black w-7xl h-85  flex gap-8  justify-center md:mr-30  max-2xl:w-2xl max-2xl:flex max-2xl:justify-center max-md:flex max-md:flex-col max-md:mr-30 max-sm:mr-15 max-md:mt-5 ">
                  <img
                    src={photo2}
                    alt=""
                    className="w-128.75 h-85 mr-47.75 2xl:w-128.75 lg:w-100 lg:mr-0 md:mr-0  sm:w-60 sm:mr-0  max-2xl:w-50 max-2xl:mr-90 max-md:mr-0   "
                  />
                  <div className="absolute flex w-fit items-center rounded-3xl right-26.75 top-34.75 bg-[#FFFFFF] py-2 px-3 gap-1">
                    <div className="w-6 select-none">
                      <Hearts />
                    </div>
                    <div className="text-khoshRed">12</div>
                  </div>
                  <div className="flex flex-col 2xl:w-200 md:w-100">
                    <div className="flex flex-col w-183.25 h-64.5 gap-3">
                      <h2 className="text-[32px] 2xl:w-200 md:w-100 sm:w-80 max-2xl:w-50 dark:text-white-400">
                        {BlogDetails.title}
                      </h2>
                      <p className="lg:w-125   md:w-80 sm:w-60 max-2xl:w-50 dark:text-white-300">
                        {BlogDetails.describe}
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-between 2xl:w-200 lg:w-125 md:w-90 sm:w-90 max-2xl:w-90 max-md:hidden w-175">
                      <div className="flex flex-wrap gap-6">
                        <div className="flex-wrap flex gap-">
                          <img src={eyes} alt="" className="w-3.5 h-3.5 mt-1" />
                          <h3 className="text-custom-blue-1">
                            {BlogDetails.currentView} بازدید
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-4 text-custom-blue-2 ">
                          <h2 className=" text-custom-blue-2 flex-wrap flex">
                            <img
                              src={calender}
                              alt=""
                              className="w-3.5 h-3.5 mt-1"
                            />
                            {dateToLocal(BlogDetails.insertDate)}
                          </h2>
                        </div>{" "}
                      </div>
                      <div
                        className="flex flex-wrap w-46.5 h-16 shadow-[0px_0px_50px_0px_#0000000D] rounded-2xl gap-4 dark:bg-custom-gray-6
"
                      >
                        <img
                          src={face}
                          alt=""
                          className="w-37.5 h-37.5 -mr-10.5 -mt-10.5 rounded-2xl"
                        />
                        <Link
                          to={`/teacherDetail/${BlogDetails.addUserId}`}
                          className="text-BigText dark:text-AsatidBartar text-[16px] font-bold flex items-center mb-10.25 -mr-7.25"
                        >
                          {BlogDetails.addUserFullName}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center">
                  <div className="w-210.5 h-140.25 flex flex-col justify-center max-sm:mt-20 max-sm:mb-20">
                    <h1 className="text-BigText text-2xl font-bold dark:text-white-400">
                      چگونه اموزش ببینیم ؟
                    </h1>

                    <h2 className="text-Text text-[16px] dark:text-white-300">
                      فرض کنید شما در حال خواندن یک کتاب هستید، در صفحه 30 یک
                      چیزی را متوجه نشدین. در حالت عادی شما به یک صفحه قبل
                      میروید و دوباره خواندن را شروع میکنید و فرض کنید در صفحه
                      40 هم دقیقا همین اتفاق میافتد و به یک صفحه قبل برمیگردید و
                      دوباره خواندن را شروع میکنید و تا رسیدن به آخرین صفحه این
                      کتاب این چرخه بارها و بارها اتفاق میافتد. نکته و البته
                      جواب ما اینجاست که شما اگر در صفحه 30 نکته را متوجه نشدین،
                      برای رسیدن به درک عمیق باید به جای صفحه قبلی، به صفحه 1
                      کتاب برگردین و کتاب را از اول دوباره بخوانید، دوباره اگر
                      در صفحه 50 نکته ای را متوجه نشدین، دوباره کتاب را از اول
                      شروع کنید. شما تا پایان این کتاب به درک عمیق اون مطلبی که
                      قرار بود آموزش ببینید میرسید.
                    </h2>
                    <h2 className="text-Text text-[16px] dark:text-white-300 ">
                      افزایش انرژی: کافئین به‌عنوان یک محرک عصبی عمل می‌کند و با
                      ورود به جریان خون، کافئین به مغز می‌رود و سیستم عصب مرکزی
                      را تحریک می‌کند. این احتشام ممکن است احساس افزایش انرژی و
                      کاهش خستگی را در شما به ارمغان بیاورد.
                    </h2>
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center">
                  <div className="w-210.5 h-120 rounded-3xl flex justify-center">
                    <img src={vidio} alt="" />
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center mt-5 max-md:mt-20  ">
                  <div className="flex justify-center w-210.5 h-32 flex-col gap-4">
                    <h3 className="font-normal text-[16px] text-Text dark:text-white-400">
                      {" "}
                      مثال برای آموزش از روی کتاب بود ولی برای ویدئو یا پادکست
                      یا هر آنچه که میتوانید از آن مطلبی یاد بگیرید هم صدق
                      میکند. شما در مثال بالا با هر بار از نو آموزش دیدن، هم
                      مطلب را مرور میکنید و هم نکته هایی مهم که در طول آموزش
                      متوجه نشده بودین را متوجه میشوید و این اصل قضیه است.
                    </h3>
                    <h3 className="font-normal text-[16px] text-Text dark:text-white-200">
                      {" "}
                      امیدوارم مقاله مفیدی برای شما واقع بوده باشه.
                    </h3>
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center flex-wrap">
                  <div className="w-210.5 h-16 flex flex-wrap justify-between bg-white-400 dark:bg-custom-gray-1  rounded-2xl pt-4 pr-6 pb-4 pl-6">
                    <div className="flex flex-wrap gap-1">
                      <img src={share} alt="" className="h-5 w-5" />
                      <h2 className="font-bold text-Text text-[16px] text-white-400 ">
                        اشتراک گذاری
                      </h2>
>>>>>>> feature/editDarkModeM
                    </div>
                    <div className="flex items-center gap-1">
                      <img src={calender} alt="" className="w-4 h-4" />
                      <span className="text-sm text-custom-blue-2">{dateToLocal(BlogDetails.insertDate)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shadow rounded-2xl p-2">
                    <img src={face} alt="" className="w-10 h-10 rounded-xl" />
                    <span className="font-bold text-sm">{BlogDetails.addUserFullName}</span>
                  </div>
                </div>
<<<<<<< HEAD
              </div>
            </div>

            {/* متن بلاگ */}
            <div className="mt-10 flex flex-col gap-4">
              <h1 className="text-xl font-bold">چگونه اموزش ببینیم ؟</h1>
              <p className="text-base text-gray-600 leading-8">
                فرض کنید شما در حال خواندن یک کتاب هستید، در صفحه 30 یک چیزی را متوجه نشدین...
              </p>
              <p className="text-base text-gray-600 leading-8">
                افزایش انرژی: کافئین به‌عنوان یک محرک عصبی عمل می‌کند...
              </p>
            </div>

            {/* ویدیو */}
            <div className="mt-8 w-full flex justify-center">
              <img src={vidio} alt="" className="w-full max-w-3xl rounded-3xl" />
            </div>

            {/* متن پایانی */}
            <div className="mt-6 flex flex-col gap-3">
              <p className="text-base text-gray-600 leading-8">
                مثال برای آموزش از روی کتاب بود ولی برای ویدئو یا پادکست هم صدق میکند.
              </p>
              <p className="text-base text-gray-600">امیدوارم مقاله مفیدی برای شما واقع بوده باشه.</p>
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

            {/* امتیاز و لایک */}
            <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4 flex-wrap">
                <img src={star} alt="" className="h-6" />
                <span className="text-sm">امتیاز {BlogDetails.currentView} نفر</span>
                <button className="px-4 py-2 rounded-full text-xs text-white bg-BlueForSomeicons">
                  ثبت دیدگاه
                </button>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-sm">آیا از این مقاله راضی بودید؟</span>
                <div className="flex gap-3">
                  <div className="flex items-center gap-1 bg-[#eceff1] rounded-full px-4 py-2">
                    <Like1 />
                    <span>{BlogDetails.currentLikeCount}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-[#eceff1] rounded-full px-4 py-2">
                    <Disslike />
                    <span>{BlogDetails.currentDissLikeCount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* بخش کامنت‌ها */}
            <div className="mt-10 mb-10">
              <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col gap-6">
                <h2 className="font-bold text-2xl text-center">نظر کاربران درباره این مقاله</h2>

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
                      className="w-full h-24 rounded-xl outline-none resize-none border-2 border-[#cfd8dc] text-gray-400 p-3 text-base"
                    />
                    <ErrorMessage name="describe" component="span" className="text-red-600 text-sm" />
                    <div className="flex justify-center">
                      <button
                        type="submit"
                        className="px-6 py-3 rounded-full text-xs text-white bg-BlueForSomeicons"
                      >
                        ارسال
                      </button>
                    </div>
                  </Form>
                </Formik>

                <div className="flex flex-col gap-5">
                  {isLoadingComment ? (
                    <p className="text-green-400 text-center">درحال فراخوانی دیتا</p>
                  ) : (
                    <>
                      {BlogComment.slice(0, visibleCount).map((comment) => (
                        <div key={comment.id} className="flex flex-col gap-2 border-b pb-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                              <img src={face2} alt="" className="w-10 h-10 rounded-full" />
                              <span className="font-medium">{comment.addUserFullName}</span>
                            </div>
                            <span className="text-sm text-gray-400">2 روز پیش</span>
                          </div>
                          <p className="text-gray-600 text-sm leading-7">{comment.describe}</p>
                          <div className="flex gap-4">
                            <div className="flex items-center gap-1">
                              <span className="text-red-400 text-sm">{comment.currentLikeCount}</span>
                              <img src={hart} alt="" className="w-4 h-4" />
                            </div>
                            <div className="flex items-center gap-1 cursor-pointer">
                              <span className="text-sm text-gray-500">پاسخ</span>
                              <img src={message} alt="" className="w-4 h-4" />
                            </div>
=======
                <div className="w-full h-fit flex justify-center mt-5 ">
                  <div className="w-210.5 h-12 flex flex-wrap justify-between ">
                    <div className="flex flex-wrap w-100 h-13 gap-4 ">
                      <img src={star} alt="" className="w-38 h-6" />
                      <h3 className="text-BigText text-[16px] font-medium  mt-0.5 dark:text-white-400">
                        امتیار{BlogDetails.currentView}نفر
                      </h3>
                      <button className="w-20.25 h-8 rounded-[80px] pt-1.75 pr-1.5 pb-1.5 pl-1.5 text-[12px] text-white-100 bg-BlueForSomeicons  ">
                        ثبت دیدگاه
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-6  -mt-4">
                      <h2 className="font-medium text-[16px] text-Text dark:text-white-400 ">
                        آیا از این مقاله راضی بودید؟
                      </h2>
                      <div className="flex flex-wrap  gap-4">
                        <div className="w-20.75 h-12 flex flex-wrap gap-1.5 bg-[#eceff1] rounded-[50px] ">
                          <div className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all flex flex-wrap items-center mr-4">
                            <Like1 />
>>>>>>> feature/editDarkModeM
                          </div>
                          <h3 className=" mt-3">
                            {" "}
                            {BlogDetails.currentLikeCount}
                          </h3>
                        </div>
<<<<<<< HEAD
                      ))}

                      {visibleCount < BlogComment.length && (
                        <div className="flex justify-center mt-2">
                          <button
                            onClick={() => setVisibleCount(visibleCount + 3)}
                            className="px-6 py-2 rounded-full text-xs text-white bg-BlueForSomeicons"
                          >
                            نمایش بیشتر
                          </button>
=======
                        <div className="w-20.75 h-12 flex flex-wrap gap-1.5 bg-[#eceff1] rounded-[50px]">
                          <div className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all flex flex-wrap items-center mr-4">
                            <Disslike />
                          </div>
                          <h3 className=" mt-3">
                            {" "}
                            {BlogDetails.currentDissLikeCount}
                          </h3>
>>>>>>> feature/editDarkModeM
                        </div>
                      )}
                    </>
                  )}
                </div>
<<<<<<< HEAD
              </div>
            </div>
          </>
        ) : (
          <p className="text-center mt-10">دیتایی برای نمایش وجود ندارد.</p>
        )}
=======

                <div className="w-full h-fit flex flex-col  mt-10">
                  <div className="flex justify-center">
                    <div className="flex w-210 h-fit shadow-[0px_0px_50px_0px_#0000000D] flex-col rounded-3xl md:w-175 sm:w-160 max-2xl:w-140 max-xl:w-120 max-lg:w-110 max-md:w-100 max-sm:w-80">
                      <h2 className="font-bold text-2xl flex justify-center mt-7 dark:text-white-400">
                        نظر کاربران درباره این مقاله
                      </h2>

                      <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmitComment}
                      >
                        <Form className="flex flex-col justify-center gap-5 mt-10">
                          <Field
                            as="textarea"
                            name="describe"
                            placeholder="متن کامنت"
                            className="w-194.75 text-[16px] h-25 rounded-[10px] resize-none dark:bg-custom-gray-6 outline-0 border-2 border-[#cfd8dc] text-gray-400 flex justify-center mr-3.5 pr-2 md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
                          />
                          <ErrorMessage
                            name="describe"
                            component="span"
                            className="text-red-700 mr-14"
                          />
                          <div className="flex justify-center md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70">
                            <button
                              type="submit"
                              className="w-21 h-12 rounded-[80px] pt-3 pr-6 pb-2.5 pl-6 text-[12px] text-white-100 bg-BlueForSomeicons flex justify-center"
                            >
                              ارسال
                            </button>
                          </div>
                        </Form>
                      </Formik>

                      <div className="flex flex-col gap-5 mt-5">
                        {isLoadingComment ? (
                          <p className="text-green-400">درحال فراخوانی دیتا</p>
                        ) : (
                          <>
                            {BlogComment.slice(0, visibleCount).map(
                              (comment) => (
                                <div
                                  key={comment.id}
                                  className="w-194.75 flex-wrap justify-between mr-10 md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
                                >
                                  <div className="flex flex-wrap justify-between">
                                    <div className="flex flex-wrap gap-3">
                                      <img src={face2} alt="" />
                                      <h2 className="text-black mt-1.5 dark:text-white-400">
                                        {comment.addUserFullName}
                                      </h2>
                                    </div>
                                    <h2 className="text-Text dark:text-white-400">2روز پیش</h2>
                                  </div>
                                  <h2 className="mt-2.5 text-Text dark:text-shadow-custom-blue-3-dark">
                                    {comment.describe}
                                  </h2>
                                  <div className="flex flex-wrap gap-3">
                                    <div className="mt-4 flex flex-wrap gap-2">
                                      <h2 className="text-custom-red-1 text-[16px]">
                                        {comment.currentLikeCount}
                                      </h2>
                                      <img src={hart} alt="" />
                                    </div>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                      <h2 className="text-Text text-[16px] dark:text-white-400">
                                        پاسخ
                                      </h2>
                                      <img src={message} alt="" />
                                    </div>
                                  </div>
                                </div>
                              ),
                            )}

                            {visibleCount < BlogComment.length && (
                              <div className="flex justify-center mt-4 mb-6">
                                <button
                                  onClick={() =>
                                    setVisibleCount(visibleCount + 3)
                                  }
                                  className="w-30 h-10 rounded-[80px] text-[12px] text-white-100 bg-BlueForSomeicons"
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
                </div>
              </>
            ) : (
              <p>دیتایی برای نمایش وجود ندارد.</p>
            )}
          </div>
        </div>
>>>>>>> feature/editDarkModeM
      </div>

      <Footer />
    </>
  );
};

export default blogdetail;