import React, { useEffect, useRef, useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
// import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { putUpdateUserProfileInfo } from '../../../../core/Interceptor/Services/DashboardServices/put';
// import mapImg from '/Images/MapImg.png';
import useDarkMode from '../../../../Hooks/useDarkMode';

const LocationInfoSection = ({ userInfo, setProfileInfoRender }) => {
  const { isDarkOn } = useDarkMode();
  // const [location, setLocation] = useState({
  //   lat: userInfo.latitude,
  //   long: userInfo.longitude,
  //   fullAddress: '',
  // });
  const [lat, setLat] = useState(userInfo.latitude);
  const [long, setLong] = useState(userInfo.longitude);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  // const handleLocationChange = (a, b) => {
  //   setLocation({ ...location, a: b });
  // };
  useEffect(() => {
    const map = L.map(mapRef.current).setView([35.6892, 51.389], 12);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(map);
    markerRef.current = L.marker([35.6892, 51.389]).addTo(map);
    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      // const addressRes = await axios.get('https://nominatim.openstreetmap.org/reverse', {
      //   params: {
      //     lat: lat,
      //     lon: lng,
      //     format: 'json',
      //   },
      //   headers: {
      //     'Accept-Language': 'fa',
      //   }
      // })
      markerRef.current.setLatLng(e.latlng);
      // setLocation({
      //   lat: lat,
      //   long: lng,
      // fullAddress: addressRes.data.display_name,
      // });
      setLat(lat)
      setLong(lng)
      // console.log(lat, lng);
      // console.log(addressRes.data.display_name);
      // addressRes.data.display_name.replace(/\d{5}-\d{5},?\s*/g, ''); baraye hazf code posti agar niaz bood
    })
    return () => map.remove();
  }, [])
  const validationSchema2 = Yup.object({
    homeAdderess: Yup.string().required("اینپوت آدرس نمی تواند خالی باشد"),
  });
  return (
    <>
      <div className='w-full flex flex-col items-center gap-7'>
        <ToastContainer position='top-right' rtl={true} theme={isDarkOn ? 'dark' : 'light'} />
        <Formik
          initialValues={{
            homeAdderess: userInfo.homeAdderess === 'null' || userInfo.homeAdderess === 'undefined' ? '' : userInfo.homeAdderess,
            longitude: userInfo.longitude === 'null' || userInfo.longitude === 'undefined' ? '' : userInfo.longitude,
            latitude: userInfo.latitude === 'null' || userInfo.latitude === 'undefined' ? '' : userInfo.latitude,
          }}
          onSubmit={async (values) => {
            try {
              const response = await putUpdateUserProfileInfo(
                userInfo.lName,
                userInfo.fName,
                userInfo.userAbout,
                userInfo.linkdinProfile,
                userInfo.telegramLink,
                values.homeAdderess,
                userInfo.nationalCode,
                userInfo.gender,
                userInfo.birthDay,
                lat,
                long,
              );
              // console.log(response)
              if (response.data.success === true) {
                toast.success('پروفایل شما با موفقیت بروز شد')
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
              setProfileInfoRender(prev => prev + 1)
              // console.log('');
            }
          }}
          validationSchema={validationSchema2}
        >
          <Form className='w-full flex flex-col items-center gap-7'>
            <div className='w-full h-22 relative flex flex-col gap-1'>
              <label htmlFor="homeAdderess" className='text-[14px] text-custom-gray-1'>آدرس کامل</label>
              <Field type="text" name="homeAdderess" id="homeAdderess" placeholder="آدرس محل سکونت خود را وارد کنید" className='w-full h-11 px-2 text-[14px] text-custom-gray-1 border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
              <ErrorMessage name="homeAdderess" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 text-[11px]' />
            </div>
            <div className='w-full h-22 max-sm:h-44 flex max-sm:flex-col justify-between items-center'>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="longitude" className='text-[14px] text-custom-gray-1'>طول جغرافیایی</label>
                <Field type="text" name="longitude" id="longitude" value={long} placeholder="طول جغرافیایی را وارد کنید" className='w-full h-11 px-2 text-[14px] text-custom-gray-1 border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                {/* <ErrorMessage name="longitude" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 text-[11px]' /> */}
              </div>
              <div className='w-[48%] max-sm:w-full h-22 relative flex flex-col gap-1'>
                <label htmlFor="latitude" className='text-[14px] text-custom-gray-1'>عرض جغرافیایی</label>
                <Field type="text" name="latitude" id="latitude" value={lat} placeholder="عرض جغرافیایی خود را وارد کنید" className='w-full h-11 px-2 text-[14px] text-custom-gray-1 border border-custom-gray-5 rounded-xl focus:outline-1 focus:outline-custom-blue-2' />
                {/* <ErrorMessage name="latitude" component={'span'} className='absolute bottom-0 right-0 text-custom-red-5 text-[11px]' /> */}
              </div>
            </div>
            <div ref={mapRef} className='w-full h-67.5 max-[1000px]:h-55 max-[860px]:h-45 max-[550px]:h-35 max-[450px]:h-30 max-[380px]:h-25 border border-white-200 rounded-2xl'>
              {/* <img src={mapImg} alt="mapImg" className='w-full h-full rounded-2xl' /> */}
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

export default LocationInfoSection;