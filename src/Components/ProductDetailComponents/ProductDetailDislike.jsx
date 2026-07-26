import React, { useEffect, useState } from "react";
import DisslikeFalse from "../../icons/DislikeFalse";
import DisslikeTrue from "../../icons/DisslikeTrue";
import LikeFalse from "../../icons/LikeFalse";
import LikeTrue from "../../icons/LikeTrue";
import { AddCourseDissLikeCall } from "../../core/Interceptor/Services/AddCourseDissLinke/AddCourseDissLikeCall";
import { DeleteCourseDissLikeCall } from "../../core/Interceptor/Services/AddCourseDissLinke/DeleteCourseDissLikeCall";
import { AddCourseLikeCall } from "../../core/Interceptor/Services/AddCourseLike/AddCourseLikeCall";
import { deleteCourseLikeCall } from "../../core/Interceptor/Services/AddCourseLike/DeleteCourseLikeCall";
import GetCourseByID from "../../apiCore/GetCourseById";
import { useNavigate } from "react-router-dom";
import isAuthenticated from "../../StatusChecking/AuthenticationStatus";
import { toast } from "react-toastify";
const ProductDetailDislike = ({ courseId }) => {

  const nav = useNavigate()
  const [course, setCourse] = useState(false);
  const [loading, setLoading] = useState(false);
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


  const fetchCourse = async () => {
    try {
      setLoading(true);
      const res = await GetCourseByID(courseId);
      setCourse(res.data);
    } catch (err) {

      console.log("fetch error:", err);


    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [courseId]);


  const handleLike = async () => {
    if (loading) return;

    setLoading(true);

    try {
      if (course.userIsLiked) {

        await deleteCourseLikeCall(course.userLikeId);



      } else {

        const res = await AddCourseLikeCall(courseId);
        // console.log('res hey this is res',res)

        if (res.success == false && !isAuthenticated()) {
          handleNotAuthorized()
        }
      }

      await fetchCourse();
    } catch (err) {
      console.log("error for like:", err);
      setLoading(false);
    }
  };


  const handleDislike = async () => {
    if (loading) return;

    setLoading(true);

    try {
      if (course.userIsDissLike) {

        await DeleteCourseDissLikeCall(course.userDissLikeId);



      } else {

        const res = await AddCourseDissLikeCall(courseId);

        if (res.success == false && !isAuthenticated()) {
          handleNotAuthorized()
        }

      }

      await fetchCourse();
    } catch (err) {
      console.log("dislike error:", err);
      setLoading(false);
    }
  };



  return (
    <div className="flex gap-2">


      <div
        onClick={() => {

          handleLike()

        }}
        className='flex p-1 justify-center items-center gap-1.5 pt-1 
        bg-[#ECEFF1] cursor-pointer rounded-[50px] dark:bg-[#3f3f3f] w-[83px] '>
        {course.userIsLiked ? <LikeTrue />
          : <LikeFalse />}
        <div className="pt-1">{course.likeCount}</div>
      </div>


      <div
        onClick={() => {

          handleDislike()



        }}
        className='flex p-1 bg-[#ECEFF1] dark:bg-[#3f3f3f] gap-1.5 pt-2 justify-center
         items-center cursor-pointer rounded-[50px] w-[83px]'>
        {course.userIsDissLike ? <DisslikeTrue /> : <DisslikeFalse />}
        <div>{course.dissLikeCount}</div>
      </div>

    </div>
  );
};

export default ProductDetailDislike;
