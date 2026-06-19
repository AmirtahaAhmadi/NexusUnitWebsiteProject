import React, { useEffect, useState } from "react";
import { Link, Outlet, useParams } from "react-router-dom";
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

const BlogDetail = () => {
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
      const response = await NewsBlogDetail({ Id });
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
      await addComment(id, "", "", values.describe, userInfo.id);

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

      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <div className="w-full h-fit flex justify-center mt-8 ">
          <Outlet />

          <div className="flex w-full h-fit justify-center flex-col">
            {!isLoadingDetail && BlogDetails ? (
              <>
                <div className="text-black w-7xl h-85 flex gap-8 justify-center md:mr-30">
                  <img src={photo2} alt="" className="w-128.75 h-85" />

                  <div className="absolute flex w-fit items-center rounded-3xl right-26.75 top-34.75 bg-[#FFFFFF] py-2 px-3 gap-1">
                    <div className="w-6 select-none">
                      <Hearts />
                    </div>
                    <div className="text-khoshRed">12</div>
                  </div>

                  <div className="flex flex-col 2xl:w-200 md:w-100">
                    <h2 className="text-[32px]">
                      {BlogDetails.title}
                    </h2>
                    <p>{BlogDetails.describe}</p>

                    <div className="flex gap-6">
                      <img src={eyes} className="w-3.5 h-3.5 mt-1" />
                      <span>{BlogDetails.currentView} بازدید</span>

                      <img src={calender} className="w-3.5 h-3.5 mt-1" />
                      <span>{dateToLocal(BlogDetails.insertDate)}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <img src={face} className="w-10 h-10 rounded-2xl" />
                      <Link to={`/teacherDetail/${BlogDetails.addUserId}`}>
                        {BlogDetails.addUserFullName}
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="mt-10">
                  <h1>چگونه آموزش ببینیم ؟</h1>
                  <p>{BlogDetails.describe}</p>
                </div>

                <div className="mt-6">
                  <img src={vidio} alt="" />
                </div>

                <div className="mt-10">
                  <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmitComment}
                  >
                    <Form>
                      <Field
                        as="textarea"
                        name="describe"
                        placeholder="متن کامنت"
                        className="w-full h-24 border"
                      />
                      <ErrorMessage name="describe" component="span" />

                      <button type="submit">
                        ارسال
                      </button>
                    </Form>
                  </Formik>

                  {BlogComment.slice(0, visibleCount).map((comment) => (
                    <div key={comment.id}>
                      <p>{comment.addUserFullName}</p>
                      <p>{comment.describe}</p>
                    </div>
                  ))}

                  {visibleCount < BlogComment.length && (
                    <button
                      onClick={() => setVisibleCount(visibleCount + 3)}
                    >
                      نمایش بیشتر
                    </button>
                  )}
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

export default BlogDetail;