import React from "react";
import Ex from "../ExamplePics/Rectangle 124.png";
import Varagh from "../icons/Varagh";
import Clock from "../icons/Clock";
import Calendar2 from "../icons/Calendar2";
import Hearts from "../icons/Hearts";
import PayamHa from "../icons/PayamHa";
const DOrehayeAmozeshi = () => {
  return (
    <div className="max-w-[1800px] mx-auto my-8 ">
      <div className="text-[#263238] font-[900] text-[40px] mb-10 relative w-fit mx-auto ">
        دوره هایه آموزشی
        <div className="absolute -bottom-2 left-0 w-full h-[4px] bg-gradient-to-r from-blue-400/10 via-blue-500 to-blue-400/10"></div>
      </div>
      <div>
        <div className="w-full border flex gap-4 items-center justify-center flex-wrap">
          <div className="w-[296px] rounded-[24px] border p-4  ">
            <div className="w-[100%] mx-auto">
              <img src={Ex} />
            </div>
            <div className="text-start font-semibold my-4 px-2">
              دوره جامع pyton صفر تا صد
            </div>
            <div className="w-[100%] flex justify-center items-center gap-5 text-[12px] bg-[#ECEFF1] rounded-[24px] py-3 px-1">
              <div className="flex gap-1 flex-row-reverse ">
                <div>درس202</div>
                <div className="flex justify-center items-center">
                  <Varagh />
                </div>
              </div>

              <div className="flex gap-1 flex-row-reverse">
                <div>ساعت 14</div>
                <div className="flex justify-center items-center">
                  <Clock />
                </div>
              </div>
              <div className="flex gap-1 flex-row-reverse">
                <div>ا اذر 1402</div>
                <div className="flex justify-center items-center">
                  <Calendar2 />
                </div>
              </div>
            </div>

            <div className=" flex justify-between items-center text-[14px] p-2 py-4">
              <div>مدرس: دکتر بحرالعلوم</div>
              <div>256 دانش‌آموز</div>
            </div>

            
                    <div className="p-2 py-4 flex justify-between items-center text-[14px] flex-row-reverse">
                                                <div className="flex gap-1 justify-center items-center">

                                                        <div className="text-BlueForSomeicons font-semibold">5000</div>
                                                              <div>تومان</div>
                                                </div>
                    <div className="flex gap-1 justify-center items-center py-1 px-2 bg-[#FFEBEE] rounded-[24px]">
                       <div className="text-[#F44336]">12</div>
                        <div><Hearts/></div>


                </div>


                    </div>




          </div>

          <div className="w-[296px] rounded-[24px] border p-4  ">
            <div className="w-[100%] mx-auto">
              <img src={Ex} />
            </div>
            <div className="text-start font-semibold my-3">
              دوره جامع pyton صفر تا صد
            </div>
            <div className="w-[100%] flex justify-center items-center gap-5 text-[12px] bg-[#ECEFF1] rounded-[24px] py-3 px-1">
              <div className="flex gap-1 flex-row-reverse ">
                <div>درس202</div>
                <div className="flex justify-center items-center">
                  <Varagh />
                </div>
              </div>

              <div className="flex gap-1 flex-row-reverse">
                <div>ساعت 14</div>
                <div className="flex justify-center items-center">
                  <Clock />
                </div>
              </div>
              <div className="flex gap-1 flex-row-reverse">
                <div>ا اذر 1402</div>
                <div className="flex justify-center items-center">
                  <Calendar2 />
                </div>
              </div>
            </div>


          </div>

          <div className="w-[296px] rounded-[24px] border p-4  ">
            <div className="w-[100%] mx-auto">
              <img src={Ex} />
            </div>
            <div className="text-start font-semibold my-3">
              دوره جامع pyton صفر تا صد
            </div>
            <div className="w-[100%] flex justify-center items-center gap-5 text-[12px] bg-[#ECEFF1] rounded-[24px] py-3 px-1">
              <div className="flex gap-1 flex-row-reverse ">
                <div>درس202</div>
                <div className="flex justify-center items-center">
                  <Varagh />
                </div>
              </div>

              <div className="flex gap-1 flex-row-reverse">
                <div>ساعت 14</div>
                <div className="flex justify-center items-center">
                  <Clock />
                </div>
              </div>
              <div className="flex gap-1 flex-row-reverse">
                <div>ا اذر 1402</div>
                <div className="flex justify-center items-center">
                  <Calendar2 />
                </div>
              </div>
            </div>
          </div>

          <div className="w-[296px] rounded-[24px] border p-4  ">
            <div className="w-[100%] mx-auto">
              <img src={Ex} />
            </div>
            <div className="text-start font-semibold my-3">
              دوره جامع pyton صفر تا صد
            </div>
            <div className="w-[100%] flex justify-center items-center gap-5 text-[12px] bg-[#ECEFF1] rounded-[24px] py-3 px-1">
              <div className="flex gap-1 flex-row-reverse ">
                <div>درس202</div>
                <div className="flex justify-center items-center">
                  <Varagh />
                </div>
              </div>

              <div className="flex gap-1 flex-row-reverse">
                <div>ساعت 14</div>
                <div className="flex justify-center items-center">
                  <Clock />
                </div>
              </div>
              <div className="flex gap-1 flex-row-reverse">
                <div>ا اذر 1402</div>
                <div className="flex justify-center items-center">
                  <Calendar2 />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DOrehayeAmozeshi;
