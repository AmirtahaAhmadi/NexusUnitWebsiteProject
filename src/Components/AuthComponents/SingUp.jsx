import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import cancele from "../../assets/close-circle.svg";

import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";
import OtpTimer from "./Timer";
import {
  postRegister,
  postSendVerifyMessage,
  postVerifyMessage,
} from "../../core/Interceptor/Services/AuthPageServices/post";

const SingUp = ({ setStatus, Step, setStep }) => {
  const navigate1 = useNavigate();
  const handelNavigate = () => {
    navigate1("/");
  };
  const isMobile = window.innerWidth < 640;

  const ValidationSchema1 = Yup.object({
    gmail: Yup.string().required("جیمیل را نمیتوانید خالی بزارید"),
  });
  const ValidationSchema2 = Yup.object({
    verifyCode: Yup.string().required("کد را نمیتوانید خالی بزارید"),
  });
  const ValidationSchema3 = Yup.object({
    phoneNumber: Yup.string().required("ایمیل  جدید را نمیتوانید خالی بزارید"),
    password: Yup.string().required("رمز جدید را نمیتوانید خالی بزارید"),
    repetpassword: Yup.string().required("رمز جدید را نمیتوانید خالی بزارید"),
  });

  return (
    <>
      <div className="flex flex-col justify-center w-74 h-108.25 -mr-3.25 mt-5    max-md:w-102.5 max-sm:w-77.5  md:w-100">
        {Step == 1 ? (
          <>
            <div className="flex flex-wrap justify-between w-122.5  md:max-w-97.5 max-md:max-w-75">
              <h2 className="text-[32px] text-[#161439] font-semibold  mr-5 max-2xl:text-2xl">
                ساخت حساب کاربری{" "}
              </h2>
              <img
                src={cancele}
                alt=""
                className=" "
                onClick={handelNavigate}
              />
            </div>
          </>
        ) : Step == 2 ? (
          <div className="flex flex-wrap justify-between  gap-1.5">
            <h2 className="text-[32px] text-[#161439] font-semibold mr-5 max-md:text-3xl ">
              {" "}
              کد تایید{" "}
            </h2>
            <img
              src={cancele}
              alt=""
              className="ml-6   max-md:mt-5.75"
              onClick={handelNavigate}
            />

            <h3 className="text-[16px] text-[#6d6c80] mr-4  ">
              {" "}
              کد به شماره ی 092134499449 ارسال شده درصورت اشتباه بودن{" "}
            </h3>
          </div>
        ) : (
          <div className="justify-between flex flex-wrap max-md:max-w-100 max-md:flex max-md:justify-around  w-100 max-2xl:w-75  pb-2.5 ">
            <h3 className="text-[32px] text-custom-gray-1 "> ورود به حساب </h3>
            <img src={cancele} alt="" className="" onClick={handelNavigate} />
          </div>
        )}
        <Formik
          initialValues={
            Step === 1
              ? {
                  gmail: "",
                }
              : Step === 2
                ? {
                    gmail: "",
                    verifyCode: "",
                  }
                : {
                    gmail: "",
                    phoneNumber: "",
                    password: "",
                    repetpassword: "",
                  }
          }
          onSubmit={
            Step === 1
              ? async (values) => {
                  try {
                    const response = await postSendVerifyMessage(values.gmail);
                    console.log(response);
                    if (response.data.success === true) {
                      setStep(2);
                    }
                  } catch (error) {
                    if (error.response) {
                      console.log("Error Data :", error.response.data);
                      if (error.response.data.success) {
                        alert(error.response.data.message);
                      } else {
                        console.log("خطایی رخ داده است");
                      }
                    } else if (error.request) {
                      alert(
                        "خطا در ارتباط با سرور لطفا اینترنت خود را چک کنید",
                      );
                      console.log(
                        "خطا در ارتباط با سرور لطفا اینترنت خود را چک کنید",
                      );
                    } else {
                      console.error(error);
                    }
                  } finally {
                    document.getElementById("gmail").value = "";
                    console.log(values);
                  }
                }
              : Step === 2
                ? async (values) => {
                    try {
                      const response = await postVerifyMessage(
                        values.gmail,
                        values.verifyCode,
                      );
                      console.log(response);
                      if (response.data.success == true) {
                        setStep(3);
                      }
                    } catch (error) {
                      if (error.response) {
                        console.log("Error Data :", error.response.data);
                        if (error.response.success === false) {
                          alert(error.response.data.message);
                        } else {
                          console.log("خطایی  رخ داده است");
                        }
                      } else if (error.request) {
                        alert(
                          "خطا در ارتباط با سرور لطفا اینترنت خود را چک کنید",
                        );
                        console.log(
                          "خطا در ارتباط با سرور لطفا اینترنت خود را چک کنید",
                        );
                      } else {
                        console.error(error);
                      }
                    } finally {
                      document.getElementById("verifyCode").value = "";
                      console.log(values);
                    }
                  }
                : async (values) => {
                    try {
                      const response = await postRegister(
                        values.password,
                        values.gmail,
                        values.phoneNumber,
                      );
                      if (response.data.success == true) {
                        setStatus("login");
                        setStep(1);
                      }
                      console.log(response);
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
                          "خطا در ارتباط با سرور لطفا اینترنت خود را چک کنید",
                        );
                        console.log(
                          "خطا در ارتباط با سرور لطفا اینترنت خود را چک کنید",
                        );
                      } else {
                        console.error(error);
                      }
                    } finally {
                      document.getElementById("phoneNumber").value = "";
                      document.getElementById("password").value = "";

                      console.log(values);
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
                  ? "flex flex-col justify-center  mt-10 max-md:mt-5 w-100  "
                  : Step === 2
                    ? "flex flex-col justify-center gap-6 mt-10 max-md:mt-5 w-100  max-md:max-w-80 "
                    : "flex flex-col justify-center gap-5 mt-10 max-md:mt-5"
              }
            >
              {Step === 1 ? (
                <>
                  <div className="flex flex-col justify-center  mt-10 sm:max-w-105  ">
                    <Field
                      type="text"
                      name="gmail"
                      id="gmail"
                      placeholder="ایمیل     "
                      className="w-91.25  h-14 rounded-[50px] max-w-82.5 max-md:max-w-65  text-gray-400 border-2 border-[#cfd8dc] flex justify-center mr-3.5 pr-2"
                    />
                    <ErrorMessage
                      name="gmail"
                      component={"span"}
                      className="text-red-700 mr-10"
                    />
                    <div className="flex justify-center mt-8  md:w-102 max-xl:h-15 max-2xl:w-75 max-xl:flex max-xl:justify-center">
                      <button
                        className="w-52 h-14 rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer  max-md:max-w-62.5 "
                        type="submit"
                      >
                        {" "}
                        دریافت کد یکبار مصرف{" "}
                      </button>
                    </div>
                  </div>{" "}
                  <div className="text-black flex justify-center max-w-100 sm:max-w-105  max-md:max-w-75 mt-5">
                    حساب کاربری دارید؟{" "}
                    <span
                      onClick={() => {
                        setStatus("login");
                        setStep(1);
                      }}
                      className="text-[20px] text-[#1BCBE3] "
                    >
                      وارد شوید{" "}
                    </span>
                  </div>
                </>
              ) : Step === 2 ? (
                <div className="flex flex-col justify-center gap-8  h-fit ">
                  <div className="flex justify-center ">
                    <div className="otp-container" style={{ direction: "ltr" }}>
                      <OtpInput
                        className="border-2 border-gray-600 bg-amber-300 flex justify-center"
                        value={values.verifyCode}
                        onChange={(val) => setFieldValue("verifyCode", val)}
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
                      className="w-52 h-14 rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer "
                      type="submit"
                    >
                      ساخت حساب کاربری{" "}
                    </button>
                  </div>
                  <div className="text-black flex justify-center">
                    کد ارسال نشد؟{" "}
                    <span
                      onClick={() => {
                        setStatus("SingUp");
                        setStep(1);
                      }}
                      className="text-[20px] text-[#1BCBE3]"
                    >
                      ارسال دوباره{" "}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col justify-center gap-7  ">
                  <Field
                    type="text"
                    name="phoneNumber"
                    id="phoneNumber"
                    placeholder=" ایمیل    "
                    className="w-91.25  h-14 rounded-[50px] max-w-82.5 md:w-92.5 max-md: text-gray-400 border-2 border-[#cfd8dc]   flex justify-center mr-3.5 pr-2 max-2xl:w-70 "
                  />
                  <ErrorMessage
                    name="phoneNumber"
                    component={"span"}
                    className="text-red-700 mr-10"
                  />
                  <Field
                    type="text"
                    name="password"
                    id="password"
                    placeholder=" رمز عبور    "
                    className="w-91..25  h-14 rounded-[50px] max-w-82.5 md:w-92.5 max-md: text-gray-400 border-2 border-[#cfd8dc]   flex justify-center mr-3.5 pr-2 max-2xl:w-70 "
                  />
                  <ErrorMessage
                    name="password"
                    component={"span"}
                    className="text-red-700 mr-10"
                  />
                  <Field
                    type="text"
                    name="repetpassword"
                    id="repetpassword"
                    placeholder="تکرار رمز عبور"
                    className="w-91.25 h-14 rounded-[50px] max-w-82.5 md:w-92.5 text-gray-400 border-2 border-[#cfd8dc] flex justify-center mr-3.5 pr-2 max-2xl:w-70"
                  />
                  <ErrorMessage
                    name="repetpassword"
                    component="span"
                    className="text-red-700 mr-10"
                  />
                  <div className="flex justify-center mt-8 pb-13 md:max-w-100 max-xl:h-15 max-xl:flex max-xl:justify-center">
                    <button
                      className="w-52 h-14 rounded-[80px]   bg-[#1BCBE3] text-white cursor-pointer  flex justify-center items-center"
                      type="submit"
                    >
                      {" "}
                      تکمیل ثبت نام{" "}
                    </button>{" "}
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

export default SingUp;
