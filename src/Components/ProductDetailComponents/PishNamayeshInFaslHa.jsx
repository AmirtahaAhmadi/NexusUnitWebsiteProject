import React, { useState } from "react";
import { ChevronRight, Clock, Download } from "lucide-react";

const PishNamayeshInFaslHa = () => {
  const [rotate, setRotate] = useState(false);

  return (
    <div className="flex flex-col gap-1  transition-all duration-300 w-full ">
      <div
        onClick={() => setRotate(!rotate)}
        className=" w-[100%] sm:w-[90%] bg-[#2196F3] h-[56px] rounded-[12px] z-10 relative mx-auto my-1 flex items-center cursor-pointer text-white justify-between p-4">
        <div className="flex gap-2 items-center">
          <div
            className={`${
              rotate ? "rotate-90" : "rotate-0"
            } duration-300 transition-transform`}>
            <ChevronRight size={23} />
          </div>

          <div className="flex gap-1 items-center pt-1">
            <div>فصل اول:</div>
            <div>html چیست؟</div>
          </div>
        </div>

        <div dir="ltr" className="flex items-center gap-2">
          <Clock size={23} />
          <div className="flex items-center gap-1 pt-1">
            <div>56</div>
            <div>mins</div>
          </div>
        </div>
      </div>

      <div
        className={`w-[90%] mx-auto overflow-y-auto transition-all  duration-500  ${
          rotate ? "opacity-100 max-h-[500px]" : " max-h-0 opacity-0"
        }`}>
        <div className="flex flex-col gap-2 pb-2">
          <div className="h-[56px] p-3 flex items-center justify-between bg-[#ECEFF1] rounded-[12px]">
            <div className="flex gap-2">
              <div className="w-[24px] h-[24px] rounded-full bg-[#2196F3] flex justify-center items-center text-white text-sm">
                1
              </div>
              <div className="text-[#455A64] pt-0.5">تگ html</div>
            </div>

            <div className="flex gap-2 text-[#455A64] items-center">
              <div
                dir="ltr"
                className="flex gap-1 items-center flex-row-reverse">
                <div className="pt-1">7min</div>
                <Clock size={16} />
              </div>

              <div className="rounded-[12px] p-2 bg-[#2196F3]">
                <Download size={16} color="white" />
              </div>
            </div>
          </div>

     

     
        </div>
      </div>
    </div>
  );
};

export default PishNamayeshInFaslHa;
