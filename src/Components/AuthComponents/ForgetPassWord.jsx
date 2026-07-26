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
// import sunImg from "../../assets/SunImg.png";
import sunIcon from "../../core/Icons/SunIcon.svg";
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
      <div className="w-full flex flex-col">
        {Step == 1 ? (
          <div className="w-full flex flex-wrap justify-between items-center mt-4">
            <p className="text-[30px] text-custom-gray-1 dark:text-white-400 font-semibold">
              تغییر رمز عبور
            </p>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              <div
                onClick={() => {
                  toggle();
                }}
                className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
              >
                <img
                  src={isDarkOn ? moonIcon : sunIcon}
                  alt="themeIcon"
                  className="w-6.75 dark:w-6 max-lg:w-6 dark:max-lg:w-5 max-sm:w-5 dark:max-sm:w-4 h-6.75 dark:h-6 max-lg:h-6 dark:max-lg:h-5 max-sm:h-5 dark:max-sm:h-4"
                />
              </div>
              <img
                src={cancele}
                alt=""
                className="w-6 h-6 cursor-pointer"
                onClick={() => {
                  handelNavigate()
                  setStep(1)
                  setStatus('login')
                }}
              />
            </div>
          </div>
        ) : Step == 2 ? (
          <div className="w-full flex flex-wrap justify-between items-center mt-4">
            <p className="text-[30px] text-custom-gray-1 dark:text-white-400 font-semibold">
              دریافت کد
            </p>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              <div
                onClick={() => {
                  toggle();
                }}
                className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
              >
                <img
                  src={isDarkOn ? moonIcon : sunIcon}
                  alt="themeIcon"
                  className="w-6.75 dark:w-6 max-lg:w-6 dark:max-lg:w-5 max-sm:w-5 dark:max-sm:w-4 h-6.75 dark:h-6 max-lg:h-6 dark:max-lg:h-5 max-sm:h-5 dark:max-sm:h-4"
                />
              </div>
              <img
                src={cancele}
                alt=""
                className="w-6 h-6 cursor-pointer"
                onClick={() => {
                  handelNavigate()
                  setStep(1)
                  setStatus('login')
                }}
              />
            </div>
            <h3 className="w-full text-[14px] text-custom-gray-4 dark:text-white-300 mt-3">
              کدی که برای شما ارسال شد را اینجا وارد کنید
            </h3>
          </div>
        ) : (
          <div className="w-full flex flex-wrap justify-between items-center mt-4">
            <p className="text-[30px] text-custom-gray-1 dark:text-white-400 font-semibold">
              رمز عبور جدید
            </p>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              <div
                onClick={() => {
                  toggle();
                }}
                className={`w-12 max-lg:w-10 max-sm:w-8 h-12 max-lg:h-10 max-sm:h-8 flex justify-center items-center ${isDarkOn ? "bg-custom-gray-6 hover:bg-custom-gray-4" : "bg-white-100 hover:bg-white-600"} transition-all duration-100 cursor-pointer rounded-full`}
              >
                <img
                  src={isDarkOn ? moonIcon : sunIcon}
                  alt="themeIcon"
                  className="w-6.75 dark:w-6 max-lg:w-6 dark:max-lg:w-5 max-sm:w-5 dark:max-sm:w-4 h-6.75 dark:h-6 max-lg:h-6 dark:max-lg:h-5 max-sm:h-5 dark:max-sm:h-4"
                />
              </div>
              <img
                src={cancele}
                alt=""
                className="w-6 h-6 cursor-pointer"
                onClick={() => {
                  handelNavigate()
                  setStep(1)
                  setStatus('login')
                }}
              />
            </div>
            <h3 className="w-full text-[14px] text-custom-gray-4 dark:text-white-300 mt-3">
              رمز عبور جدید خود را وارد کنید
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
          {({ values, setFieldValue }) => (
            <Form
              className={
                Step === 1
                  ? "px-2 flex flex-col justify-center gap-5 text-custom-gray-1 dark:text-white-400 mt-15"
                  : Step === 2
                    ? "px-2 flex flex-col justify-center gap-5 text-custom-gray-1 dark:text-white-400 mt-10"
                    : "px-2 flex flex-col justify-center gap-5 text-custom-gray-1 dark:text-white-400 mt-10"
              }
            >
              {Step === 1 ? (
                <>
                  <div className="w-full relative flex flex-col justify-center">
                    <Field
                      type="text"
                      name="email"
                      id="email"
                      placeholder="ایمیل خود را وارد کنید"
                      className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                    />
                    <ErrorMessage
                      name="email"
                      component={"span"}
                      className="absolute top-15 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                    />
                  </div>
                  <div className="w-full flex justify-center mt-8 mb-6">
                    <button
                      type="submit"
                      className="w-52 h-14 text-[16px] text-center bg-custom-blue-1 text-white-100 transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2"
                    >
                      دریافت کد تایید
                    </button>
                  </div>
                </>
              ) : Step === 2 ? (
                <div className="w-full flex flex-col justify-center gap-6">
                  <div className="relative flex justify-center">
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
                            className="border-2 border-white-700 text-custom-gray-1 dark:text-white-400 rounded-2xl"
                          />
                        )}
                        inputStyle={{
                          width: isMobile ? "40px" : "45px",
                          height: isMobile ? "40px" : "50px",
                          margin: "3px",
                          fontSize: isMobile ? "16px" : "20px",
                        }}
                      />
                    </div>
                    <ErrorMessage
                      name="verifyCode"
                      component={"span"}
                      className="absolute bottom-0 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                    />
                  </div>
                  <OtpTimer />
                  <div className="w-full flex flex-col justify-center items-center gap-2 mb-5">
                    <div className="w-full flex justify-center">
                      <button
                        type="submit"
                        className="w-52 h-14 bg-custom-blue-1 text-[16px] text-center text-white-100 transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2"
                      >
                        تایید کد یکبار مصرف
                      </button>
                    </div>
                    <div className="flex justify-center gap-1 text-[14px]">
                      کد ارسال نشد؟
                      <span
                        onClick={() => {
                          setStatus("ForgetPassWord");
                          setStep(1);
                        }}
                        className="text-custom-blue-1 cursor-pointer"
                      >
                        ارسال دوباره
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="w-full relative flex flex-col justify-center gap-7">
                  <Field
                    type="text"
                    name="newPassword"
                    id="newPassword"
                    value={values.newPassword || ""}
                    placeholder="رمز عبور جدید را وارد کنید"
                    className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                  />
                  <ErrorMessage
                    name="newPassword"
                    component={"span"}
                    className="absolute top-15 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                  />
                  <div className="w-full flex justify-center mt-3 mb-6">
                    <button
                      type="submit"
                      className="w-52 h-14 bg-custom-blue-1 text-[16px] text-center text-white-100 transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2"
                    >
                      تغییر رمز عبور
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
