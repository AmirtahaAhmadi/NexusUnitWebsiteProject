import React from "react";
import Footer from "../Components/Footer/Footer";
import Navbar from "../Components/Navbar";
import HeroSection from "../components/ContactUsComponent/HeroSection";
import phone from "../assets/Vector.png";
import message from "../assets/Vector(1).png";
import { ErrorMessage, Field, Formik, Form } from "formik";
import * as Yup from "yup";

const ContactUs = () => {
  const ValidationSchema1 = Yup.object({
    name: Yup.string().required("نام را نمیتوانید خالی بزارید"),
    email: Yup.string().required("ایمیل را نمیتوانید خالی بزارید"),
    phone: Yup.string().required("شماره موبایل را نمیتوانید خالی بزارید"),
    message: Yup.string().required("پیام را نمیتوانید خالی بزارید"),
  });

  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>
      <div className="w-full h-fit flex flex-col flex-wrap">
        <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">

          <HeroSection />
        </div>
        <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">

          <div className="flex flex-wrap justify-around w-full h-fit">
            <div className="flex flex-col  w-146.25 h-fit gap-5">
              <h2 className="text-4xl font-bold dark:text-AsatidBartar">
                به کمک نیاز دارید؟ ما اینجاییم! فرم زیر را پر کنید تا سریعاً با
                شما
                <span className="text-4xl font-bold text-BlueForSomeicons">
                  تماس بگیریم
                </span>
              </h2>
              <h3 className="text-[#1e1e1e] text-[16px] font-normal dark:text-AsatidBartar">
                ما اینجاییم تا به شما کمک کنیم بهترین تصمیم را بگیرید...
              </h3>
              <div className="flex flex-col gap-3.5">
                <div className="flex flex-wrap gap-1">
                  <div className="w-11 h-11 bg-BlueForSomeicons flex-wrap rounded-[50px]">
                    <img src={phone} alt="" className="w-5 h-5 mr-3.5 mt-2.5" />
                    <h2 className="text-[16px] font-bold h-fit mr-16 -mt-3.5 w-30 dark:text-AsatidBartar text-custom-gray-1">
                      011-123-45-678
                    </h2>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  <div className="w-11 h-11 bg-BlueForSomeicons flex-wrap rounded-[50px]">
                    <img src={message} alt="" className="w-5 h-5 mr-3.5 mt-2.5" />
                    <h2 className="text-[16px] font-bold w-fit mr-16 -mt-3.5 dark:text-AsatidBartar text-custom-gray-1">
                      yourEmailAddress@gmail.com
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Formik
                initialValues={{
                  name: "",
                  email: "",
                  phone: "",
                  message: "",
                }}
                validationSchema={ValidationSchema1}
                onSubmit={(values) => {
                  console.log(values);
                }}
              >
                <Form
                  className="bg-white-100 dark:bg-custom-gray-6 shadow-[0px_2px_5px_0px_#00000026] rounded-[25px] w-131.75 h-132.75 flex flex-col justify-center items-center gap-3.5 max-2xl:w-100 max-xl:w-80
"
                >
                  <Field
                    name="name"
                    placeholder="نام"
                    className="w-115.75 h-15 dark:bg-custom-gray-4 outline-0 bg-[#f3f4f6] rounded-[100px] pr-5 max-2xl:w-100 max-xl:w-80"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-700 "
                  />

                  <Field
                    name="email"
                    type="email"
                    placeholder="ایمیل"
                    className="w-115.75 h-15 bg-[#f3f4f6] rounded-[100px]  dark:bg-custom-gray-4 outline-0 pr-5 max-2xl:w-100  max-xl:w-80"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-700 "
                  />

                  <Field
                    name="phone"
                    placeholder="شماره موبایل"
                    className="w-115.75 h-15 bg-[#f3f4f6] rounded-[100px] pr-5 max-2xl:w-100  dark:bg-custom-gray-4 outline-0 max-xl:w-80"
                  />
                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="text-red-700 "
                  />

                  <Field
                    name="message"
                    as="textarea"
                    placeholder="پیام"
                    className="w-115.75 h-15 bg-[#f3f4f6] resize-none  dark:bg-custom-gray-4 outline-0 max-2xl:w-100 rounded-[100px] pr-5 max-xl:w-80"
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-700 "
                  />

                  <button
                    type="submit"
                    className="w-52 h-14 rounded-[80px]    bg-[#1BCBE3] text-white cursor-pointer  flex justify-center items-center"
                  >
                    ارسال
                  </button>
                </Form>
              </Formik>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
};

export default ContactUs;
