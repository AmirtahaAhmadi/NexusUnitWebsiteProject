import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import cancele from "../../assets/close-circle.svg";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import OtpInput from "react-otp-input";
import OtpTimer from "./Timer";
import {
  postRegister,
  postSendVerifyMessage,
  postVerifyMessage,
} from "../../core/Interceptor/Services/AuthPageServices/post";
import { useEffect, useState } from "react";
import moonIcon from "../../core/Icons/MoonIcon.svg";
// import sunImg from "../../assets/SunImg.png";
import sunIcon from "../../core/Icons/SunIcon.svg";
import useDarkMode from "../../Hooks/useDarkMode";
import AddAccountStore from '../../StateManagement/AddAccountStore';
import { postAddAccount } from "../../core/Interceptor/Services/MultiAccountServices/post";
import { getUserDetails } from "../../core/Interceptor/Services/MultiAccountServices/get";
import { Eye, EyeOff } from "lucide-react";



const SingUp = ({ setStatus, Step, setStep }) => {
  const { isDarkOn, toggle } = useDarkMode();

  const { addAccountStatus, setAddAccountStatus } = AddAccountStore();

  const [passVisibility, setPassVisibility] = useState(false);
  const [passRepeatVisibility, setPassRepeatVisibility] = useState(false);

  const [userGmail, setUserGmail] = useState("");
  const navigate1 = useNavigate();
  const handelNavigate = () => {
    navigate1("/");
  };
  const navigateToDashboard = useNavigate();

  // const [userCurrentAccountId, setUserCurrentAccountId] = useState();
  const [userCurrentAccount, setUserCurrentAccount] = useState({});
  const [userAccounts, setUserAccounts] = useState(JSON.parse(localStorage.getItem("userAccounts")));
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

  const isMobile = window.innerWidth < 640;

  const ValidationSchema1 = Yup.object({
    gmail: Yup.string().required("جیمیل را نمیتوانید خالی بزارید"),
  });
  const ValidationSchema2 = Yup.object({
    verifyCode: Yup.string().required("کد را نمیتوانید خالی بزارید"),
  });
  const ValidationSchema3 = Yup.object({
    phoneNumber: Yup.string().required("شماره تماس را نمیتوانید خالی بزارید"),
    password: Yup.string().required("رمز را نمیتوانید خالی بزارید"),
    repetpassword: Yup.string().required("تکرار رمز را نمیتوانید خالی بزارید"),
  });

  return (
    <>
      <div className="w-full flex flex-col">
        {Step == 1 ? (
          <>
            <div className="w-full flex flex-wrap justify-between items-center mt-4">
              <p className="text-[30px] text-custom-gray-1 dark:text-white-400 font-semibold">
                ساخت حساب کاربری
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
          </>
        ) : Step == 2 ? (
          <div className="w-full flex flex-wrap justify-between items-center mt-4">
            <p className="text-[30px] text-custom-gray-1 dark:text-white-400 font-semibold">
              کد تایید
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
              کد به ایمیل شما ارسال شده
            </h3>
          </div>
        ) : (
          <div className="w-full flex flex-wrap justify-between items-center mt-4">
            <p className="text-[30px] text-custom-gray-1 dark:text-white-400 font-semibold">
              ورود به حساب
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
              ? async (values, { resetForm }) => {
                try {
                  const response = await postSendVerifyMessage(values.gmail);
                  console.log(response);
                  if (response.data.success === true) {
                    setUserGmail(values.gmail);
                    setStep(2);
                    toast.success("کد تایید ارسال شد");
                  }
                } catch (error) {
                  if (error.response) {
                    console.log("Error Data :", error.response.data);
                    if (error.response.data.success) {
                      toast.error(error.response.data.message);
                    } else {
                      console.log("خطایی رخ داده است");
                    }
                  } else if (error.request) {
                    toast.error(
                      "خطا در ارتباط با سرور، اینترنت خود را بررسی کنید",
                    );
                  } else {
                    console.error(error);
                  }
                } finally {
                  resetForm();
                }
              }
              : Step === 2
                ? async (values, { setFieldValue }) => {
                  try {
                    const response = await postVerifyMessage(
                      userGmail,
                      values.verifyCode,
                    );
                    console.log(response);
                    if (response.data.success == true) {
                      setStep(3);
                      toast.success("کد تایید شد");
                    }
                  } catch (error) {
                    if (error.response) {
                      console.log("Error Data :", error.response.data);
                      if (error.response.data.success === false) {
                        toast.error(error.response.data.message);
                      } else {
                        console.log("خطایی  رخ داده است");
                      }
                    } else if (error.request) {
                      toast.error("خطا در ارتباط با سرور");
                    } else {
                      console.error(error);
                    }
                  } finally {
                    setFieldValue("verifyCode", "");
                  }
                }
                : async (values, { resetForm }) => {
                  try {
                    const response = await postRegister(
                      values.password,
                      userGmail,
                      values.phoneNumber,
                    );
                    if (addAccountStatus) {
                      const response2 = await getUserDetails(response.data.id);
                      setUserCurrentAccount({
                        userId: response2.data.id,
                        userToken: response.data.token,
                        userName: response2.data.fName + " " + response2.data.lName,
                        userImage: response2.data.currentPictureAddress,
                        userGmail: response2.data.gmail,
                        userPhoneNumber: response2.data.phoneNumber
                      })
                      const response3 = await postAddAccount(userGmail, values.password);
                      console.log(response3.data)
                      toast.success("ثبت نام با موفقیت انجام شد");
                      setAddAccountStatus(false);
                      navigateToDashboard('/dashboard');
                      setStep(1);
                    }
                    if (response.data.success == true) {
                      setStatus("login");
                      setStep(1);
                      toast.success("ثبت نام با موفقیت انجام شد");
                    }
                    console.log(response);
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
                    } else {
                      console.error(error);
                    }
                  } finally {
                    resetForm();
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
                  ? "px-2 flex flex-col justify-center gap-2 text-custom-gray-1 dark:text-white-400 mt-10"
                  : Step === 2
                    ? "px-2 flex flex-col justify-center gap-6 text-custom-gray-1 dark:text-white-400 mt-10"
                    : "px-2 flex flex-col justify-center gap-5 text-custom-gray-1 dark:text-white-400 mt-10"
              }
            >
              {Step === 1 ? (
                <>
                  <div className="flex flex-col justify-center mt-8 sm:max-w-105  ">
                    <div className="w-full h-19 relative flex flex-col">
                      <Field
                        type="text"
                        name="gmail"
                        id="gmail"
                        placeholder="ایمیل"
                        className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                      />
                      <ErrorMessage
                        name="gmail"
                        component={"span"}
                        className="absolute bottom-0 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                      />
                    </div>
                    <div className="w-full flex justify-center mt-8 max-xl:h-15 max-xl:flex max-xl:justify-center">
                      <button
                        type="submit"
                        className="w-52 h-14 rounded-[80px] text-[16px] text-center bg-custom-blue-1 text-white-100 cursor-pointer transition-all duration-100 hover:bg-custom-blue-2"
                      >
                        دریافت کد یکبار مصرف
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-center gap-1 text-[14px] max-w-100 sm:max-w-105 max-md:max-w-75 mt-2 mb-5">
                    حساب کاربری دارید؟
                    <span
                      onClick={() => {
                        setStatus("login");
                        setStep(1);
                      }}
                      className="text-custom-blue-1 cursor-pointer"
                    >
                      وارد شوید
                    </span>
                  </div>
                </>
              ) : Step === 2 ? (
                <div className="w-full flex flex-col justify-center gap-8 h-fit">
                  <div className="relative flex justify-center">
                    <div className="otp-container" style={{ direction: "ltr" }}>
                      <OtpInput
                        value={values.verifyCode || ""}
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
                  <OtpTimer />
                  <div className="flex justify-center">
                    <button
                      type="submit"
                      className="w-52 h-14 text-center text-[16px] bg-custom-blue-1 text-white-100 transition-all duration-100 cursor-pointer rounded-[80px] hover:bg-custom-blue-2"
                    >
                      ساخت حساب کاربری
                    </button>
                  </div>
                  <div className="flex justify-center gap-1 text-[14px] text-custom-gray-1 dark:text-white-400 mb-5">
                    کد ارسال نشد؟
                    <span
                      onClick={() => {
                        setStatus("SingUp");
                        setStep(1);
                      }}
                      className="text-custom-blue-1 cursor-pointer"
                    >
                      ارسال دوباره
                    </span>
                  </div>
                </div>
              ) : (
                <div className="w-full relative flex flex-col justify-center gap-7">
                  <Field
                    type="text"
                    name="phoneNumber"
                    id="phoneNumber"
                    placeholder="شماره تماس"
                    className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                  />
                  <ErrorMessage
                    name="phoneNumber"
                    component={"span"}
                    className="absolute top-15 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                  />

                  <Field
                    type={passVisibility ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="رمز عبور"
                    className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                  />
                  <button type="button" onClick={() => { setPassVisibility(prev => !prev) }} className='absolute top-25.5 left-4 cursor-pointer'>
                    {passVisibility ? (
                      <Eye className='w-5.5 h-5.5 text-custom-gray-4 dark:text-white-300' />
                    ) : (
                      <EyeOff className='w-5.5 h-5.5 text-custom-gray-4 dark:text-white-300' />
                    )}
                  </button>
                  <ErrorMessage
                    name="password"
                    component={"span"}
                    className="absolute top-36 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                  />

                  <Field
                    type={passRepeatVisibility ? "text" : "password"}
                    name="repetpassword"
                    id="repetpassword"
                    placeholder="تکرار رمز عبور"
                    className="w-full text-[16px] h-14 pr-3 rounded-[50px] outline-0 border-2 border-white-700"
                  />
                  <button type="button" onClick={() => { setPassRepeatVisibility(prev => !prev) }} className='absolute top-46.5 left-4 cursor-pointer'>
                    {passRepeatVisibility ? (
                      <Eye className='w-5.5 h-5.5 text-custom-gray-4 dark:text-white-300' />
                    ) : (
                      <EyeOff className='w-5.5 h-5.5 text-custom-gray-4 dark:text-white-300' />
                    )}
                  </button>
                  <ErrorMessage
                    name="repetpassword"
                    component="span"
                    className="absolute top-57 right-1 text-custom-red-5 dark:text-custom-red-1 text-[11px]"
                  />
                  <div className="w-full flex justify-center mt-3 mb-6">
                    <button
                      type="submit"
                      className="w-52 h-14 rounded-[80px] bg-custom-blue-1 text-[16px] text-white-100 cursor-pointer flex justify-center items-center transition-all duration-100 hover:bg-custom-blue-2"
                    >
                      تکمیل ثبت نام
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

export default SingUp;
