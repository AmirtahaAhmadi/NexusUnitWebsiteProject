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
      <div className="w-full max-w-[1600px] px-4 pt-8 mx-auto">
        <Navbar />
      </div>

      <div className="w-full flex flex-col">
        <div className="w-full max-w-[1600px] px-4 pt-8 mx-auto">
          <HeroSection />
        </div>

        <div className="w-full max-w-[1600px] px-4 pt-8 mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-10 w-full">
            <div className="flex flex-col w-full lg:max-w-xl gap-5 text-center lg:text-right">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold dark:text-AsatidBartar leading-snug">
                به کمک نیاز دارید؟ ما اینجاییم! فرم زیر را پر کنید تا سریعاً با
                شما{" "}
                <span className="text-2xl sm:text-3xl lg:text-4xl font-bold text-BlueForSomeicons">
                  تماس بگیریم
                </span>
              </h2>
              <h3 className="text-[#1e1e1e] text-sm sm:text-base font-normal dark:text-AsatidBartar">
                ما اینجاییم تا به شما کمک کنیم بهترین تصمیم را بگیرید...
              </h3>

              <div className="flex flex-col gap-3.5 items-center lg:items-start">
                <div className="flex items-center gap-3 bg-BlueForSomeicons rounded-full py-2 px-3 w-fit">
                  <img src={phone} alt="" className="w-5 h-5 shrink-0" />
                  <span className="text-sm sm:text-[16px] font-bold text-custom-gray-1 dark:text-AsatidBartar whitespace-nowrap">
                    011-123-45-678
                  </span>
                </div>

                <div className="flex items-center gap-3 bg-BlueForSomeicons rounded-full py-2 px-3 w-fit">
                  <img src={message} alt="" className="w-5 h-5 shrink-0" />
                  <span className="text-sm sm:text-[16px] font-bold text-custom-gray-1 dark:text-AsatidBartar whitespace-nowrap">
                    yourEmailAddress@gmail.com
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full flex justify-center lg:max-w-xl">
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
                <Form className="bg-white-100 dark:bg-custom-gray-6 shadow-[0px_2px_5px_0px_#00000026] rounded-[25px] w-full max-w-md flex flex-col items-center gap-3.5 px-6 py-8">
                  <Field
                    name="name"
                    placeholder="نام"
                    className="w-full h-14 dark:bg-custom-gray-4 outline-0 bg-[#f3f4f6] rounded-full pr-5"
                  />
                  <ErrorMessage
                    name="name"
                    component="div"
                    className="text-red-700 self-start text-sm"
                  />

                  <Field
                    name="email"
                    type="email"
                    placeholder="ایمیل"
                    className="w-full h-14 bg-[#f3f4f6] rounded-full dark:bg-custom-gray-4 outline-0 pr-5"
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-700 self-start text-sm"
                  />

                  <Field
                    name="phone"
                    placeholder="شماره موبایل"
                    className="w-full h-14 bg-[#f3f4f6] rounded-full pr-5 dark:bg-custom-gray-4 outline-0"
                  />
                  <ErrorMessage
                    name="phone"
                    component="div"
                    className="text-red-700 self-start text-sm"
                  />

                  <Field
                    name="message"
                    as="textarea"
                    placeholder="پیام"
                    rows={4}
                    className="w-full min-h-28 bg-[#f3f4f6] resize-none dark:bg-custom-gray-4 outline-0 rounded-[25px] pr-5 pt-4"
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-700 self-start text-sm"
                  />

                  <button
                    type="submit"
                    className="w-full sm:w-52 h-14 rounded-full bg-[#1BCBE3] text-white cursor-pointer flex justify-center items-center transition-opacity hover:opacity-90"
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
