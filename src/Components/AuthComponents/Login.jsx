import { Field, Form, Formik, ErrorMessage } from "formik";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import cancele from "../../assets/close-circle.svg";
import OtpInput from "react-otp-input";
import OtpTimer from "./Timer";
import { postLogin, postTwoStepAuth } from "../../core/Interceptor/Services/AuthPageServices/post";
import moonIcon from "../../core/Icons/MoonIcon.svg";
import sunImg from "../../assets/SunImg.png";
import useDarkMode from "../../Hooks/useDarkMode";
import { toast } from "react-toastify";

const Login = ({ setStatus, Step, setStep, twoStepAuth, setTwoStepAuth, phoneOrGmail, setPhoneOrGmail, password, setPassword }) => {
  const { isDarkOn, toggle } = useDarkMode();

  const navigate2 = useNavigate();
  const handelNavigate2 = () => {
    navigate2("/");
  };
  const [token, setToken] = useState("");
  const [userCurrentAccount, setUserCurrentAccount] = useState({});
  const [userAccounts, setUserAccounts] = useState(JSON.parse(localStorage.getItem("userAccounts")));
  useEffect(() => {
    // console.log(userAccounts)
    localStorage.setItem("userAccounts", JSON.stringify(userAccounts))
  }, [userAccounts])

  const validationSchema1 = Yup.object({
    phoneOrGmail: Yup.string().required("ایمیل نمی تواند خالی باشد"),
    password: Yup.string().required("رمز عبور نمی تواند خالی باشد"),
    rememberMe: Yup.boolean(),
  });
  const validationSchema2 = Yup.object({
    verifyCode: Yup.string().required("کد نمی تواند خالی باشد"),
  });
  const isMobile = window.innerWidth < 640;

  const postLoginForTwoStepAuth = async () => {
    try {
      const response = await postLogin(
        phoneOrGmail,
        password,
        true,
      );
      if (response.data.success === true) {
        console.log(response.data.message)
      }
    } catch (error) {
      console.log(error.response.data.message)
    }
  }

  useEffect(() => {
    if (twoStepAuth) {
      postLoginForTwoStepAuth()
    }
  }, [])

  const navigate1 = useNavigate();

  return (
    <>
      <div className="flex flex-col">
        {Step === 1 ? (
          <div className="flex flex-wrap justify-between mb-12 gap">
            {" "}
            <h2 className="text-[32px] max-md:text-2xl text-[#161439] font-semibold mt-5  md:text-[28px] ">
              ورود به حساب{" "}
            </h2>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              {" "}
              <img
                src={cancele}
                alt=""
                className="ml-3"
                onClick={handelNavigate2}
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
          </div>
        ) : (
          <div className="flex flex-wrap justify-between  md:max-w-97.5 max-md:max-w-75">
            <h2 className="text-[32px] max-md:text-2xl text-[#161439] font-semibold mt-8 mr-5   ">
              دریافت کد{" "}
            </h2>
            <div className="flex flex-wrap gap-3 justify-around items-center">
              {" "}
              <img
                src={cancele}
                alt=""
                className="ml-3"
                onClick={handelNavigate2}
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

            <h3 className="text-[14px] max-md:text-[16px] text-[#6d6c80]  mt-5 mr-5">
              کدی که برای شما ارسال شده را اینجا قرار دهید{" "}
            </h3>
          </div>
        )}

        <Formik
          initialValues={
            Step === 1
              ? {
                phoneOrGmail: "",
                password: "",
                rememberMe: false,
              }
              : {
                verifyCode: "",
              }
          }
          onSubmit={
            Step === 1
              ? async (values, { resetForm }) => {
                try {
                  const response = await postLogin(
                    values.phoneOrGmail,
                    values.password,
                    values.rememberMe,
                  );
                  console.log(response);
                  if (response.data.success === true) {
                    if (response.data.token == null) {
                      setTwoStepAuth(true)
                      setPhoneOrGmail(values.phoneOrGmail)
                    }
                    if (response.data.token !== null && response.data.token !== undefined) {
                      setToken(response.data.token);
                      setUserCurrentAccount({ userId: response.data.id, userToken: response.data.token, userPhoneNumber: response.data.phoneNumber })
                      // console.log(response.data.token);
                    }
                    // console.log(response.data);
                    setStep(2);
                    toast.success("کد تایید ارسال شد");
                  }
                } catch (error) {
                  if (error.response) {
                    console.log("Error Data :", error.response.data);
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
                    console.log(error);
                  }
                } finally {
                  resetForm()
                  console.log(values);
                }
              }
              : async (values) => {
                if (twoStepAuth) {
                  try {
                    const response = await postTwoStepAuth(values.verifyCode, phoneOrGmail);
                    if (response.data.success == true) {
                      toast.success(response.data.message)
                      setToken(response.data.token)
                      setUserCurrentAccount({ userId: response.data.id, userToken: response.data.token, userPhoneNumber: response.data.phoneNumber })
                      localStorage.setItem("token", response.data.token);
                      if (!userAccounts.some(item => JSON.stringify(item) === JSON.stringify(userCurrentAccount))) {
                        setUserAccounts(prev => [...prev, userCurrentAccount])
                      }
                      setTwoStepAuth(false)
                      setPhoneOrGmail(0)
                      setPassword(0)
                      setStep(1)
                      navigate1("/");
                    }
                  } catch (error) {
                    const message = error.response.data.message ?? 'متاسفانه مشکلی پیش آمده';
                    toast.error(message)
                  }
                } else {
                  await new Promise((response) => setTimeout(response, 200));
                  if (values.verifyCode == "000000") {
                    // console.log(token)
                    localStorage.setItem("token", token);
                    if (!userAccounts.some(item => JSON.stringify(item) === JSON.stringify(userCurrentAccount))) {
                      setUserAccounts(prev => [...prev, userCurrentAccount])
                    }
                    navigate1("/");
                    toast.success("ورود موفق بود");
                  } else {
                    toast.error("کد اشتباه است");
                  }
                }
                console.log(phoneOrGmail)
              }
          }
          validationSchema={Step === 1 ? validationSchema1 : validationSchema2}
        >
          {({ values, setFieldValue, handleSubmit }) => (
            <Form
              className={
                Step === 1
                  ? "flex flex-col justify-center gap-5 mt-10 max-md:mt-5 md:mt-2"
                  : "flex flex-col justify-center gap-5 mt-10 max-md:mt-5"
              }
            >
              {Step === 1 ? (
                <>
                  <div className="flex flex-col justify-center ">
                    <Field
                      type="text"
                      name="phoneOrGmail"
                      id="phoneOrGmail"
                      placeholder="    ایمیل یا شماره موبایل"
                      className="w-91.25 text-[16px]  h-14 rounded-[50px] outline-0 max-w-82.5 border-2 border-[#cfd8dc]  max-md:max-w-67.5  text-gray-400  flex justify-center mr-3.5 pr-2"
                    />
                    <ErrorMessage
                      name="phoneOrGmail"
                      component={"span"}
                      className="text-red-700 mr-10"
                    />
                  </div>
                  <div className="flex flex-col justify-center">
                    <Field
                      type="password"
                      name="password"
                      id="password"
                      placeholder="رمز عبور"
                      className="w-91.25  text-[16px] h-14 rounded-[50px] outline-0 max-w-82.5 max-md:max-w-67.5 border-2 border-[#cfd8dc]  text-gray-400  flex justify-center mr-3.5 pr-2"
                    />
                    <ErrorMessage
                      name="password"
                      component={"span"}
                      className="text-red-700 mr-10"
                    />
                  </div>
                  <div className="flex flex-wrap justify-between  ">
                    <div className="flex flex-wrap gap-1">
                      <Field type="checkbox" name="rememberMe" />
                      <label
                        htmlFor="rememberMe"
                        className="text-gray-500 text-[14px]  cursor-pointer"
                      >
                        مرا به خاطر بسپار
                      </label>
                    </div>
                    <span
                      onClick={() => {
                        setStatus("ForgetPassWord");
                        setStep(1);
                      }}
                      className=" ml-5.25 outline-0 text-[14px] text-[#1BCBE3]  cursor-pointer"
                    >
                      {" "}
                      رمز عبور را فراموش کردم{" "}
                    </span>
                  </div>
                  <div className="flex justify-center">
                    <button
                      className="w-52 h-14 rounded-[80px]   text-[16px]  bg-[#1BCBE3] text-white cursor-pointer "
                      type="submit"
                    >
                      {" "}
                      دریافت کد تایید{" "}
                    </button>
                  </div>
                  <div className="text-black text-[14px] pb-6 cursor-pointer max-md:gap-2 flex justify-center gap-1">
                    حساب کاربری دارید؟{" "}
                    <span
                      onClick={() => {
                        setStatus("SignUp");
                        setStep(1);
                      }}
                      className=" text-[14px]  max-md:text-[14px]  cursor-pointer text-[#1BCBE3]"
                    >
                      ثبت نام
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {" "}
                  <div className="flex flex-col justify-center mt-7 pr-7">
                    <div className="flex justify-center   ">
                      <div
                        className="otp-container"
                        style={{ direction: "ltr" }}
                      >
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
                      className="text-red-700 mr-14"
                    />
                  </div>
                  <OtpTimer />
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="w-52 h-14 rounded-[80px]   text-center  bg-[#1BCBE3] text-white cursor-pointer "
                    >
                      {" "}
                      تایید کد یکبار مصرف
                    </button>
                  </div>
                  <div className="text-black text-[16px] flex justify-center gap-1">
                    کد ارسال نشد؟{" "}
                    <span
                      onClick={() => {
                        setStatus("login");
                        setStep(1);
                      }}
                      className="text-[14px]  cursor-pointer text-[#1BCBE3]"
                    >
                      ارسال دوباره{" "}
                    </span>
                  </div>
                </>
              )}
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default Login;
