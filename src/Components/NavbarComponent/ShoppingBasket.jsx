import React, { useEffect, useState } from "react";
import shoppingBagIcon from "../../core/Icons/shopping-bag.svg";
import im from "./asd.webp";

const ShoppingBasket = () => {
  const [open, setOpen] = useState(false);
  
  const OutsideClick = ()=>{
      setOpen(false)


  }


useEffect(()=>{
 document.addEventListener('click', OutsideClick)
  return ()=>{

      document.removeEventListener("click", OutsideClick);
  }

},[])
  
  return (
    <div className="relative">
      
      {/* Basket Button */}
      <div
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="w-12 border  max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex items-center justify-center bg-white hover:bg-gray-100 rounded-full cursor-pointer transition"
      >
        <img
          src={shoppingBagIcon}
          alt="shoppingBagIcon"
          className="w-6 max-lg:w-5 max-sm:w-4"
        />

        <div className="absolute -top-1 -right-1 bg-blue-500 text-white text-[8px] rounded-full px-1">
          0
        </div>
      </div>

      {open && (
        <>

          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40"
          ></div>

  
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              fixed
              inset-x-0
              top-16
              mx-auto
              z-50
              w-[95vw]
              max-w-[500px]
              min-h-[300px]
              bg-white
              shadow-2xl
              rounded-2xl
              p-5
              border border-gray-100
              md:absolute
              md:top-14
              md:left-0
              md:right-auto
              md:mx-0
              md:w-[500px]
               dark:bg-[#60b764]
              
            
            "
          >
   
            <div className="flex flex-col overflow-y-auto max-h-[300px] gap-4">

              <div className="flex gap-3 w-full border-b pb-2">
                <div className="w-[30%] shrink-0">
                  <img className="w-full rounded" src={im} />
                </div>
                <div className="flex items-center text-sm">
                  توسعه اپلیکیشن‌های اندروید و iOS با کد مشترک جاوااسکریپت
                </div>
              </div>

              <div className="flex gap-3 w-full border-b pb-2">
                <div className="w-[30%] shrink-0">
                  <img className="w-full rounded" src={im} />
                </div>
                <div className="flex items-center text-sm">
                  توسعه اپلیکیشن‌های اندروید و iOS با کد مشترک جاوااسکریپت
                </div>
              </div>

              <div className="flex gap-3 w-full border-b pb-2">
                <div className="w-[30%] shrink-0">
                  <img className="w-full rounded" src={im} />
                </div>
                <div className="flex items-center text-sm">
                  توسعه اپلیکیشن‌های اندروید و iOS با کد مشترک جاوااسکریپت
                </div>
              </div>

              <div className="flex gap-3 w-full border-b pb-2">
                <div className="w-[30%] shrink-0">
                  <img className="w-full rounded" src={im} />
                </div>
                <div className="flex items-center text-sm">
                  توسعه اپلیکیشن‌های اندروید و iOS با کد مشترک جاوااسکریپت
                </div>
              </div>

            </div>

            <div className="w-full flex justify-between">
            
                <div className="flex gap-1 justify-center p-2 mt-5"> <div>قیمت:</div> <div>1500</div></div>
        <div className="p-2 text-center text-white bg-BlueForSomeicons rounded-[12px] mt-5">ثبت سفارش </div>


            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ShoppingBasket;
