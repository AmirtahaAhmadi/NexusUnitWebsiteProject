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
import Star from "../icons/Star";
import Like1 from "../icons/Like";
import Disslike from "../icons/Dislike";
import { useState } from "react";
import { useRef } from "react";
import { useParams } from "react-router-dom";
import CommentSection from "../Components/CommentSectionWrite/CommentSectionWrite";
import GetCourseByID from "../apiCore/GetCourseById";
import { dateToLocal } from "../assets/TolocalDate/TolocalDate";
import StarCreator from "../assets/StarCreator/StarCreator";
import DoreHayeMoshabeh from "../Components/DoreHayeMoshabeh";
import { getCourseWithPagination } from "../core/Interceptor/Services/LandingPageServices/get";
import { Card } from "../Components/Card";
import CommentSectionSee from "../Components/CommentSectionSee/CommentSectionWrite";
import { GetCommentsByID } from "../core/Interceptor/Services/GeCommentsById/GetCommentsByID";
import { ToRound } from "../assets/MakeRound/MakeRound";
import Header from "../Components/LandingPage/LandingPageComponents/Header";
import Navbar from "../Components/Navbar";
import { getCurrentUserFavoriteCourses } from "../core/Interceptor/Services/getMyfavoriteCourse/getmyfavoriteCourse";
import { callmyFavoriteCourses } from "../core/Interceptor/CheckFavorite/CheckFavorite";
import { Togglefavorite } from "../Functions/togglefavorite";

