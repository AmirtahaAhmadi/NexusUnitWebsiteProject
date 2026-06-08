import React from "react";

import { Link, Outlet, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { NewsBlogDetail } from "../../../core/Interceptor/Services/BlogDetailsServices/get";
import photo2 from "../../../assets/photo2.png";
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
import like from "../../../assets/like.png";
import dislike from "../../../assets/dislike.png";
import star from "../../../assets/Stars.png";
import Navbar from "../../Navbar";
import Footer from "../../Footer/Footer";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import { getUserProfileInfo } from "../../../core/Interceptor/Services/DashboardServices/get";

const CoursesPage = () => {
  const validationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("متن کامنت الزامی است"),
  });


  const initialValues = {
    title: "",
    describe: "",
  };
  const [isLoadingid, setIsLoadingid] = useState(false);
  const [userInfo, setUserInfo] = useState([]);
  const fetchUserInfo = async () => {
    setIsLoadingid(true);
    try {
      const response = await getUserProfileInfo();
      setUserInfo(response.data);
      console.log("دیتا:", response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingid(false);
    }
  };
  useEffect(() => {
    fetchUserInfo();
  }, []);
  const ValidationSchema = Yup.object({
    comment: Yup.string().required("کامنت را نمیتوانید خالی بزارید"),
  });
  const { id } = useParams();
  const { NewsId } = useParams();
  const dateToLocal = (a) => {
    const d = new Date(a);
    const f = d.toLocaleDateString("fa-IR");
    return f;
  };

  const [BlogDetails, setBlogDetails] = useState([]);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const fetchDetail = async (Id) => {
    setIsLoadingDetail(true);
    try {
      const response = await NewsBlogDetail({ Id: Id });
      const newsItem = response.data.news.find((item) => item.id === Id);
      setBlogDetails(newsItem);
      console.log("دیتای دریافتی از سرور:", newsItem);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingDetail(false);
    }
  };
  useEffect(() => {
    fetchDetail(id);
  }, [id]);
  const [BlogComment, setBlogComment] = useState([]);
  const [isLoadingComment, setisLoadingComment] = useState(false);
  const fetchBlogComment = async (NewsId) => {
    setisLoadingComment(true);
    try {
      const response = await NewsBlogDetail({ NewsId: NewsId });

      setBlogComment([response.data.news[0]]);

      console.log("دیتای دریافتی از سرور:", [response.data.news[0]]);
    } catch (error) {
      console.error(error);
    } finally {
      setisLoadingComment(false);
    }
  };
  useEffect(() => {
    fetchBlogComment(NewsId);
  }, [NewsId]);

  return (
    <>
      <div className="flex justify-center">
        <Navbar />
      </div>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <div className="w-full h-fit flex justify-center mt-8 ">
          <Outlet />

          <div className="flex w-full h-fit justify-center flex-col">
            {!isLoadingDetail && BlogDetails ? (
              <>
                <div className="text-black w-7xl h-85  flex gap-8  justify-center md:mr-30  max-2xl:w-2xl max-2xl:flex max-2xl:justify-center max-md:flex max-md:flex-col max-md:mr-30 max-sm:mr-15 max-md:mt-5 ">
                  <img
                    src={photo2}
                    alt=""
                    className="w-128.75 h-85 mr-47.75 2xl:w-128.75 lg:w-100 lg:mr-0 md:mr-0  sm:w-60 sm:mr-0  max-2xl:w-50 max-2xl:mr-90 max-md:mr-0   "
                  />
                  <div className="flex flex-col 2xl:w-200 md:w-100">
                    <div className="flex flex-col w-183.25 h-64.5 gap-3">
                      <h2 className="text-[32px] 2xl:w-200 md:w-100 sm:w-80 max-2xl:w-50">
                        {BlogDetails.title}
                      </h2>
                      <p className="lg:w-125   md:w-80 sm:w-60 max-2xl:w-50">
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
                        className="flex flex-wrap w-46.5 h-16 shadow-[0px_0px_50px_0px_#0000000D] rounded-2xl gap-4
"
                      >
                        <img
                          src={face}
                          alt=""
                          className="w-37.5 h-37.5 -mr-10.5 -mt-10.5 rounded-2xl"
                        />
                        <h3 className="text-BigText text-[16px] font-bold flex items-center mb-10.25 -mr-7.25">
                          {BlogDetails.addUserFullName}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center">
                  <div className="w-210.5 h-140.25 flex flex-col justify-center max-sm:mt-20 max-sm:mb-20">
                    <h1 className="text-BigText text-2xl font-bold">
                      چگونه اموزش ببینیم ؟
                    </h1>

                    <h2 className="text-Text text-[16px] ">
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
                    <h2 className="text-Text text-[16px] ">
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
                    <h3 className="font-normal text-[16px] text-Text">
                      {" "}
                      مثال برای آموزش از روی کتاب بود ولی برای ویدئو یا پادکست
                      یا هر آنچه که میتوانید از آن مطلبی یاد بگیرید هم صدق
                      میکند. شما در مثال بالا با هر بار از نو آموزش دیدن، هم
                      مطلب را مرور میکنید و هم نکته هایی مهم که در طول آموزش
                      متوجه نشده بودین را متوجه میشوید و این اصل قضیه است.
                    </h3>
                    <h3 className="font-normal text-[16px] text-Text">
                      {" "}
                      امیدوارم مقاله مفیدی برای شما واقع بوده باشه.
                    </h3>
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center flex-wrap">
                  <div className="w-210.5 h-16 flex flex-wrap justify-between bg-white-400 rounded-2xl pt-4 pr-6 pb-4 pl-6">
                    <div className="flex flex-wrap gap-1">
                      <img src={share} alt="" className="h-5 w-5" />
                      <h2 className="font-bold text-Text text-[16px]">
                        اشتراک گذاری
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-4">
                      <img src={faceBook} alt="" />
                      <img src={toueter} alt="" />
                      <img src={instagram} alt="" />
                    </div>
                  </div>
                </div>
                <div className="w-full h-fit flex justify-center mt-5 ">
                  <div className="w-210.5 h-12 flex flex-wrap justify-between ">
                    <div className="flex flex-wrap w-100 h-13 gap-4 ">
                      <img src={star} alt="" className="w-38 h-6" />
                      <h3 className="text-BigText text-[16px] font-medium  mt-0.5">
                        امتیار{BlogDetails.currentView}نفر
                      </h3>
                      <button className="w-20.25 h-8 rounded-[80px] pt-1.75 pr-1.5 pb-1.5 pl-1.5 text-[12px] text-white-100 bg-BlueForSomeicons  ">
                        ثبت دیدگاه
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-6  -mt-4">
                      <h2 className="font-medium text-[16px] text-Text ">
                        آیا از این مقاله راضی بودید؟
                      </h2>
                      <div className="flex flex-wrap  gap-4">
                        <div className="w-20.75 h-12 flex flex-wrap gap-1.5 bg-[#eceff1] rounded-[50px] ">
                          <img
                            src={like}
                            alt=""
                            className="w-6 h-6 mr-4 mt-3"
                          />
                          <h3 className=" mt-3">
                            {" "}
                            {BlogDetails.currentLikeCount}
                          </h3>
                        </div>
                        <div className="w-20.75 h-12 flex flex-wrap gap-1.5 bg-[#eceff1] rounded-[50px]">
                          <img
                            src={dislike}
                            alt=""
                            className="w-6 h-6 mr-4 mt-3"
                          />
                          <h3 className=" mt-3">
                            {" "}
                            {BlogDetails.currentDissLikeCount}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full h-fit flex flex-col  mt-10">
                  <div className="flex justify-center">
                    <div className="flex  w-210  h-222.75 shadow-[0px_0px_50px_0px_#0000000D] flex-col rounded-3xl md:w-175 sm:w-160 max-2xl:w-140 max-xl:w-120 max-lg:w-110 max-md:w-100 max-sm:w-80 ">
                      {" "}
                      <h2 className="font-bold text-2xl flex justify-center mt-7">
                        نظر کاربران درباره این مقاله
                      </h2>
                      <div className="flex w-194.5 h-142.5  flex-col">
                        {isLoadingComment ? (
                          <p className="text-green-400">درحال فراخوانی دیتا</p>
                        ) : (
                          <>
                            <div className="w-194.74 h-139.25 flex flex-col   gap-5  2xl:gap-12 max-lg:gap-10  max-sm:gap-15  max-md:gap-15  max-xl:gap-10  max-2xl:gap-14">
                              {BlogComment.map((comment) => (
                                <>
                                  <>
                                    {isLoadingid ? (
                                      <p className="text-sm">
                                        درحال فراخوانی دیتا...
                                      </p>
                                    ) : (
                                      <div className="text-BigText "></div>
                                    )}
                                    <Formik
                                      initialValues={initialValues}
                                      validationSchema={validationSchema}
                                      // onSubmit={}
                                    >
                                      <Form className="flex flex-col justify-center gap-5 mt-10">
                                        <Field
                                          as="textarea"
                                          name="describe"
                                          id="describe"
                                          placeholder="متن کامنت"
                                          className="w-194.75 text-[16px] h-25 rounded-[10px] outline-0 border-2 border-[#cfd8dc] text-gray-400 flex justify-center mr-3.5 pr-2 md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
                                        />

                                        <ErrorMessage
                                          name="describe"
                                          component={"span"}
                                          className="text-red-700 mr-14"
                                        />

                                        <div className="flex justify-center">
                                          <button
                                            type="submit"
                                            className="w-21 h-12 rounded-[80px] pt-3 pr-6 pb-2.5 pl-6 text-[12px] text-white-100 bg-BlueForSomeicons flex justify-center"
                                          >
                                            ارسال
                                          </button>
                                        </div>
                                      </Form>
                                    </Formik>
                                  </>
                                  <div
                                    key={comment.id}
                                    className="w-194.75 h-25 flex-wrap justify-between mr-10  md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
                                  >
                                    <div className="flex flex-wrap justify-between">
                                      <div className="flex flex-wrap  gap-3">
                                        <img src={face2} alt="" />
                                        <h2 className="text-black mt-1.5">
                                          {comment.addUserFullName}
                                        </h2>
                                      </div>{" "}
                                      <h2 className="text-Text">2روز پیش</h2>
                                    </div>
                                    <h2 className="mt-2.5 text-Text">
                                      {comment.describe}
                                    </h2>
                                    <div className="flex flex-wrap gap-3">
                                      <div className="mt-4 flex flex-wrap gap-2">
                                        <h2 className="text-custom-red-1 text-[16px] ">
                                          {comment.currentLikeCount}
                                        </h2>{" "}
                                        <img src={hart} alt="" />
                                      </div>
                                      <div className="mt-4 flex flex-wrap gap-2">
                                        <h2 className=" text-Text text-[16px] ">
                                          {" "}
                                          پاسخ
                                        </h2>{" "}
                                        <img src={message} alt="" />
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    key={comment.id}
                                    className="w-194.75 h-25 flex-wrap justify-between mr-10  md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
                                  >
                                    <div className="flex flex-wrap justify-between">
                                      <div className="flex flex-wrap  gap-3">
                                        <img src={face2} alt="" />
                                        <h2 className="text-black mt-1.5">
                                          {comment.addUserFullName}
                                        </h2>
                                      </div>{" "}
                                      <h2 className="text-Text">2روز پیش</h2>
                                    </div>
                                    <h2 className="mt-2.5 text-Text">
                                      {comment.describe}
                                    </h2>
                                    <div className="flex flex-wrap gap-3">
                                      <div className="mt-4 flex flex-wrap gap-2">
                                        <h2 className="text-custom-red-1 text-[16px] ">
                                          {comment.currentLikeCount}
                                        </h2>{" "}
                                        <img src={hart} alt="" />
                                      </div>
                                      <div className="mt-4 flex flex-wrap gap-2">
                                        <h2 className=" text-Text text-[16px] ">
                                          {" "}
                                          پاسخ
                                        </h2>{" "}
                                        <img src={message} alt="" />
                                      </div>
                                    </div>
                                  </div>
                                  <div
                                    key={comment.id}
                                    className="w-194.75 h-25 flex-wrap justify-between mr-10  md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
                                  >
                                    <div className="flex flex-wrap justify-between">
                                      <div className="flex flex-wrap  gap-3">
                                        <img src={face2} alt="" />
                                        <h2 className="text-black mt-1.5">
                                          {comment.addUserFullName}
                                        </h2>
                                      </div>{" "}
                                      <h2 className="text-Text">2روز پیش</h2>
                                    </div>
                                    <h2 className="mt-2.5 text-Text">
                                      {comment.describe}
                                    </h2>
                                    <div className="flex flex-wrap gap-3">
                                      <div className="mt-4 flex flex-wrap gap-2">
                                        <h2 className="text-custom-red-1 text-[16px] ">
                                          {comment.currentLikeCount}
                                        </h2>{" "}
                                        <img src={hart} alt="" />
                                      </div>
                                      <div className="mt-4 flex flex-wrap gap-2">
                                        <h2 className=" text-Text text-[16px] ">
                                          {" "}
                                          پاسخ
                                        </h2>{" "}
                                        <img src={message} alt="" />
                                      </div>
                                    </div>
                                  </div>
                                </>
                              ))}
                            </div>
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
      </div>
      <Footer />
    </>
  );
};

export default CoursesPage;
