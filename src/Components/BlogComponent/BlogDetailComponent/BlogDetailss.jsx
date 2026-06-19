import React, { useEffect, useState } from "react";
import { Link, Outlet, useParams } from "react-router-dom";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";

import { NewsBlogDetail } from "../../../core/Interceptor/Services/BlogDetailsServices/get";
import { getUserProfileInfo } from "../../../core/Interceptor/Services/DashboardServices/get";
import { addComment } from "../../../core/Interceptor/Services/BlogDetailsServices/post";

import Navbar from "../../Navbar";
import Footer from "../../Footer/Footer";

import photo2 from "../../../assets/Rectangle 34.png";
import eyes from "../../../assets/eye.png";
import calender from "../../../assets/calendar-2.png";
import face from "../../../assets/Rectangle 16.png";
import vidio from "../../../assets/Frame.png";
import face2 from "../../../assets/Unsplash-Avatars_0005s_0017_harps-joseph-tAvpDE7fXgY-unsplash(1).png";
import hart from "../../../assets/heart.png";
import message from "../../../assets/messages-2.png";

import Disslike from "../../../icons/Dislike";
import Like1 from "../../../icons/Like";
import Hearts from "../../../icons/Hearts";

const BlogDetail = () => {
  const { id } = useParams();

  const [BlogDetails, setBlogDetails] = useState(null);
  const [BlogComment, setBlogComment] = useState([]);
  const [visibleCount, setVisibleCount] = useState(3);

  const [userInfo, setUserInfo] = useState({});

  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [isLoadingComment, setIsLoadingComment] = useState(false);

  const dateToLocal = (a) => new Date(a).toLocaleDateString("fa-IR");

  const validationSchema = Yup.object({
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const initialValues = { describe: "" };

  useEffect(() => {
    (async () => {
      const res = await getUserProfileInfo();
      setUserInfo(res.data);
    })();
  }, []);

  useEffect(() => {
    fetchDetail(id);
    fetchComments(id);
  }, [id]);

  const fetchDetail = async (Id) => {
    setIsLoadingDetail(true);
    try {
      const res = await NewsBlogDetail({ Id });
      const item = res.data.news.find((x) => x.id === Id);
      setBlogDetails(item);
    } finally {
      setIsLoadingDetail(false);
    }
  };

  const fetchComments = async (newsId) => {
    setIsLoadingComment(true);
    try {
      const res = await NewsBlogDetail({ NewsId: newsId });
      setBlogComment(res.data.news);
    } finally {
      setIsLoadingComment(false);
    }
  };

  const handleSubmitComment = async (values, { resetForm }) => {
    await addComment(id, "", "", values.describe, userInfo.id);

    const newComment = {
      id: Date.now(),
      describe: values.describe,
      addUserFullName: userInfo.userName || "کاربر",
      currentLikeCount: 0,
    };

    setBlogComment((prev) => [newComment, ...prev]);
    resetForm();
  };

  if (isLoadingDetail || !BlogDetails) {
    return <p className="text-center mt-10">در حال بارگذاری...</p>;
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 pt-8">
        <Outlet />

        {/* Header */}
        <div className="flex flex-col md:flex-row gap-6 mt-8">
          <div className="relative md:w-1/2">
            <img src={photo2} className="rounded-2xl w-full" />
            <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-2xl flex items-center gap-1">
              <Hearts />
              <span>12</span>
            </div>
          </div>

          <div className="md:w-1/2 flex flex-col gap-3">
            <h1 className="text-2xl font-bold">{BlogDetails.title}</h1>
            <p>{BlogDetails.describe}</p>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <img src={eyes} />
              {BlogDetails.currentView} بازدید
            </div>

            <div className="flex items-center gap-2 text-sm">
              <img src={calender} />
              {dateToLocal(BlogDetails.insertDate)}
            </div>
          </div>
        </div>

        {/* Video */}
        <div className="my-10 flex justify-center">
          <img src={vidio} className="rounded-2xl max-w-3xl w-full" />
        </div>

        {/* Likes */}
        <div className="flex justify-between items-center my-6">
          <div className="flex gap-3">
            <Like1 /> {BlogDetails.currentLikeCount}
            <Disslike /> {BlogDetails.currentDissLikeCount}
          </div>
        </div>

        {/* Comments */}
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">نظرات کاربران</h2>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmitComment}
          >
            <Form className="flex flex-col gap-3">
              <Field
                as="textarea"
                name="describe"
                className="border p-3 rounded-xl"
                placeholder="نظر شما..."
              />
              <ErrorMessage name="describe" className="text-red-500" />

              <button
                type="submit"
                className="bg-blue-500 text-white py-2 rounded-xl"
              >
                ارسال
              </button>
            </Form>
          </Formik>

          {isLoadingComment ? (
            <p>در حال دریافت...</p>
          ) : (
            BlogComment.slice(0, visibleCount).map((c) => (
              <div key={c.id} className="border-b py-3">
                <div className="flex items-center gap-2">
                  <img src={face2} className="w-8 h-8 rounded-full" />
                  <span>{c.addUserFullName}</span>
                </div>
                <p>{c.describe}</p>
                <div className="flex gap-2 text-sm text-gray-500">
                  ❤️ {c.currentLikeCount}
                </div>
              </div>
            ))
          )}

          {visibleCount < BlogComment.length && (
            <button
              onClick={() => setVisibleCount((p) => p + 3)}
              className="mt-4 text-blue-500"
            >
              نمایش بیشتر
            </button>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default BlogDetail;