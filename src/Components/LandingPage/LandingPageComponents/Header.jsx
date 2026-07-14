import React, { useEffect, useState } from 'react';
import Navbar from '../../Navbar';
import searchIcon from '../../../core/Icons/search-normal.svg';
import teacherIcon from '../../../core/Icons/teacher.svg';
import clockIcon from '../../../core/Icons/clock.svg';
import peopleIcon from '../../../core/Icons/people.svg';
import sassImg from '/Images/sass-original 1.png';
import nodejsImg from '/Images/nodejs-original-wordmark.png';
import vuejsImg from '/Images/vuejs-original 1.png';
import figmaImg from '/Images/figma-original 1.png';
import reactImg from '/Images/react-original 1.png';
import angularImg from '/Images/angular-original 1.png';
import cssImg from '/Images/css3-original 1.png';
import htmlImg from '/Images/html5-original 1.png';
import { getAllUsers, getCourseWithPagination } from '../../../core/Interceptor/Services/LandingPageServices/get';
import { Card } from '../../Card';
import CountUp from 'react-countup';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedCourses, setSearchedCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [counts, setCounts] = useState([]);

  const fetchCourses = async () => {
    setIsLoading(true);
    try {
      const response = await getCourseWithPagination({
        rowOfPage: 2,
        sortingCol: '',
        sortType: '',
        query: searchQuery,
        costDown: '',
        costUp: 10000000,
        listTech: '',
        // courseLvlId: '',
        courseTypeId: '',
        teacherId: '',
        pageNumber: 1,
      });
      setSearchedCourses(response.data.courseFilterDtos)
      // console.log(response.data.courseFilterDtos)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    const timeoutForCourses = setTimeout(() => {
      fetchCourses();
    }, 200)
    return () => clearTimeout(timeoutForCourses)
  }, [searchQuery])

  const paramValues = [
    {},
    {
      roleId: 2,
    },
    {
      roleId: 3,
    },
  ];
  const fetchGetAllUser = async () => {
    try {
      const requests = paramValues.map((vals) => getAllUsers(vals));
      const responses = await Promise.all(requests);
      setCounts(responses.map((r) => (JSON.stringify(r.data.totalCount))));
      // console.log(response.data.listUser);
    } catch (error) {
      console.error("userList error:", error);
    }
  };
  useEffect(() => {
    const timeoutForUsers = setTimeout(() => {
      fetchGetAllUser();
    }, 100);
    return () => clearTimeout(timeoutForUsers);
  }, []);
  return (
    <>
      <div className='w-full max-w-450 lg:h-225 sm:h-170 max-sm:h-220 relative py-5 pt-8 pb-30 max-sm:pb-10 flex flex-col justify-between items-center bg-custom-green-1 dark:bg-custom-green-1-dark text-custom-gray-1 dark:text-white-400 overflow-hidden rounded-b-[35%] max-lg:rounded-b-[25%] m-auto'>
        <div className='w-full h-full absolute bg-[url("/Images/LandingPageMainImg.png")] bg-size-[100%_160%] bg-no-repeat opacity-40 dark:opacity-20' />
        <Navbar />
        <div className='xl:w-190.25 xl:h-53.5 lg:h-40 md:h-25 sm:h-20 max-sm:h-18 flex flex-col justify-between items-center z-50'>
          <p className='xl:text-[22px] lg:text-[18px] md:text-[14px] sm:text-[12px] max-sm:text-[10px]'>پلتفرم اموزش طراحی وب</p>
          <p className='xl:text-[72px] lg:text-[54px] md:text-[42px] sm:text-[39px] max-sm:text-[28px] font-black'>مرجع اموزش برنامه نویسی</p>
          <p className='xl:text-[20px] lg:text-[16px] md:text-[12px] sm:text-[10px] max-sm:text-[8px]'>مرجع اموزش زنده و تعاملی دسترسی به بیش از هفت هزار ویدیوی اموزشی به زبان فارسی .</p>
        </div>
        <form className='lg:w-181 md:w-160 sm:w-130 max-sm:w-[98%] lg:h-14 md:h-13 sm:h-12 max-sm:h-10 pt-px flex justify-between items-center bg-white-100 dark:bg-custom-gray-6 rounded-2xl z-50'>
          <input type="text" name="mainSearch" id="mainSearch" placeholder='چی می خوای یاد بگیری؟' value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value) }} className='lg:w-170 md:w-149 sm:w-119 max-sm:w-[90%] h-full pb-0.75 pr-3 lg:text-[16px] sm:text-[14px] max-sm:text-[13px] outline-0 rounded-r-2xl' />
          <label htmlFor="mainSearch" className='w-11 max-sm:w-[10%] h-full pl-1 flex justify-center items-center rounded-l-2xl'><img src={searchIcon} alt="searchIcon" className='w-6 max-sm:w-5 h-6 max-sm:h-5' /></label>
        </form>
        {searchQuery != '' ? (
          <>
            <div className='lg:w-181 md:w-160 sm:w-130 max-sm:w-[98%] max-h-100 p-3 pt-8 absolute top-120 max-xl:top-115 max-lg:top-80 max-md:82 max-sm:top-60 flex flex-wrap justify-between max-md:justify-center items-center gap-3 bg-white-100 dark:bg-custom-gray-6 overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none rounded-b-2xl z-49'>
              {isLoading ? (
                <p className='text-sm text-custom-gray-1 dark:text-white-400'>درحال فراخوانی دیتا...</p>
              ) : (
                <>
                  {searchedCourses.map((course) => (
                    <Card course={course} />
                  ))}
                </>
              )}
            </div>
          </>
        ) : (<></>)}
        <div className='w-181 max-lg:w-160 max-md:w-130 max-sm:w-45 h-52.75 max-lg:h-45 max-md:h-37 max-sm:h-140 flex max-sm:flex-col justify-between items-center z-48'>
          <div className='w-55 max-lg:w-48 max-md:w-40 max-sm:w-full h-52.75 max-lg:h-full max-sm:h-42 flex flex-col justify-around items-center bg-custom-green-2 dark:bg-custom-green-2-dark border-3 backdrop-blur-sm border-white-100 dark:border-custom-gray-6 rounded-2xl'>
            <div className='w-16 max-lg:w-12 max-md:w-11 h-16 max-lg:h-12 max-md:h-11 flex justify-center items-center bg-custom-blue-1 rounded-2xl'><img src={clockIcon} alt="clockIcon" className='w-10 max-lg:w-8 max-md:w-7 h-10 max-lg:h-8 max-md:h-7' /></div>
            <div className='h-20.75 max-lg:h-17 flex flex-col justify-between items-center'>
              <p className='text-[36px] max-lg:text-[33px] max-md:text-[29px] text-custom-gray-1 dark:text-white-400 font-bold'>
                <CountUp end={counts[0]} duration={2} />
              </p>
              <p className='text-[20px] max-lg:text-[18px] max-md:text-[16px] text-custom-gray-4 dark:text-white-300'>کل کاربران</p>
            </div>
          </div>
          <div className='w-55 max-lg:w-48 max-md:w-40 max-sm:w-full h-52.75 max-lg:h-full max-sm:h-42 flex flex-col justify-around items-center bg-custom-green-2 dark:bg-custom-green-2-dark border-3 backdrop-blur-sm border-white-100 dark:border-custom-gray-6 rounded-2xl'>
            <div className='w-16 max-lg:w-12 max-md:w-11 h-16 max-lg:h-12 max-md:h-11 flex justify-center items-center bg-custom-blue-1 rounded-2xl'><img src={teacherIcon} alt="teacherIcon" className='w-10 max-lg:w-8 max-md:w-7 h-10 max-lg:h-8 max-md:h-7' /></div>
            <div className='h-20.75 max-lg:h-17 flex flex-col justify-between items-center'>
              <p className='text-[36px] max-lg:text-[33px] max-md:text-[29px] text-custom-gray-1 dark:text-white-400 font-bold'>
                <CountUp end={counts[1]} duration={2} />
              </p>
              <p className='text-[20px] max-lg:text-[18px] max-md:text-[16px] text-custom-gray-4 dark:text-white-300'>مدرس مجرب</p>
            </div>
          </div>
          <div className='w-55 max-lg:w-48 max-md:w-40 max-sm:w-full h-52.75 max-lg:h-full max-sm:h-42 flex flex-col justify-around items-center bg-custom-green-2 dark:bg-custom-green-2-dark border-3 backdrop-blur-sm border-white-100 dark:border-custom-gray-6 rounded-2xl'>
            <div className='w-16 max-lg:w-12 max-md:w-11 h-16 max-lg:h-12 max-md:h-11 flex justify-center items-center bg-custom-blue-1 rounded-2xl'><img src={peopleIcon} alt="peopleIcon" className='w-10 max-lg:w-8 max-md:w-7 h-10 max-lg:h-8 max-md:h-7' /></div>
            <div className='h-20.75 max-lg:h-17 flex flex-col justify-between items-center'>
              <p className='text-[36px] max-lg:text-[33px] max-md:text-[29px] text-custom-gray-1 dark:text-white-400 font-bold'>
                <CountUp end={counts[2]} duration={2} />
              </p>
              <p className='text-[20px] max-lg:text-[18px] max-md:text-[16px] text-custom-gray-4 dark:text-white-300'>نفر دانشجو</p>
            </div>
          </div>
        </div>
        <div className='w-322.25 xl:w-300 lg:w-250 h-112 absolute top-45 flex justify-between max-lg:hidden'>
          <div className='w-38 h-full relative'>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute top-0 right-0'><img src={reactImg} alt="reactImg" className='w-full h-full' /></div>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute top-32 right-17'><img src={angularImg} alt="angularImg" className='w-full h-full' /></div>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute top-64 right-0'><img src={cssImg} alt="cssImg" className='w-full h-full' /></div>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute bottom-0 right-17'><img src={htmlImg} alt="htmlImg" className='w-full h-full' /></div>
          </div>
          <div className='w-38 h-full relative'>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute top-0 left-17'><img src={sassImg} alt="sassImg" className='w-full h-full' /></div>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute top-32 left-0'><img src={nodejsImg} alt="nodejsImg" className='w-full h-full' /></div>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute top-64 left-17'><img src={vuejsImg} alt="vuejsImg" className='w-full h-full' /></div>
            <div className='xl:w-16 lg:w-12 xl:h-16 lg:h-12 absolute bottom-0 left-0'><img src={figmaImg} alt="figmaImg" className='w-full h-full' /></div>
          </div>
        </div>
      </div >
    </>
  )
}

export default Header;