const ProductDetail = () => {
  
 const {id}= useParams()














  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  //اضافه به لوکال استوریج
  const AddtoBasket = ()=>{
       const Basket = JSON.parse(localStorage.getItem('basketlist')) || [];
      const FoundORnot = Basket.find((el)=> el === id)
      if(!FoundORnot){
          Basket.push(id)
  
          localStorage.setItem('basketlist', JSON.stringify(Basket))  
                  // console.log("basketADded",Basket)
          setadded(true)
      }

  }

  //تو سکت هست یا نه
  const [added, setadded] = useState(false);

  //اولین چک برا نشون دادن ایکن
  useEffect(()=>{
      const basket = JSON.parse(localStorage.getItem('basketlist')) || [];
      const checkit = basket.find((el)=> el === id)
      if(checkit){
        setadded(true)
      }

  },[id])









  //حذف از بسکت
  const removeFromBasket = () => {
    const basket = JSON.parse(localStorage.getItem("basketlist")) || [];
    const checkBasket = basket.filter((el) => el !== id);
    localStorage.setItem("basketlist", JSON.stringify(checkBasket));
    setadded(false);
  };

  // درحال لود
  const [isLoading, setisLoading] = useState(false);

  //لود شد یا نه
  const [loaded, setLoaded] = useState(false);
  const [similarLoaded, setsimilarLoaded] = useState(false)

  //برا تغییر سی اس اسه
  const line = useRef();

  // الکی
  const firstWidth = useRef();
  const SecondWidth = useRef();
  const ThirdWidth = useRef();

  //ای دی از لینک گرفته میشه



  //کورس میره این داخل
  const [course, setCourse] = useState([])

  //لیست تکنولوژی اینجا میره
  const [productDetailCategory, setProductDetailCategory] = useState([]);

  //پوزیش حرکت خط
  const [pos, setpos] = useState(15);

  // ویت دیو
  const [DivWidth, setDivWith] = useState(65)

  // رو کدوم خطه
  const [online, setONline] = useState(0);

  // کورس هایه مشابه میره این داخل
  const [similarCourses, setsimilarCourses] = useState([])


  //برایه دریافت کامنت ها
  const [getComments, setGetComment] = useState([])
  const [loadedComment, setloadedComment] = useState(false)

  // ایکن دوم
  const SecondIcon = () => {

    if (online == 1) {

      return
    }

    setDivWith(SecondWidth.current.getBoundingClientRect().width)
    setpos(100);
    setONline(1)
  };
  //ایکن اول
  const firstIcon = () => {
    if (online == 0) {

      return
    }
    setONline(0);
    setpos(15);
    setDivWith(firstWidth.current.getBoundingClientRect().width);
  };
  //ایکن سوم
  const thirdIcon = () => {
    if (online == 2) {

      return
    }

    setpos(215);
    setDivWith(ThirdWidth.current.getBoundingClientRect().width);
    setONline(2);
  };

  // اینجا موقعیت داده میشه
  useEffect(() => {
    //  console.log('pos',pos) 
    // console.log('id',id)
    line.current.style.right = pos + 'px';
    line.current.style.width = DivWidth + 'px';


  }, [pos, DivWidth])

  //اینجا کورس کال میشه و گرفته میشه و کتگوریش گرفته میشه
  useEffect(() => {
    GetCourseByID(id).then((respond) => {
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
      // console.log("course", course)
      // console.log("this one",productDetailCategory)
    }
  }, [course]);





  //دوره هایه مشابه گرفته میشه
  useEffect(() => {


    getCourseWithPagination({
      pageNumber: 1,
      rowOfPage: 6,
      listTech: productDetailCategory
    })
      .then((res) => {
        // console.log("afte filter", res.data);
        setsimilarCourses(res.data.courseFilterDtos)
        setsimilarLoaded(true)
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
        // console.log("respond", respond);
        setloadedComment(true);
      })
      .catch((err) => {


        console.error("error", err);


      });

  }, [id])






 



    const [favOrNot, setfavOrNot] = useState(false);
    const [loaded1, setloaded1] = useState(false);

//چک کردن فیوریت کورس و تشخیص فیوریت بودن یا نه
 useEffect(() => {
  const run = async () => {
    const result = await callmyFavoriteCourses(id);
    setfavOrNot(result);
    setloaded1(true)
  };

  run();
}, [id,loaded1]);










  return (
    <div className="max-w-[1900px] flex justify-center mt-5 gap-4 flex-wrap mx-auto">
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
                         setloaded1
                        )
                        }
            
            
            
            className="absolute flex w-fit items-center cursor-pointer rounded-[24px] right-4 top-4 bg-[#FFFFFF] py-2 px-3 gap-1">
              <div 
               
              
              className="w-[24px] select-none">
                <Hearts  state={favOrNot} />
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
          <div>
            {loaded && course?.describe}


          </div>



          <div className="flex justify-between flex-wrap">
            <div className="flex gap-3 my-5 justify-between items-center w-full  flex-wrap">
              <div className="flex  items-center gap-3">
                <div className="flex">
                  {" "}
                  <StarCreator num={course.currentRate} />
                </div>
                <div className="text-[16px] mt-1">{loaded &&





                  ToRound(course.courseRate)}


                </div>
                <div
                  onClick={() => {

                    thirdIcon()

                  }


                }
              
              className="font-bold text-[12px] px-4 py-2 bg-BlueForSomeicons text-white rounded-[80px] cursor-pointer">
                ثبت دیدگاه
              </div>
            </div>
            <div className="flex gap-2 ">
              <div className="flex  p-1 justify-center items-center gap-1.5 pt-2  group cursor-pointer  bg-[#ECEFF1] rounded-[50px] w-[83px]">
                <div className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all">
                  <Like1 />
                </div>
                <div>{loaded && course.likeCount}</div>
              </div>
              <div className="flex  p-1 bg-[#ECEFF1] gap-1.5 pt-2 justify-center group items-center  cursor-pointer  rounded-[50px] w-[83px]">
                <div className="group-hover:-translate-y-1 pt-1 group-hover:rotate-20 transition-all">
                  <Disslike />
                </div>
                <div className="">{loaded && course.dissLikeCount}</div>
              </div>
            </div>
          </div>
          <div></div>
        </div>
        <div className="border rounded-[24px] border-[#ECEFF1] bg-white ">
          <div className="   w-full   ">
            <div className="w-full pt-5 px-5 flex mb-2 gap-5 font-bold text-[#607D8B] select-none">
              <div
                ref={firstWidth}
            
            className="cursor-pointer "
              onClick={()=>{
                  firstIcon()


                  }}



                >توضیحات</div>
                <div
                  ref={SecondWidth}
                  className="cursor-pointer"
                  onClick={() => {
                    SecondIcon()


                  }}


                >پیش‌نمایش‌ها</div>
                <div
                  ref={ThirdWidth}
                  className="cursor-pointer"
                  onClick={() => {

                    thirdIcon()


                  }}


                >نظرات کاربران</div>
              </div>

              <div className="w-[100%] mx-auto h-[1px] mt-1  bg-[#ECEFF1]  relative">
                <div
                  ref={line}
                  className="absolute w-[65px] bg-BlueForSomeicons h-[2px] transition-all duration-200  mb-8
               
               "
                ></div>
              </div>
            </div>
            <div className="min-h-[200px]">
              <div className={`${online == 0 ? "flex flex-col" : 'hidden'}`}>
                <div className="mt-4 px-4 font-bold text-[20px] color-[#263238]">{loaded && course.miniDescribe} </div>

                <div className="px-4 my-3 text-[16px] color-[#455A64] ">
                  {loaded && course.describe}

                </div></div>

              <div className={`${online == 2 ? 'flex flex-col' : 'hidden'}`}>
                <CommentSection />

                       {loadedComment &&
                        getComments.map((el) => (
                          <div className="w-full overflow-auto max-h-[800] overflow-y-auto"><CommentSectionSee key={el.id} AllComments={el} /></div> 
                        ))}
               

              </div>
              <div className={`${online == 1 ? 'flex col' : 'hidden'}`}>
                <div className="mt-4 w-full">
                  <div className="w-[90%] bg-[#2196F3] h-[56px] rounded-[12px] mx-auto my-2"></div>
                  <div className="w-[90%] bg-[#2196F3] h-[56px] rounded-[12px] mx-auto my-2"></div>
                </div>

              </div>



            </div></div>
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

                <div className="flex justify-center items-center">{loaded && course.studentCount}</div>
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
                  {loaded && course.statusName === "active" ? <div>فعال</div> : <div>غیرفعال</div>}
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
            <div className="flex justify-between items-center my-6">
              {!added ? (
                <div
                  onClick={() => {
                    AddtoBasket(  
                      (async () => {
                          try {
                            const response = await ReserveAdd(
                              added.courseId,
                            );
                            console.log(response);
                            if (response.data.success === true) {
                              console.log(response.data.message);
                            }
                          } catch (error) {
                            if (error.response) {
                              console.log("error data", error.response.data);
                              if (error.response.data.success === false) {
                                alert(error.response.data.message);
                              } else {
                                console.log("خطایی از رخ داده است");
                              }
                            } else if (error.request) {
                              alert(
                                "خطاییی از سمت سرور اینترنت خود را برسی کنسد",
                              );
                              console.log(
                                "خطاییی از سمت سرور اینترنت خود را برسی کنسد",
                              );
                            } else {
                              console.error(error);
                            }
                          } finally {
                            console.log("");
                          }
                        }));
                
             
                      
                
                  }}
                  className="p-4 bg-BlueForSomeicons cursor-pointer text-white rounded-[80px] font-semibold"
                >
                  اضافه کردن
                </div>
              ) : (
                <div
                  onClick={() => {
                    removeFromBasket();
                  }}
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
