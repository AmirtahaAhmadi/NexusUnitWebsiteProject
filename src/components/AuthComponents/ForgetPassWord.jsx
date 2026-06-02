import { ErrorMessage, Field, Form, Formik } from "formik";
import React from "react";
import * as Yup from "yup";
import cancele from "../../assets/close-circle.svg";
import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";
import OtpTimer from "./Timer";
import {
  postForgetPassword,
  postResetPassword,
} from "../../core/Interceptor/Services/AuthPageServices/post";

const ForgetPassWord = ({ setStatus, Step, setStep }) => {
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
      <div className="flex flex-col justify-center h-fit mr-[-13px]   max-xl:w-[410px]  ">
        {Step == 1 ? (
          <div className="flex flex-wrap justify-between  md:max-w-[390px] max-md:max-w-[300px]">
            <h2 className="text-[30px] text-[#161439] font-semibold  mr-[20px]">
              تغییر رمز عبور
            </h2>
            <img src={cancele} alt="" className="" onClick={handelNavigate} />
          </div>
        ) : Step == 2 ? (
          <div className="flex flex-wrap justify-between  md:max-w-[390px] max-md:max-w-[300px]">
            <h2 className="text-[30px] max-md:text-2xl text-[#161439] font-semibold mt-5 mr-4.5 md:text-[28px]">
              {" "}
              دریافت کد
            </h2>
            <img
              src={cancele}
              alt=""
              className="ml-3"
              onClick={handelNavigate}
            />
            <h3 className="text-[20px] text-[#6d6c80] mr-12 mt-5">
              {" "}
              کدی که برای شما ارسال شد را اینجا وارد کنید{" "}
            </h3>
          </div>
        ) : (
          <div className="justify-between flex flex-wrap w-[400px]  md:w-[370px]  max-md:w-[300px] ">
            <h2 className="text-[20px]  text-[#161439] mr-9  text-[32px]">
              {" "}
              رمز عبور جدید{" "}
            </h2>
            <img
              src={cancele}
              alt=""
              className=" ml-3"
              onClick={handelNavigate}
            />
            <h3 className="text-[20px] text-[#6d6c80] mr-5 mt-5">
              {" "}
              رمز عبور جدید خود را وارد کنید{" "}
            </h3>
          </div>
        )}
        <Formik
          initialValues={
            Step === 1
              ? {
                  email: "",
                }
              : Step === 2
                ? {
                    verifyCode: "",
                  }
                : {
                    newPassword: "",
                  }
          }
          onSubmit={
            Step === 1
              ? async (values) => {
                  try {
                    const response = await postForgetPassword(
                      values.email,
                      "http://localhost:5173/Auth",
                    );
                    console.log(response);
                    if (response.data.success === true) {
                      setStep(2);
                    }
                  } catch (error) {
                    if (error.response) {
                      console.log("Error Data:", error.response.data);
                      if (error.response.data.success === false) {
                        alert(error.response.data.message);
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
                      console.error(error);
                    }
                  } finally {
                    document.getElementById("email").value = "";
                    console.log(values);
                  }
                }
              : Step === 2
                ? async (values) => {
                    if (values.verifyCode == "000000") {
                      setStep(3);
                    }
                    document.getElementById("verifyCode").value = "";
                    console.log(values);
                  }
                : async (values) => {
                    try {
                      const response = await postResetPassword(
                        values.email,
                        values.newPassword,
                        values.newPassword,
                      );
                      console.log();

                      if (response.data.success == true) {
                        setStatus("login");
                        setStep(1);
                      }
                      console.log(response);
                    } catch (error) {
                      if (error.response) {
                        console.log("error data", error.response.data);

                        if (error.response.data.success === false) {
                          alert(error.response.data.message);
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
                        document.getElementById("newPassword").value = "";
                        console.error(error);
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
                    ? "flex flex-col justify-center gap-5 mt-10  w-[400px]  max-md:w-[315px] md:w-[400px]"
                    : "flex flex-col justify-center gap-5  w-[400px]  max-md:w-[315px] md:w-[400px]"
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
                      className="w-[365px]  h-[56px] rounded-[50px] max-w-[330px] max-md:max-w-[260px]  text-gray-400 border-2 border-[#cfd8dc] flex justify-center mr-3.5 pr-2"
                    />
                    <ErrorMessage
                      name="email"
                      component={"span"}
                      className="text-red-700 mr-10"
                    />
                    <div className="flex justify-center mt-8 w-[390px] h-[110px] max-xl:w-[310px] md:w-[406px]  max-xl:h-[110px]  max-xl:flex max-xl:justify-center">
                      <button
                        className="w-[208px] h-[56px]  rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer  max-md:max-w-[250px] mt-9"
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
                  <div className="flex justify-center ">
                    <OtpInput
                      className="border-2 border-gray-600 bg-amber-300 flex justify-center"
                      value={values.verifyCode}
                      onChange={(val) => setFieldValue("verifyCode", val)}
                      numInputs={6}
                      renderInput={(props) => (
                        <input
                          {...props}
                          className="border-2 border-gray-400 text-black rounded-[16px]"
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
                  <ErrorMessage
                    name="verifyCode"
                    component={"span"}
                    className="text-red-700 mr-10"
                  />

                  <OtpTimer />
                  <div className="flex justify-center">
                    <button
                      className="w-[208px] h-[56px] rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer"
                      type="submit"
                    >
                      تایید کد یکبار مصرف
                    </button>
                  </div>
                  <div className="text-black flex justify-center">
                    کد ارسال نشد؟{" "}
                    <span className="text-[20px] text-[#1BCBE3]">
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
                    className="w-[365px]  h-[56px] rounded-[50px] max-w-[330px] max-md:max-w-[260px]  text-gray-400 border-2 border-[#cfd8dc] flex justify-center mr-3.5 pr-2"
                  />
                  <ErrorMessage
                    name="newPassword"
                    component={"span"}
                    className="text-red-700 mr-10"
                  />
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="w-[208px] h-[56px] rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer "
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
