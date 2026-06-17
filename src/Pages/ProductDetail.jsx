import React, { useEffect } from "react";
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

import Star from "../icons/Star";
import Like1 from "../icons/LikeFalse";
import Disslike from "../icons/DislikeFalse";
import { useState } from "react";
import { useRef } from "react";
import { useParams } from "react-router-dom";
import GetCourseByID from "../apiCore/GetCourseById";
import StarCreator from "../assets/StarCreator/StarCreator";
import DoreHayeMoshabeh from "../Components/DoreHayeMoshabeh";
import { getCourseWithPagination } from "../core/Interceptor/Services/LandingPageServices/get";
import { Card } from "../Components/Card";
import { GetCommentsByID } from "../core/Interceptor/Services/GeCommentsById/GetCommentsByID";
import { ToRound } from "../assets/MakeRound/MakeRound";
import Header from "../Components/LandingPage/LandingPageComponents/Header";
import Navbar from "../Components/Navbar";
import Like1 from "../icons/Like";
import Disslike from "../icons/Dislike";
import { getUserProfileInfo } from "../core/Interceptor/Services/DashboardServices/get";
import { addCourseComment } from "../core/Interceptor/Services/CoursesPageServices/postAddCourseFavorite";
const ProductDetail = () => {
  const { id } = useParams();
  const dateToLocal = (a) => {
    const d = new Date(a);
    return d.toLocaleDateString("fa-IR");
  };
  const [isLoadingid, setIsLoadingid] = useState(false);
  const [userInfo, setUserInfo] = useState({});

  const validationSchema = Yup.object({
    describe: Yup.string().required("متن کامنت الزامی است"),
  });

  const initialValues = {
    describe: "",
  };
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
  useEffect(() => {
    fetchUserInfo();
  }, []);

  const handleSubmitComment = async (values, { resetForm }) => {
    if (!userInfo.id) {
      alert("لطفاً ابتدا لاگین کنید");
      return;
    }

    const newComment = {
      id: Date.now().toString(),
      describe: values.describe,
      author: userInfo.fName + " " + userInfo.lName,
      likeCount: 0,
    };
    setGetComment((prev) => [newComment, ...prev]);
    resetForm();

    try {
      await addCourseComment(Number(id), values.describe, Number(userInfo.id));
    } catch (error) {
      console.error("خطا:", error.response?.data);
    }
  };
  const { id } = useParams();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  // //اضافه به لوکال استوریج
  // const AddtoBasket = ()=>{
  //      const Basket = JSON.parse(localStorage.getItem('basketlist')) || [];
  //     const FoundORnot = Basket.find((el)=> el === id)
  //     if(!FoundORnot){
  //         Basket.push(id)

  //         localStorage.setItem('basketlist', JSON.stringify(Basket))
  //                 // console.log("basketADded",Basket)
  //         setadded(true)
  //     }

  // }

  //تو سکت هست یا نه
  const [added, setadded] = useState(false);

  // //اولین چک برا نشون دادن ایکن
  // useEffect(()=>{
  //     const basket = JSON.parse(localStorage.getItem('basketlist')) || [];
  //     const checkit = basket.find((el)=> el === id)
  //     if(checkit){
  //       setadded(true)
  //     }

  // },[id])

  // //حذف از بسکت
  // const removeFromBasket = () => {
  //   const basket = JSON.parse(localStorage.getItem("basketlist")) || [];
  //   const checkBasket = basket.filter((el) => el !== id);
  //   localStorage.setItem("basketlist", JSON.stringify(checkBasket));
  //   setadded(false);
  // };

  // درحال لود
  const [isLoading, setisLoading] = useState(false);

  //لود شد یا نه
  const [loaded, setLoaded] = useState(false);
  const [similarLoaded, setsimilarLoaded] = useState(false);

  //برا تغییر سی اس اسه
  const line = useRef();

  // الکی
  const firstWidth = useRef();
  const SecondWidth = useRef();
  const ThirdWidth = useRef();
  const firstWidth = useRef();
  const SecondWidth = useRef();
  const ThirdWidth = useRef();

  //ای دی از لینک گرفته میشه

  //کورس میره این داخل
  const [course, setCourse] = useState([]);
  const [course, setCourse] = useState([]);

  //لیست تکنولوژی اینجا میره
  const [productDetailCategory, setProductDetailCategory] = useState([]);

  //پوزیش حرکت خط
  const [pos, setpos] = useState(15);

  // ویت دیو
  const [DivWidth, setDivWith] = useState(65);
  const [DivWidth, setDivWith] = useState(65);

  // رو کدوم خطه
  const [online, setONline] = useState(0);

  // کورس هایه مشابه میره این داخل
  const [similarCourses, setsimilarCourses] = useState([]);
  const [similarCourses, setsimilarCourses] = useState([]);

  //برایه دریافت کامنت ها
  const [getComments, setGetComment] = useState([]);
  const [loadedComment, setloadedComment] = useState(false);
  const [getComments, setGetComment] = useState([]);
  const [loadedComment, setloadedComment] = useState(false);

  // ایکن دوم
  const SecondIcon = () => {
    if (online == 1) {
      return;
    }

    setDivWith(SecondWidth.current.getBoundingClientRect().width);
    setpos(100);
    setONline(1);
  };
  //ایکن اول
  const firstIcon = () => {
    if (online == 0) {
      return;
    }
    setONline(0);
    setpos(15);
    setDivWith(firstWidth.current.getBoundingClientRect().width);
    setDivWith(firstWidth.current.getBoundingClientRect().width);
  };
  //ایکن سوم
  const thirdIcon = () => {
    if (online == 2) {
      return;
    }

    setpos(215);
    setDivWith(ThirdWidth.current.getBoundingClientRect().width);
    setONline(2);
    setDivWith(ThirdWidth.current.getBoundingClientRect().width);
    setONline(2);
  };

  // اینجا موقعیت داده میشه
  useEffect(() => {
    //  console.log('pos',pos)
    //  console.log('pos',pos)
    // console.log('id',id)
    line.current.style.right = pos + "px";
    line.current.style.width = DivWidth + "px";
  }, [pos, DivWidth]);

  //اینجا کورس کال میشه و گرفته میشه و کتگوریش گرفته میشه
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
      .catch((err) => {
        console.log(err.message);
      })
      .finally(() => {
        setisLoading(false);
      });
  }, [id]);

  // تایتل بالا نشون داده میشه
  useEffect(() => {
    if (loaded) {
      document.title = course?.googleTitle;
      console.log("course", course);
      // console.log("this one",productDetailCategory)
    }
  }, [course]);

  //دوره هایه مشابه گرفته میشه
  useEffect(() => {
    getCourseWithPagination({
      pageNumber: 1,
      rowOfPage: 6,
      listTech: productDetailCategory,
    })
      .then((res) => {
        // console.log("afte filter", res.data);
        setsimilarCourses(res.data.courseFilterDtos);
        setsimilarLoaded(true);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [productDetailCategory]);

  useEffect(() => {
    //گرفتن کامنتا
    GetCommentsByID(id)
      .then((respond) => {
        setGetComment(respond.data);
        console.log("respond", respond);
        setloadedComment(true);
      })
      .catch((err) => {
        console.error("error", err);
      });
  }, [id]);

  const [favOrNot, setfavOrNot] = useState(false);
  const [loaded1, setloaded1] = useState(false);

  //چک کردن فیوریت کورس و تشخیص فیوریت بودن یا نه
  useEffect(() => {
    const run = async () => {
      const result = await callmyFavoriteCourses(id);
      setfavOrNot(result);
      setloaded1(true);
    };

    run();
  }, [id, loaded1]);

  return (
    <div className="max-w-[1900px] flex justify-center mt-5 gap-4 flex-wrap mx-auto">
      <Navbar />
      <Navbar />
      <div className="w-[97%] mx-auto xl:mx-0   xl:w-[848px] flex flex-col">
        <div className="w-[100%] relative  rounded-[24px] overflow-hidden">
          <img src={img} />

          <div
            onClick={(e) =>
              Togglefavorite(
                e,
                course.courseId,
                favOrNot,
                loaded1,
                setfavOrNot,
                setloaded1,
              )
            }
            className="absolute flex w-fit items-center cursor-pointer rounded-[24px] right-4 top-4 bg-[#FFFFFF] py-2 px-3 gap-1">
            <div className="w-[24px] select-none">
              <Hearts state={favOrNot} />
            </div>
            <div className="text-khoshRed">12</div>
          </div>

          <div className="absolute flex w-fit items-center rounded-[24px] left-4 bottom-4 bg-[#FFFFFF] py-2 px-3 gap-1">
            <div className="w-[25px] select-none ">
              <Clock />
            </div>
            <div className="">120</div>
            <div className="">درس</div>
          </div>

          <div className="absolute flex w-fit items-center rounded-[24px] left-35 bottom-4 bg-[#FFFFFF] py-2 px-3 gap-1">
            <div className="w-[24px] select-none">
              {" "}
              <Note />
            </div>
            <div className="">120</div>
            <div className="">ساعت</div>
          </div>
        </div>
        {/* <div className="flex gap-2 border px-4">
  {loaded && course?.courseTech?.map((el,index) => (
    <div key={index}>{el.tech.techName} </div>
  ))}
</div> */}
        <div className=" font-bold text-[32px] my-8 ">
          {loaded && course?.title}
        </div>
        <div>{loaded && course?.describe}</div>

        <div className="flex justify-between flex-wrap">
          <div className="flex gap-3 my-5 justify-between items-center w-full  flex-wrap">
            <div className="flex  items-center gap-3">
              <div className="flex">
                {" "}
                <StarCreator num={course.currentRate} />
              </div>
              <div className="text-[16px] mt-1">
                {loaded && ToRound(course.courseRate)}
              </div>
              <div
                onClick={() => {
                  thirdIcon();
                }}
                className="font-bold text-[12px] px-4 py-2 bg-BlueForSomeicons text-white rounded-[80px] cursor-pointer">
                ثبت دیدگاه
              </div>
            </div>
            <div className="flex gap-2 ">
              <ProductDetailDislike
                disslikecount={course.dissLikeCount}
                courseId={course.courseId}
                currentUserDissLike={course.userIsDissLike}
                likecount={course.likeCount}
                currentUserLike={course.userIsLiked}
                userDissLikeId={course.userDissLikeId}
                userLikedId={course.userLikeId}
              />
              {/* {loaded &&  <ProductDetailDislike id={course.courseId}/>} */}
            </div>
          </div>
          <div></div>
        </div>
        <div className="border rounded-[24px] border-[#ECEFF1] bg-white ">
          <div className="   w-full   ">
            <div className="w-full  pt-5 px-5 flex mb-2 gap-5 font-bold text-[#607D8B] select-none">
              <div
                ref={firstWidth}
                className="cursor-pointer "
                onClick={() => {
                  firstIcon();
                }}>
                توضیحات
              </div>
              <div
                ref={SecondWidth}
                className="cursor-pointer"
                onClick={() => {
                  SecondIcon();
                }}>
                پیش‌نمایش‌ها
              </div>
              <div
                ref={ThirdWidth}
                className="cursor-pointer"
                onClick={() => {
                  thirdIcon();
                }}>
                نظرات کاربران
              </div>
            </div>

            <div className="w-[100%] mx-auto h-[1px] mt-1  bg-[#ECEFF1]  relative">
              <div
                ref={line}
                className="absolute w-[65px] bg-BlueForSomeicons h-[2px] transition-all duration-200  mb-8
               
               "></div>
            </div>
          </div>
          <div className="min-h-[200px]">
            <div className={`${online == 0 ? "flex flex-col" : "hidden"}`}>
              <div className="mt-4 px-4 font-bold text-[20px] color-[#263238]">
                {loaded && course.miniDescribe}{" "}
              </div>

              <div className="px-4 my-3 text-[16px] color-[#455A64] ">
                {loaded && course.describe}
              </div>
            </div>

            <div className={`${online == 2 ? "flex flex-col" : "hidden"}`}>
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
                    className="w-194.75 text-[16px] h-25 rounded-[10px] outline-0 border-2 border-[#cfd8dc] text-gray-400 flex justify-center mr-3.5 pr-2 md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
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

              {loadedComment &&
                getComments.map((el) => (
                  <div className="w-full overflow-auto max-h-[800] overflow-y-auto">
                    {" "}
                    <div className="flex gap-1 flex-col flex-col-reverse p-3  ">
                      <div
                        className="w-full relative
             rounded-[10px] text-[13px] p-3 pb-10 mb-1 "
                      >
                        {el.describe}

                        <div className="absolute   right-18 bottom-1  flex gap-2 items-center px-2 rounded-[10px] bg-[#ECEFF1]">
                          <div></div>
                          <img src={likeCat} alt="" />
                          <div className="pt-1.5 ">{el.likeCount}</div>
                        </div>

                        <div className="absolute  right-35 bottom-2 flex flex-row-reverse select-none cursor-pointer gap-2  items-center px-2 rounded-[10px]">
                          <div className="w-[15px]">
                            <img src={message} alt="" />{" "}
                          </div>
                          <div className=" ">پاسخ</div>
                        </div>
                      </div>
                      <div className="w-fit relative flex justify-center  items-center gap-2">
                        <div className=" rounded-[100%] overflow-hidden  shrink-0 w-[50px] h-[50px]">
                          <img className="w-full" src={ima} />
                        </div>
                        <div className="text-[14px]">
                          {el.addUserFullName || el.author}
                        </div>{" "}
                      </div>
                    </div>
                  </div>
                ))}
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

      <div className=" w-[97%] mx-auto  xl:w-[405px] xl:mx-0  ">
        <div className="flex flex-col justify-center items-center w-full rounded-[24px] shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)]">
          <div className="text-center font-semibold text-[24px] p-5 my-4">
            مشخصات دوره
          </div>
          <div className="w-[90%] mx-auto ">
            <div className=" p-2 border-y border-[#ECEFF1]  flex justify-between ">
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

            <div className=" p-2 border-b  border-[#ECEFF1]  flex justify-between ">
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

            <div className=" p-2 border-b border-[#ECEFF1]  flex justify-between ">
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

            <div className=" p-2 border-b border-[#ECEFF1]  flex justify-between ">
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
            {loaded && (
              <EzafeKardan
                CourseCost={course.cost}
                CourseId={course.courseId}
              />
            )}
          </div>
        </div>

        <div className="p-6 w-fit  flex gap-2 justify-start items-center w-full my-8 rounded-[24px]  shadow-[0px_10px_1px_rgba(221,_221,_221,_1),_0_10px_20px_rgba(204,_204,_204,_1)]">
          <div className="w-[64px] ">
            <img className="w-full" src="#" />
          </div>
          <div className=" font-normal ">
            <div className="flex gap-1">
              <div className="w-[17px] pt-1">
                <TeacherKolah />
              </div>

              <div> دکتر بحرالعلوم</div>
            </div>
            <div>برنامه نویسی تحت فرانت و بکند</div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden  py-8">
        {similarLoaded && <DoreHayeMoshabeh courses={similarCourses} />}
      </div>
    </div>
  );
};

export default ProductDetail;
