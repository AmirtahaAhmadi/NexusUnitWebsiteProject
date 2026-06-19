import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";

import Navbar from "../../Navbar";
import Footer from "../../Footer/Footer";

import photo2 from "../../../assets/Rectangle 34.png";
import eyes from "../../../assets/eye.png";
import calender from "../../../assets/calendar-2.png";
import face from "../../../assets/Rectangle 16.png";
import face2 from "../../../assets/Unsplash-Avatars_0005s_0017_harps-joseph-tAvpDE7fXgY-unsplash(1).png";
import share from "../../../assets/share.png";
import vidio from "../../../assets/Frame.png";
import hart from "../../../assets/heart.png";
import message from "../../../assets/messages-2.png";
import star from "../../../assets/Stars.png";

import { NewsBlogDetail } from "../../../core/Interceptor/Services/BlogDetailsServices/get";
import { getUserProfileInfo } from "../../../core/Interceptor/Services/DashboardServices/get";
import { addComment } from "../../../core/Interceptor/Services/BlogDetailsServices/post";

import Disslike from "../../../icons/Dislike";
import Like1 from "../../../icons/Like";
import Hearts from "../../../icons/Hearts";

const BlogDetail = () => {
  const { id } = useParams();

  const [visibleCount, setVisibleCount] = useState(3);
  const [userInfo, setUserInfo] = useState({});
  const [blogDetails, setBlogDetails] = useState(null);
  const [blogComments, setBlogComments] = useState([]);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [loadingComment, setLoadingComment] = useState(false);

  const dateToLocal = (date) =>
    new Date(date).toLocaleDateString("fa-IR");

  const validationSchema = Yup.object({
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const fetchUserInfo = async () => {
    try {
      const res = await getUserProfileInfo();
      setUserInfo(res.data);
    } catch (e) {
      console.log(e);
    }
  };

  const fetchDetail = async (Id) => {
    setLoadingDetail(true);
    try {
      const res = await NewsBlogDetail({ Id });
      const item = res.data.news.find((x) => x.id === Id);
      setBlogDetails(item);
    } finally {
      setLoadingDetail(false);
    }
  };

  const fetchComments = async (newsId) => {
    setLoadingComment(true);
    try {
      const res = await NewsBlogDetail({ NewsId: newsId });
      setBlogComments(res.data.news);
    } finally {
      setLoadingComment(false);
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

      setBlogComments((prev) => [newComment, ...prev]);
      resetForm();
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  useEffect(() => {
    fetchDetail(id);
    fetchComments(id);
  }, [id]);

  return (
    <>
      <Navbar />

      <div className="w-full max-w-7xl mx-auto px-4 py-8">

        {!loadingDetail && blogDetails ? (
          <>
            {/* HEADER */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative w-full md:w-1/2">
                <img src={photo2} className="rounded-2xl w-full" />

                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-2xl flex items-center gap-2">
                  <Hearts />
                  <span>12</span>
                </div>
              </div>

              <div className="w-full md:w-1/2 flex flex-col gap-3">
                <h2 className="text-2xl font-bold">{blogDetails.title}</h2>
                <p className="text-gray-600">{blogDetails.describe}</p>

                <div className="flex justify-between text-sm">
                  <span>{blogDetails.currentView} بازدید</span>
                  <span>{dateToLocal(blogDetails.insertDate)}</span>
                </div>

                <div className="flex items-center gap-2">
                  <img src={face} className="w-10 h-10 rounded-xl" />
                  <Link to={`/teacherDetail/${blogDetails.addUserId}`}>
                    {blogDetails.addUserFullName}
                  </Link>
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="mt-10 space-y-4">
              <h2 className="text-xl font-bold">چگونه آموزش ببینیم؟</h2>

              <p className="text-gray-600 leading-7">
                فرض کنید شما در حال خواندن یک کتاب هستید...
              </p>

              <img src={vidio} className="rounded-2xl w-full max-w-3xl mx-auto" />
            </div>

            {/* LIKE */}
            <div className="flex justify-between items-center mt-8">
              <div className="flex gap-2 items-center">
                <Like1 />
                <span>{blogDetails.currentLikeCount}</span>
              </div>

              <div className="flex gap-2 items-center">
                <Disslike />
                <span>{blogDetails.currentDissLikeCount}</span>
              </div>
            </div>

            {/* COMMENTS */}
            <div className="mt-10">
              <h2 className="text-center text-xl font-bold mb-6">
                نظرات کاربران
              </h2>

              <Formik
                initialValues={{ describe: "" }}
                validationSchema={validationSchema}
                onSubmit={handleSubmitComment}
              >
                <Form className="flex flex-col gap-3">
                  <Field
                    as="textarea"
                    name="describe"
                    className="border p-3 rounded-xl"
                    placeholder="نظر شما"
                  />
                  <ErrorMessage name="describe" className="text-red-500" />

                  <button className="bg-blue-500 text-white py-2 rounded-xl">
                    ارسال
                  </button>
                </Form>
              </Formik>

              <div className="mt-6 space-y-4">
                {blogComments.slice(0, visibleCount).map((c) => (
                  <div key={c.id} className="border-b pb-3">
                    <div className="flex justify-between">
                      <span>{c.addUserFullName}</span>
                    </div>
                    <p className="text-gray-600">{c.describe}</p>
                  </div>
                ))}

                {visibleCount < blogComments.length && (
                  <button
                    onClick={() => setVisibleCount((p) => p + 3)}
                    className="text-blue-500 mt-4"
                  >
                    نمایش بیشتر
                  </button>
                )}
              </div>
            </div>
          </>
        ) : (
          <p className="text-center">دیتایی برای نمایش وجود ندارد</p>
        )}
      </div>

      <Footer />
    </>
  );
};

export default BlogDetail;