import React from "react";
import example from "../ExamplePics/images.jpg";
import Eye from "../icons/Eye";
import Calendar from "../icons/Calendar";
const NewsAndjournal = () => {
  return (
    <div className="max-w-[1800px] mx-auto overflow-x-hidden">
      <div className="text-[#263238] font-[900] text-[40px]  flex justify-center items-center mx-auto w-fit p-4  relative">
        اخبار و مقالات
        <div class="absolute bottom-3 left-0 w-full h-[4px] bg-gradient-to-r from-BlueForSomeicons/10 via-BlueForSomeicons to-BlueForSomeicons/10"></div>
      </div>
      <div className="xl:flex mx-auto justify-between flex-row-reverse gap-0">
      <div className="xl:w-fit  mx-auto   flex flex-col ">
           <div className="w-[90%] mx-auto  my-4 gap-4   ">
        <div className="w-[100%] mx-auto  rounded-[24px] overflow-hidden  ">
          <img className="w-[100%]" src={example} />
        </div>

             <div className="flex  flex-row-reverse gap-4 items-center   my-4 ">
            <div className="flex items-center gap-1  bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons ">
                22بازدید
              </div>
              <Eye />
            </div>
      
            <div className="flex items-center gap-1 bg-[#DAEEFF] px-4 py-2 rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons  ">18/8/8</div>
              <Calendar />
            </div>
          </div>


        <div className="     w-[100%]   text-end mx-auto">
          <div className="text-[20px] font-bold text-BigText ">
            چگونه مطالعه موثر را برای شما آسانتر کنیم.
          </div>
          <div className="text-[14px] my-4">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد.
          </div>

       
        </div>
      </div>

      </div>
        <div className="w-[100%] xl:w-[50%] xl:flex xl:flex-col xl:items-center shrink-0   mx-auto  -r-pink-900 ">
      <div className="w-[90%] mx-auto  md:flex  shrink-0 flex-row-reverse xl:mx-0   my-4 gap-4  ">
        <div className="md:w-[300px]  w-[100%] h-fit shrink-0  rounded-[24px] overflow-hidden  ">
          <img className="w-[100%]" src={example} />
        </div>
        
          <div className="flex  flex-row-reverse gap-6 items-center my-4 ">
            <div className="flex items-center gap-1  px-4 py-2 md:px-0 md:hidden md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>

            <div className="flex items-center gap-1 px-4 py-2 md:px-0 md:hidden  md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>







        <div className="flex flex-col  overflow-hidden text-end justify-center">
          <div className="text-[20px] font-bold text-BigText max-w-[500] ">
            چگونه مطالعه موثر را برای شما آسانتر کنیم.
          </div>
          <div className="text-[14px] my-4 max-w-[500]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد.
          </div>

          <div className="flex  flex-row-reverse gap-6 items-center ">
            <div className="md:flex items-center gap-1 hidden ">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>
            <div className="w-[8px] h-[8px] rounded-full bg-BlueForSomeicons hidden md:flex"></div>
            <div className="md:flex items-center gap-1 hidden">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>
        </div>
      </div>

       <div className="w-[90%] mx-auto  md:flex  shrink-0 flex-row-reverse xl:mx-0   my-4 gap-4  ">
        <div className="md:w-[300px]  w-[100%] h-fit shrink-0  rounded-[24px] overflow-hidden  ">
          <img className="w-[100%]" src={example} />
        </div>
        
          <div className="flex  flex-row-reverse gap-6 items-center my-4 ">
            <div className="flex items-center gap-1  px-4 py-2 md:px-0 md:hidden md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>

            <div className="flex items-center gap-1 px-4 py-2 md:px-0 md:hidden  md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>







        <div className="flex flex-col  overflow-hidden text-end justify-center">
          <div className="text-[20px] font-bold text-BigText max-w-[500] ">
            چگونه مطالعه موثر را برای شما آسانتر کنیم.
          </div>
          <div className="text-[14px] my-4 max-w-[500]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد.
          </div>

          <div className="flex  flex-row-reverse gap-6 items-center ">
            <div className="md:flex items-center gap-1 hidden ">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>
            <div className="w-[8px] h-[8px] rounded-full bg-BlueForSomeicons hidden md:flex"></div>
            <div className="md:flex items-center gap-1 hidden">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>
        </div>
      </div>

       <div className="w-[90%] mx-auto  md:flex  shrink-0 flex-row-reverse xl:mx-0   my-4 gap-4  ">
        <div className="md:w-[300px]  w-[100%] h-fit shrink-0  rounded-[24px] overflow-hidden  ">
          <img className="w-[100%]" src={example} />
        </div>
        
          <div className="flex  flex-row-reverse gap-6 items-center my-4 ">
            <div className="flex items-center gap-1  px-4 py-2 md:px-0 md:hidden md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>

            <div className="flex items-center gap-1 px-4 py-2 md:px-0 md:hidden  md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>







        <div className="flex flex-col  overflow-hidden text-end justify-center">
          <div className="text-[20px] font-bold text-BigText max-w-[500] ">
            چگونه مطالعه موثر را برای شما آسانتر کنیم.
          </div>
          <div className="text-[14px] my-4 max-w-[500]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد.
          </div>

          <div className="flex  flex-row-reverse gap-6 items-center ">
            <div className="md:flex items-center gap-1 hidden ">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>
            <div className="w-[8px] h-[8px] rounded-full bg-BlueForSomeicons hidden md:flex"></div>
            <div className="md:flex items-center gap-1 hidden">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>
        </div>
      </div>

       <div className="w-[90%] mx-auto  md:flex  shrink-0 flex-row-reverse xl:mx-0   my-4 gap-4  ">
        <div className="md:w-[300px]  w-[100%] h-fit shrink-0  rounded-[24px] overflow-hidden  ">
          <img className="w-[100%]" src={example} />
        </div>
        
          <div className="flex  flex-row-reverse gap-6 items-center my-4 ">
            <div className="flex items-center gap-1  px-4 py-2 md:px-0 md:hidden md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>

            <div className="flex items-center gap-1 px-4 py-2 md:px-0 md:hidden  md:py-0 bg-[#DAEEFF] md:bg-transparent rounded-[80px]">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>







        <div className="flex flex-col  overflow-hidden text-end justify-center">
          <div className="text-[20px] font-bold text-BigText max-w-[500] ">
            چگونه مطالعه موثر را برای شما آسانتر کنیم.
          </div>
          <div className="text-[14px] my-4 max-w-[500]">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
            استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
            ستون و سطرآنچنان که لازم است و برای شرایط فعلی تکنولوژی مورد.
          </div>

          <div className="flex  flex-row-reverse gap-6 items-center ">
            <div className="md:flex items-center gap-1 hidden ">
              <div className="text-[14px] text-BlueForSomeicons  ">
                22بازدید
              </div>
              <Eye />
            </div>
            <div className="w-[8px] h-[8px] rounded-full bg-BlueForSomeicons hidden md:flex"></div>
            <div className="md:flex items-center gap-1 hidden">
              <div className="text-[14px] text-BlueForSomeicons ">18/8/8</div>
              <Calendar />
            </div>
          </div>
        </div>
      </div>
      

</div>

</div>

    <div className=" flex justify-center items-center w-[131px] h-[48px] rounded-[80px] text-white mx-auto bg-BlueForSomeicons">

      مشاهده همه

    </div>
    </div>
  );
};

export default NewsAndjournal;
