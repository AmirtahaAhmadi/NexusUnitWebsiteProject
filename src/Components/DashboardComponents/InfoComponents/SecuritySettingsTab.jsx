import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import { postChangePassword } from '../../../core/Interceptor/Services/DashboardServices/post';
import { putEditSecurity } from '../../../core/Interceptor/Services/DashboardServices/put';
import useDarkMode from '../../../Hooks/useDarkMode';
import { Eye, EyeOff } from 'lucide-react';

const SecuritySettingsTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();
  const { isDarkOn } = useDarkMode();
  const [currentPassInpVisibility, setCurrentPassInpVisibility] = useState(false);
  const [newPassInpVisibility, setNewPassInpVisibility] = useState(false);
  // console.log(userInfo)
  const validationSchema1 = Yup.object({
    oldPassword: Yup.string().required("اینپوت رمز فعلی نمی تواند خالی باشد"),
    newPassword: Yup.string().required("اینپوت رمز جدید نمی تواند خالی باشد"),
  });
  // const validationSchema2 = Yup.object({
  //   currentPassword: Yup.string().required("اینپوت رمز فعلی نمی تواند خالی باشد"),
  // });
  return (
    <>
      <div className='w-full h-full p-2 flex flex-col items-center gap-10'>
        <ToastContainer position='top-right' rtl={true} theme={isDarkOn ? 'dark' : 'light'} />
        <Formik
          initialValues={{
            oldPassword: '',
            newPassword: '',
          }}
          onSubmit={async (values) => {
            try {
              const response = await postChangePassword(values.oldPassword, values.newPassword);
              console.log(response)
              if (response.data.success === true) {
                toast.success('رمز عبور شما با موفقیت تغییر کرد')
              }
            } catch (error) {
              toast.error('متاسفانه مشکلی پیش آمده')
              if (error.response) {
                console.log('Error Data: ', error.response.data)
                if (error.response.data.success === false) {
                  console.log(error.response.data.message)
                } else {
                  console.log('خطایی رخ داده است')
                }
              } else if (error.request) {
                console.log('خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید')
              } else {
                console.error(error)
              }
            }
            finally {
              document.getElementById('oldPassword').value = ''
              document.getElementById('newPassword').value = ''
              setProfileInfoRender(prev => prev + 1)
            }
          }}
          validationSchema={validationSchema1}
        >
          <Form className='w-full flex flex-col items-center gap-5'>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col justify-between items-center text-custom-gray-1 dark:text-white-400'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="oldPassword" className='text-[14px]'>رمز عبور فعلی</label>
                <Field type={currentPassInpVisibility ? "text" : "password"} name="oldPassword" id="oldPassword" placeholder="رمز عبوری که در حال حاضر استفاده می کنید" className='w-full h-11 px-2 text-[14px] max-[450px]:text-[13px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <button type="button" onClick={() => { setCurrentPassInpVisibility(prev => !prev) }} className='absolute top-9.5 left-2.5 cursor-pointer'>
                  {currentPassInpVisibility ? (
                    <Eye className='w-5 h-5 text-custom-gray-1 dark:text-white-400' />
                  ) : (
                    <EyeOff className='w-5 h-5 text-custom-gray-1 dark:text-white-400' />
                  )}
                </button>
                <ErrorMessage name="oldPassword" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 dark:text-custom-red-1 text-[11px]' />
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="newPassword" className='text-[14px]'>رمز عبور جدید</label>
                <Field type={newPassInpVisibility ? "text" : "password"} name="newPassword" id="newPassword" placeholder="رمز عبور شامل ارقام و حروف" className='w-full h-11 px-2 text-[14px] max-[450px]:text-[13px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <button type="button" onClick={() => { setNewPassInpVisibility(prev => !prev) }} className='absolute top-9.5 left-2.5 cursor-pointer'>
                  {newPassInpVisibility ? (
                    <Eye className='w-5 h-5 text-custom-gray-1 dark:text-white-400' />
                  ) : (
                    <EyeOff className='w-5 h-5 text-custom-gray-1 dark:text-white-400' />
                  )}
                </button>
                <ErrorMessage name="newPassword" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 dark:text-custom-red-1 text-[11px]' />
              </div>
            </div>
            <div className='w-full flex items-center'>
              <button type="submit" className='h-11 px-3 text-[17px] max-[1000px]:text-[16px] max-[420px]:text-[15px] text-white-100 bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-blue-2 hover:text-white-200'>تغییر رمز عبور</button>
            </div>
          </Form>
        </Formik>
        {/* <Formik
          initialValues={{
            currentPassword: '',
            twoStepAuth: false,
          }}
          onSubmit={async (values) => {
            try {
              const response = await putEditSecurity(values.twoStepAuth, userInfo.gmail, userInfo.telegramLink);
              console.log(response)
              if (response.data.success === true) {
                alert(response.data.message)
              }
            } catch (error) {
              if (error.response) {
                console.log('Error Data: ', error.response.data)
                if (error.response.data.success === false) {
                  console.log(error.response.data.message)
                } else {
                  console.log('خطایی رخ داده است')
                }
              } else if (error.request) {
                console.log('خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید')
              } else {
                console.error(error)
              }
            }
            finally {
              // window.location.reload();
            }
          }}
          validationSchema={validationSchema2}
        >
          <Form className='w-full flex flex-col items-center gap-5'>
            <div className='w-full flex flex-col'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="currentPassword" className='text-[14px] text-custom-gray-1'>رمز عبور فعلی</label>
                <Field type="text" name="currentPassword" id="currentPassword" placeholder="رمز عبوری که در حال حاضر استفاده می کنید" className='w-full h-11 px-2 text-[14px] max-[450px]:text-[13px] text-custom-gray-1 border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <ErrorMessage name="currentPassword" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 text-[11px]' />
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex items-center gap-2'>
                <label htmlFor="twoStepAuth" className='text-[14px] text-custom-gray-1'>مایل به ورود دو مرحله ای هستم</label>
                <Field type="checkbox" name="twoStepAuth" id="twoStepAuth" className='w-5 h-5 appearance-none border border-white-700 bg-white-400 cursor-pointer rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
              </div>
            </div>
            <div className='w-full flex items-center'>
              <button type="submit" className='h-11 px-3 text-[17px] max-[1000px]:text-[16px] max-[420px]:text-[15px] text-white-100 bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-blue-2 hover:text-white-200'>ذخیره تنظیمات امنیتی</button>
            </div>
          </Form>
        </Formik> */}
      </div>
    </>
  )
}

export default SecuritySettingsTab;