import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState, useEffect } from "react";
import * as Yup from "yup";
import cancele from "../../assets/close-circle.svg";
import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";
import OtpTimer from "./Timer";
import {
  postForgetPassword,
  postResetPassword,
} from "../../core/Interceptor/Services/AuthPageServices/post";
import { toast } from "react-toastify";
import moonIcon from "../../core/Icons/MoonIcon.svg";
import sunImg from "../../assets/SunImg.png";
import useDarkMode from "../../Hooks/useDarkMode";

const ForgetPassWord = ({ setStatus, Step, setStep, resetCode: urlCode }) => {
  const [userEmail, setUserEmail] = useState(
    localStorage.getItem("resetEmail") || "",
  );
  const { isDarkOn, toggle } = useDarkMode();

  const [resetCode, setResetCode] = useState(urlCode || "");

  useEffect(() => {
    if (urlCode) {
      setResetCode(urlCode);
      setStep(3);
    }
  }, [urlCode]);
  const navigate1 = useNavigate();
  const handelNavigate = () => {
    navigate1("/");
  };
  const isMobile = window.innerWidth < 640;

  const ValidationSchema1 = Yup.object({
    email: Yup.string().required("ایمیل را نمیتوانید خالی بزارید"),
  });
  const ValidationSchema2 = Yup.object({
    verifyCode: Yup.string().required("کد را نمیتوانید خالی بزارید"),
  });
  const ValidationSchema3 = Yup.object({
    newPassword: Yup.string().required("رمز جدید را نمیتوانید خالی بزارید"),
  });

  return (
    <>
      <div className="flex flex-col justify-center h-fit -mr-3.25   max-xl:w-102.5  ">
        {Step == 1 ? (
          <div className="flex flex-wrap justify-between  md:max-w-97.5 max-md:max-w-75">
            <h2 className="text-[30px] text-[#161439] font-semibold  mr-5">
              تغییر رمز عبور
            </h2>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              {" "}
              <img
                src={cancele}
                alt=""
                className="ml-3"
                onClick={handelNavigate}
              />
              <div
                onClick={() => {
                  toggle();
                }}
                className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
              >
                <img
                  src={isDarkOn ? moonIcon : sunImg}
                  alt="themeIcon"
                  className="w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4"
                />
              </div>
            </div>{" "}
          </div>
        ) : Step == 2 ? (
          <div className="flex flex-wrap justify-between  md:max-w-97.5 max-md:max-w-75">
            <h2 className="text-[30px] max-md:text-2xl text-[#161439] font-semibold mt-5 mr-4.5 md:text-[28px]">
              {" "}
              دریافت کد
            </h2>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              {" "}
              <img
                src={cancele}
                alt=""
                className="ml-3"
                onClick={handelNavigate}
              />
              <div
                onClick={() => {
                  toggle();
                }}
                className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
              >
                <img
                  src={isDarkOn ? moonIcon : sunImg}
                  alt="themeIcon"
                  className="w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4"
                />
              </div>
            </div>
            <h3 className="text-[20px] text-[#6d6c80] mr-12 mt-5">
              {" "}
              کدی که برای شما ارسال شد را اینجا وارد کنید{" "}
            </h3>
          </div>
        ) : (
          <div className="justify-between flex flex-wrap w-100  md:w-92.5  max-md:w-75 ">
            <h2 className="  text-[#161439] mr-9  text-[32px]">
              {" "}
              رمز عبور جدید{" "}
            </h2>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              {" "}
              <img
                src={cancele}
                alt=""
                className="ml-3"
                onClick={handelNavigate}
              />
              <div
                onClick={() => {
                  toggle();
                }}
                className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
              >
                <img
                  src={isDarkOn ? moonIcon : sunImg}
                  alt="themeIcon"
                  className="w-6 max-lg:w-5 max-sm:w-4 h-6 max-lg:h-5 max-sm:h-4"
                />
              </div>
            </div>
            <h3 className="text-[20px] text-[#6d6c80] mr-5 mt-5">
              {" "}
              رمز عبور جدید خود را وارد کنید{" "}
            </h3>
          </div>
        )}
        <Formik
          initialValues={
            Step === 1
              ? { email: "" }
              : Step === 2
                ? { verifyCode: "" }
                : { newPassword: "" }
          }
          onSubmit={
            Step === 1
              ? async (values, { resetForm }) => {
                  try {
                    const response = await postForgetPassword(
                      values.email,
                      "http://localhost:5173/auth",
                    );
                    console.log(response);
                    if (response.data.success === true) {
                      setUserEmail(values.email);
                      localStorage.setItem("resetEmail", values.email);
                      setStep(2);
                      toast.success("کد تایید به ایمیل ارسال شد");
                    }
                  } catch (error) {
                    if (error.response) {
                      console.log("Error Data:", error.response.data);
                      if (error.response.data.success === false) {
                        toast.error(error.response.data.message);
                      } else {
                        console.log("خطایی رخ داده است");
                      }
                    } else if (error.request) {
                      toast.error(
                        "خطا در ارتباط با سرور، اینترنت خود را بررسی کنید",
                      );
                      console.log(
                        "خطا در ارتباط با سرور لطفا اینترنت خود را برسی کنید",
                      );
                    } else {
                      console.error(error);
                    }
                  } finally {
                    resetForm();
                  }
                }
              : Step === 2
                ? async (values, { resetForm }) => {
                    console.log("کدی که میفرستم:", values.verifyCode);
                    try {
                      const email = localStorage.getItem("resetEmail");

                      const response = await postResetPassword(
                        email,
                        values.verifyCode,
                        "",
                      );

                      console.log(response);

                      if (response.data.success === true) {
                        setResetCode(values.verifyCode);
                        setStep(3);
                        toast.success("کد تایید شد");
                      } else {
                        toast.error(response.data.message);
                      }
                    } catch (error) {
                      console.log(error.response?.data);
                      toast.error(error.response?.data?.message || "خطا");
                    } finally {
                      resetForm();
                    }
                  }
                : async (values, { resetForm }) => {
                    try {
                      const email = localStorage.getItem("resetEmail");

                      const response = await postResetPassword(
                        email,
                        values.newPassword,
                        resetCode,
                      );
                      console.log();
                      console.log("success value:", response.data.success);
                      console.log("full data:", response.data);
                      console.log("resetCode که می‌فرستم:", resetCode);
                      console.log("email که می‌فرستم:", email);
                      console.log(
                        "newPassword که می‌فرستم:",
                        values.newPassword,
                      );
                      if (response.data.success === true) {
                        localStorage.removeItem("resetEmail");
                        setStatus("login");
                        setStep(1);
                        toast.success("رمز عبور با موفقیت تغییر کرد");
                      }
                      console.log(response);
                    } catch (error) {
                      console.log("STATUS:", error.response?.status);
                      console.log("DATA:", error.response?.data);
                      toast.error(error.response?.data?.message || "خطا");
                      if (error.response) {
                        console.log("error data", error.response.data);

                        if (error.response.data.success === false) {
                          toast.error(
                            "خطا در ارتباط با سرور، اینترنت خود را بررسی کنید",
                          );
                        } else {
                          console.log("خطایی رخ داده است");
                        }
                      } else if (error.request) {
                        alert(
                          "خطا در ارتباط با سرور لطفا اینترنت خود را برسی کنید",
                        );
                        console.log(
                          "خطا در ارتباط با سرور لطفا اینترنت خود را برسی کنید",
                        );
                      } else {
                        resetForm();
                      }
                    }
                  }
          }
          validationSchema={
            Step === 1
              ? ValidationSchema1
              : Step === 2
                ? ValidationSchema2
                : ValidationSchema3
          }
        >
          {({ values, setFieldValue, handleSubmit }) => (
            <Form
              className={
                Step === 1
                  ? "flex flex-col justify-center gap-5 mt-20 "
                  : Step === 2
                    ? "flex flex-col justify-center gap-5 mt-10  w-100  max-md:w-78.75 md:w-100"
                    : "flex flex-col justify-center gap-5  w-100  max-md:w-78.75 md:w-100"
              }
            >
              {Step === 1 ? (
                <>
                  <div className="flex flex-col justify-center ">
                    <Field
                      type="text"
                      name="email"
                      id="email"
                      placeholder="ایمیل خود را وارد کنید"
                      className="w-91.25  h-14 rounded-[50px] outline-0 max-w-82.5 max-md:max-w-65  text-gray-400 border-2 border-[#cfd8dc] flex justify-center mr-3.5 pr-2"
                    />
                    <ErrorMessage
                      name="email"
                      component={"span"}
                      className="text-red-700 mr-10"
                    />
                    <div className="flex justify-center mt-8 w-97.5 h-27.5 max-xl:w-77.5 md:w-101.5  max-xl:h-27.5  max-xl:flex max-xl:justify-center">
                      <button
                        className="w-52 h-14  rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer  max-md:max-w-62.5 mt-9"
                        type="submit"
                      >
                        {" "}
                        دریافت کد تایید{" "}
                      </button>
                    </div>{" "}
                  </div>
                </>
              ) : Step === 2 ? (
                <div className="flex flex-col justify-center gap-8  ">
                  <div className="flex justify-center   ">
                    <div className="otp-container" style={{ direction: "ltr" }}>
                      <OtpInput
                        value={String(values.verifyCode || "")}
                        onChange={(val) => {
                          setFieldValue("verifyCode", String(val));
                        }}
                        numInputs={6}
                        renderInput={(props) => (
                          <input
                            {...props}
                            className="border-2 border-gray-400 text-black rounded-2xl"
                          />
                        )}
                        inputStyle={{
                          width: isMobile ? "35px" : "45px",
                          height: isMobile ? "40px" : "50px",
                          margin: "5px",
                          fontSize: isMobile ? "16px" : "20px",
                        }}
                      />
                    </div>
                  </div>
                  <ErrorMessage
                    name="verifyCode"
                    component={"span"}
                    className="text-red-700 mr-10"
                  />

                  <OtpTimer />
                  <div className="flex justify-center">
                    <button
                      className="w-52 h-14 rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer"
                      type="submit"
                    >
                      تایید کد یکبار مصرف
                    </button>
                  </div>
                  <div className="text-black flex justify-center pb-6">
                    کد ارسال نشد؟{" "}
                    <span
                      className="text-[20px] text-[#1BCBE3]"
                      onClick={() => {
                        setStatus("ForgetPassWord");
                        setStep(1);
                      }}
                    >
                      ارسال دوباره{" "}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col justify-center gap-7  mt-10">
                  <Field
                    type="text"
                    name="newPassword"
                    id="newPassword"
                    placeholder=" رمز عبور جدید را وارد کنید"
                    className="w-91.25  h-14 outline-0 rounded-[50px] max-w-82.5 max-md:max-w-65  text-gray-400 border-2 border-[#cfd8dc] flex justify-center mr-3.5 pr-2"
                    value={values.newPassword || ""}
                  />
                  <ErrorMessage
                    name="newPassword"
                    component={"span"}
                    className="text-red-700 mr-10"
                  />
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="w-52 h-14 rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer "
                    >
                      {" "}
                      تایید کد یکبار مصرف
                    </button>
                  </div>
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default ForgetPassWord;
