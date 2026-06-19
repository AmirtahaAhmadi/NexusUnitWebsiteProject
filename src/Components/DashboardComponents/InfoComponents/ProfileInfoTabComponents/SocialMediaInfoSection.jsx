import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { putUpdateUserProfileInfo } from '../../../../core/Interceptor/Services/DashboardServices/put';

const SocialMediaInfoSection = ({ userInfo, setProfileInfoRender }) => {
  return (
    <>
      <div className='w-full flex flex-col items-center gap-7'>
        <Formik
          initialValues={{
            linkdinProfile: userInfo.linkdinProfile === 'null' || userInfo.linkdinProfile === 'undefined' ? '' : userInfo.linkdinProfile,
            telegramLink: userInfo.telegramLink === 'null' || userInfo.telegramLink === 'undefined' ? '' : userInfo.telegramLink,
          }}
          onSubmit={async (values) => {
            try {
              const response = await putUpdateUserProfileInfo(
                userInfo.lName,
                userInfo.fName,
                userInfo.userAbout,
                values.linkdinProfile,
                values.telegramLink,
                userInfo.homeAddress,
                userInfo.nationalCode,
                userInfo.gender,
                userInfo.birthDay,
                userInfo.latitude,
                userInfo.longitude,
              );
              console.log(response)
              if (response.data.success === true) {
                // alert(response.data.message)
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
              setProfileInfoRender(prev => prev + 1)
              // console.log('');
            }
          }}
        >
          <Form className='w-full flex flex-col items-center gap-7'>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col justify-between items-center'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="linkdinProfile" className='text-[14px] text-custom-gray-1'>لینکدین</label>
                <Field type="text" name="linkdinProfile" id="linkdinProfile" placeholder="linkedin" className='w-full h-11 px-2 text-[14px] text-custom-gray-1 border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <ErrorMessage name="linkdinProfile" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 text-[11px]' />
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="telegramLink" className='text-[14px] text-custom-gray-1'>تلگرام</label>
                <Field type="text" name="telegramLink" id="telegramLink" placeholder="t.me/example" className='w-full h-11 px-2 text-[14px] text-custom-gray-1 border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                <ErrorMessage name="telegramLink" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 text-[11px]' />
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

export default SocialMediaInfoSection;