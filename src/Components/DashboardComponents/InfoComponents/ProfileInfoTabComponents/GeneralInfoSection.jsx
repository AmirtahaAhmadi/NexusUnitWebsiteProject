import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { toast, ToastContainer } from 'react-toastify';
import { putUpdateUserProfileInfo } from '../../../../core/Interceptor/Services/DashboardServices/put';
import userImg from '/Images/UserImg.png';
import cameraIcon from '../../../../core/Icons/CameraIcon.svg';
import ProfileImageOption from './ProfileImageOption';
import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';

const GeneralInfoSection = ({ userInfo, setProfileInfoRender }) => {
  const [profileImageOptOpenStatus, setProfileImageOptOpenStatus] = useState(false);
  const validationSchema1 = Yup.object({
    fName: Yup.string().required("اینپوت نام نمی تواند خالی باشد"),
    lName: Yup.string().required("اینپوت نام خانوادگی نمی تواند خالی باشد"),
    nationalCode: Yup.string().required("اینپوت کد ملی نمی تواند خالی باشد").matches(/^\d{10}$/, 'کد ملی باید یک عدد 10 رقمی باشد'),
  });
  const [genderInpValue, setGenderInpValue] = useState(true);
  return (
    <>
      <div className='w-full flex flex-col items-center gap-7'>
        <div className='w-45 max-[500px]:w-35 h-45 max-[500px]:h-35 relative flex justify-center items-center overflow-hidden rounded-full'>
          <img src={userInfo.currentPictureAddress || userImg} alt="userImg" className='w-full h-full shadow-[-2px_2px_8px_0px_#848484] rounded-full' />
          <button type="button" onClick={() => { setProfileImageOptOpenStatus(true) }} className='w-full h-12 absolute bottom-0 flex justify-center items-center bg-custom-black-2 cursor-pointer'><img src={cameraIcon} alt="cameraIcon" className='w-8 max-[500px]:w-7 h-8 max-[500px]:h-7' /></button>
        </div>
        {profileImageOptOpenStatus ? (
          <ProfileImageOption userInfo={userInfo} setProfileImageOptOpenStatus={setProfileImageOptOpenStatus} setProfileInfoRender={setProfileInfoRender} />
        ) : (<></>)}
        <Formik
          initialValues={{
            fName: userInfo.fName === 'null' || userInfo.fName === 'undefined' ? '' : userInfo.fName,
            lName: userInfo.lName === 'null' || userInfo.lName === 'undefined' ? '' : userInfo.lName,
            nationalCode: userInfo.nationalCode === 'null' || userInfo.nationalCode === 'undefined' ? '' : userInfo.nationalCode,
            birthDay: userInfo.birthDay === 'null' || userInfo.birthDay === 'undefined' ? '' : userInfo.birthDay,
            userAbout: userInfo.userAbout === 'null' || userInfo.userAbout === 'undefined' ? '' : userInfo.userAbout,
          }}
          onSubmit={async (values, { resetForm }) => {
            try {
              const response = await putUpdateUserProfileInfo(
                values.lName,
                values.fName,
                values.userAbout,
                userInfo.linkdinProfile,
                userInfo.telegramLink,
                userInfo.homeAddress,
                values.nationalCode,
                genderInpValue,
                values.birthDay, //
                userInfo.latitude,
                userInfo.longitude,
              );
              console.log(response)
              if (response.data.success === true) {
                toast.success('پروفایل شما با موفقیت بروز شد')
                resetForm();
              }
            } catch (error) {
              const message = error.response.data.message ?? 'متاسفانه مشکلی پیش آمده';
              toast.error(message)
              // if (error.response) {
              //   console.log('Error Data: ', error.response.data)
              //   if (error.response.data.success === false) {
              //     console.log(error.response.data.message)
              //   } else {
              //     console.log('خطایی رخ داده است')
              //   }
              // } else if (error.request) {
              //   console.log('خطا در ارتباط با سرور لطفا اینترنت خود را بررسی کنید')
              // } else {
              //   console.error(error)
              // }
            }
            finally {
              setProfileInfoRender(prev => prev + 1)
            }
          }}
          validationSchema={validationSchema1}
        >
          <Form className='w-full flex flex-col items-center gap-4 text-custom-gray-1 dark:text-white-400'>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col justify-between items-center'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="fName" className='text-[14px]'>نام</label>
                <Field type="text" name="fName" id="fName" placeholder="نام خود را وارد کنید" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <ErrorMessage name="fName" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 dark:text-custom-red-1 text-[11px]' />
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="lName" className='text-[14px]'>نام خانوادگی</label>
                <Field type="text" name="lName" id="lName" placeholder="نام خانوادگی خود را وارد کنید" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <ErrorMessage name="lName" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 dark:text-custom-red-1 text-[11px]' />
              </div>
            </div>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col justify-between items-center'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="nationalCode" className='text-[14px]'>کد ملی</label>
                <Field type="text" name="nationalCode" id="nationalCode" placeholder="کد ملی 10 رقمی خود را وارد کنید" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <ErrorMessage name="nationalCode" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 dark:text-custom-red-1 text-[11px]' />
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="gender" value={genderInpValue} onChange={(e) => { setGenderInpValue(e.target.value) }} className='text-[14px]'>جنسیت</label>
                <select name="gender" id="gender" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 cursor-pointer rounded-xl focus:outline-1 focus:outline-custom-blue-2'>
                  <option value={true}>مرد</option>
                  <option value={false}>زن</option>
                </select>
              </div>
            </div>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col justify-between items-center'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="birthDay" className='text-[14px]'>تاریخ تولد</label>
                {/* <Field type="date" name="birthDay" id="birthDay" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' /> */}
                <Field name="birthDay">
                  {({ field, form }) => (
                    <DatePicker calendar={persian} locale={persian_fa} name="birthDay" id="birthDay" value={field.value || null} onChange={(e) => {
                      form.setFieldValue('birthDay', e ? e.toDate().toISOString() : '')
                    }} inputClass='w-full h-11 px-2 text-[14px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                  )}
                </Field>
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="userAbout" className='text-[14px]'>درباره من</label>
                <Field type="text" name="userAbout" id="userAbout" placeholder="توضیحات بیشتر راجب خود را وارد کنید" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
              </div>
            </div>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col items-center'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="phoneNumber" className='text-[14px]'>شماره تماس</label>
                <Field type="text" name="phoneNumber" id="phoneNumber" value={userInfo.phoneNumber} disabled placeholder="شماره تماس خود را وارد کنید" className='w-full h-11 px-2 text-[14px] border border-custom-gray-5 opacity-40 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
              </div>
            </div>
            <div className='w-full flex items-center'>
              <button type="submit" className='w-40 max-[1000px]:w-35 max-[420px]:w-30 h-11 text-[17px] max-[1000px]:text-[16px] max-[420px]:text-[15px] text-white-100 bg-custom-blue-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-blue-2 hover:text-white-200'>ویرایش اطلاعات</button>
            </div>
          </Form>
        </Formik>
      </div>
    </>
  )
}

export default GeneralInfoSection;