import React from "react";
import img from "../pictures/Rectangle 85.png";
import WebCam from "../icons/WebCam";
import CalendarTik from "../icons/CalendarTik";
import Adama from "../icons/Adama";
import Calendar2 from "../icons/Calendar2";
import TeacherKolah from "../icons/TeacherKolah";
import Hearts from "../icons/Hearts";
const ProductDetail = () => {
  return (
    <div className="max-w-[1800px] flex justify-center mt-5 gap-4 flex-wrap">
      <div className="w-[848px] flex flex-col">
        <div className="w-[100%] relative">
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
                <div  className="group-hover:-translate-y-1 pb-2 group-hover:-rotate-20 transition-all">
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

            <div className=" font-bold text-[32px] my-8">دوره جامع .net core صفر تا صد</div>
                <div>


            محبوب ترین کتابخانه ی جاوااسکریپت حل مساله به روش کدنویسی پیشرفته و تمیز؛ برای مسائل واقعی دنیای نرم افزار  محبوب ترین کتابخانه ی جاوااسکریپت محبوب ترین کتابخانه ی جاوااسکریپت حل مساله به روش کدنویسی پیشرفته و تمیز؛ محبوب ترین کتابخانه ی جاوااسکریپت حل مساله به روش کدنویسی پیشرفته و تمیز.
                </div>
      </div>
      <div className="w-[405px] border ">
        <div className="flex flex-col justify-center items-center w-full">
          <div className="text-center font-semibold text-[24px] p-5 my-4">
            مشخصات دوره
          </div>
          <div className="w-[90%] mx-auto">
            <div className=" p-2 border border-[#ECEFF1]  flex justify-between ">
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

              <div className="flex justify-center items-center">27</div>
            </div>

            <div className=" p-2 border-t  border-[#ECEFF1]  flex justify-between ">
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
                در حال برگزاری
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
                24 فروردین 1403
              </div>
            </div>

            <div className=" p-2 border border-[#ECEFF1]  flex justify-between ">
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
                24 شهریور 1403
              </div>
            </div>
            <div className="flex justify-between items-center my-6">
              <div className="p-4 bg-BlueForSomeicons cursor-pointer text-white rounded-[80px] font-semibold">
                شرکت در دوره
              </div>
              <div className="flex gap-1 items-center">
                <div className="text-BlueForSomeicons font-semibold">
                  500،000
                </div>
                <div className="font-semibold">تومان</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 w-fit border flex gap-2 justify-start items-center w-full my-8 rounded-[24px]">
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
               <div>
                برنامه نویسی تحت فرانت و بکند

            </div>

          </div>

         
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
