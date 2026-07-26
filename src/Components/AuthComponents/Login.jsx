import { Field, Form, Formik, ErrorMessage } from "formik";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import cancele from "../../assets/close-circle.svg";
import OtpInput from "react-otp-input";
import OtpTimer from "./Timer";
import {
  postLogin,
  postTwoStepAuth,
} from "../../core/Interceptor/Services/AuthPageServices/post";
import moonIcon from "../../core/Icons/MoonIcon.svg";
// import sunImg from "../../assets/SunImg.png";
import sunIcon from "../../core/Icons/SunIcon.svg";
import useDarkMode from "../../Hooks/useDarkMode";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import { getUserDetails } from "../../core/Interceptor/Services/MultiAccountServices/get";
import AddAccountStore from "../../StateManagement/AddAccountStore";

const Login = ({
  setStatus,
  Step,
  setStep,
  twoStepAuth,
  setTwoStepAuth,
  phoneOrGmail,
  setPhoneOrGmail,
  password,
  setPassword,
}) => {
  const { isDarkOn, toggle } = useDarkMode();

  const { addAccountStatus, setAddAccountStatus } = AddAccountStore();

  const [currentUserId, setCurrentUserId] = useState();
  const [userCurrentAccount, setUserCurrentAccount] = useState({});
  const [userAccounts, setUserAccounts] = useState(
    JSON.parse(localStorage.getItem("userAccounts")) || []
  );
  useEffect(() => {
    console.log(userCurrentAccount)
    // console.log(userAccounts)
    if (userCurrentAccount && addAccountStatus && Object.keys(userCurrentAccount).length > 0) {
      setUserAccounts(prev => {
        const existingIndex = prev.findIndex(
          item => item.userId == userCurrentAccount.userId
        );
        let updated;
        if (existingIndex !== -1) {
          updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            ...userCurrentAccount,
          };
        } else {
          updated = [...prev, userCurrentAccount];
        }
        localStorage.setItem("userAccounts", JSON.stringify(updated))
        return updated;

        // const alreadyExists = prev.some(item => item.userId === userCurrentAccount.userId);
        // if (alreadyExists) return prev;

        // const updated = [...prev, userCurrentAccount]
      })
    }
  }, [userCurrentAccount])

  const navigate2 = useNavigate();
  const handelNavigate2 = () => {
    navigate2("/");
  };
  const navigate3 = useNavigate();

  const [passwordVisibility, setPasswordVisibility] = useState(false);
  const [token, setToken] = useState("");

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
      const response = await postLogin(phoneOrGmail, password, true);
      if (response.data.success === true) {
        console.log(response.data.message);
      }
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  useEffect(() => {
    if (twoStepAuth) {
      postLoginForTwoStepAuth();
    }
  }, []);

  const navigate1 = useNavigate();

  return (
    <>
      <div className="w-full flex flex-col">
        {Step === 1 ? (
          <div className="flex flex-wrap justify-between items-center mt-4 mb-12 gap">
            <p className="text-[30px] max-md:text-2xl text-custom-gray-1 dark:text-white-400 font-semibold">
              ورود به حساب
            </p>
            <div className="flex flex-wrap gap-3 items-center">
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
                onClick={() => {
                  handelNavigate2();
                  setStep(1);
                }}
                className="w-6 h-6 cursor-pointer"
              />
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-wrap justify-between mt-5">
            <p className="text-[32px] text-custom-gray-1 dark:text-white-400 font-semibold">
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
                  handelNavigate2();
                  setStep(1);
                }}
              />
            </div>

            <h3 className="text-[14px] text-custom-gray-4 dark:text-white-300 mt-3">
              کدی که برای شما ارسال شده را اینجا قرار دهید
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
                  // console.log(response);
                  setCurrentUserId(response.data.id)
                  if (addAccountStatus && !twoStepAuth) {
                    const response2 = await getUserDetails(response.data.id);
                    setUserCurrentAccount({
                      userId: response2.data.id,
                      userToken: response.data.token,
                      userName: response2.data.fName + " " + response2.data.lName,
                      userImage: response2.data.currentPictureAddress,
                      userGmail: response2.data.gmail,
                      userPhoneNumber: response2.data.phoneNumber
                    })
                  }

                    if (response.data.success === true) {
                      if (response.data.token == null) {
                        setTwoStepAuth(true);
                        setPhoneOrGmail(values.phoneOrGmail);
                      }
                      if (
                        response.data.token !== null &&
                        response.data.token !== undefined
                      ) {
                        setToken(response.data.token);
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
                    resetForm();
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
                      localStorage.setItem("token", response.data.token);
                      if (addAccountStatus) {
                        const response2 = await getUserDetails(currentUserId);
                        setUserCurrentAccount({
                          userId: response2.data.id,
                          userToken: response.data.token,
                          userName: response2.data.fName + " " + response2.data.lName,
                          userImage: response2.data.currentPictureAddress,
                          userGmail: response2.data.gmail,
                          userPhoneNumber: response2.data.phoneNumber
                        })
                        setTwoStepAuth(false)
                        setPhoneOrGmail(0)
                        setPassword(0)
                        setAddAccountStatus(false);
                        navigate3('/dashboard');
                        setStep(1);
                      } else {
                        navigate1("/");
                      }
                      setTwoStepAuth(false)
                      setPhoneOrGmail(0)
                      setPassword(0)
                      setStep(1)
                    }
                  } catch (error) {
                    const message = error.response.data.message ?? 'متاسفانه مشکلی پیش آمده';
                    toast.error(message)
                  }
                } else {
                  await new Promise((response) => setTimeout(response, 200));
                  if (values.verifyCode == "000000") {
                    localStorage.setItem("token", token);
                    if (addAccountStatus) {
                      setAddAccountStatus(false);
                      navigate3('/dashboard');
                      setStep(1);
                    } else {
                      navigate1("/");
                    }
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
          {({ values, setFieldValue, handleChange }) => (
            <Form
              className={
                Step === 1
                  ? "px-2 flex flex-col justify-center gap-2 text-custom-gray-1 dark:text-white-400 mt-5"
                  : "px-2 flex flex-col justify-center gap-4 text-custom-gray-1 dark:text-white-400 mt-10"
              }
            >
              {Step === 1 ? (
                <>
                  <div className="w-full h-19 relative flex flex-col">
                    <Field
                      type="text"
                      name="phoneOrGmail"
                      id="phoneOrGmail"
                      placeholder="ایمیل یا شماره موبایل"
                      className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                    />
                    <ErrorMessage
                      name="phoneOrGmail"
                      component={"span"}
                      className="absolute bottom-0 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                    />
                  </div>
                  <div className="w-full h-19 relative flex flex-col">
                    <Field
                      type={passwordVisibility ? "text" : "password"}
                      name="password"
                      id="password"
                      placeholder="رمز عبور"
                      className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPasswordVisibility((prev) => !prev);
                      }}
                      className="absolute top-4.5 left-4 cursor-pointer"
                    >
                      {passwordVisibility ? (
                        <Eye className="w-5.5 h-5.5 text-custom-gray-4 dark:text-white-300" />
                      ) : (
                        <EyeOff className="w-5.5 h-5.5 text-custom-gray-4 dark:text-white-300" />
                      )}
                    </button>
                    <ErrorMessage
                      name="password"
                      component={"span"}
                      className="absolute bottom-0 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                    />
                  </div>
                  <div className="w-full flex flex-wrap justify-between">
                    <div className="flex flex-wrap gap-1">
                      <Field
                        type="checkbox"
                        id="rememberMe"
                        name="rememberMe"
                        onChange={(e) => {
                          handleChange(e);
                        }}
                        className="cursor-pointer"
                      />
                      <label
                        htmlFor="rememberMe"
                        className="text-custom-gray-4 dark:text-white-300 text-[14px] cursor-pointer"
                      >
                        مرا به خاطر بسپار
                      </label>
                    </div>
                    <span
                      onClick={() => {
                        setStatus("ForgetPassWord");
                        setStep(1);
                      }}
                      className="outline-0 text-[14px] text-custom-blue-1 cursor-pointer"
                    >
                      رمز عبور را فراموش کردم
                    </span>
                  </div>
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="w-52 h-14 rounded-[80px] text-[16px] bg-custom-blue-1 text-white transition-all duration-100 cursor-pointer hover:bg-custom-blue-2 mt-2"
                    >
                      دریافت کد تایید
                    </button>
                  </div>
                  <div className="text-[14px] pb-6 max-md:gap-2 flex justify-center gap-1 mt-2">
                    حساب کاربری دارید؟
                    <span
                      onClick={() => {
                        setStatus("SignUp");
                        setStep(1);
                      }}
                      className="text-custom-blue-1 cursor-pointer"
                    >
                      ثبت نام
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col justify-center mt-2">
                    <div className="relative flex justify-center">
                      <div
                        className="otp-container"
                        style={{ direction: "ltr" }}
                      >
                        <OtpInput
                          value={values.verifyCode}
                          onChange={(val) => setFieldValue("verifyCode", val)}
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
                  </div>
                  <OtpTimer />
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="w-52 h-14 rounded-[80px] text-center  bg-custom-blue-1 text-white transition-all duration-100 cursor-pointer hover:bg-custom-blue-2"
                    >
                      تایید کد یکبار مصرف
                    </button>
                  </div>
                  <div className="text-custom-gray-1 dark:text-white-400 text-[16px] flex justify-center gap-1">
                    کد ارسال نشد؟{" "}
                    <span
                      onClick={() => {
                        setStatus("login");
                        setStep(1);
                      }}
                      className="text-[14px] cursor-pointer text-custom-blue-1 mb-3"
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
