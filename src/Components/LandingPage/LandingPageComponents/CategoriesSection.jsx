import React, { useEffect, useState } from 'react';
import { getAllTechs } from '../../../core/Interceptor/Services/LandingPageServices/get';
import categoryImg from '/Images/CategoryImg.png';
import dotsImg from '/Images/Group 70.png';
import { ClipLoader } from 'react-spinners';

const CategoriesSection = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [techs1, setTechs1] = useState([]);
  const [techs2, setTechs2] = useState([]);
  const fetchTechs = async () => {
    setIsLoading(true);
    try {
      const response = await getAllTechs();
      setTechs1(response.data.slice(0, 2))
      setTechs2(response.data.slice(2, 4))
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  useEffect(() => {
    fetchTechs()
  }, [])
  return (
    <>
      <div className='w-360 max-w-400 max-[1440px]:w-7xl max-xl:w-full xl:h-188 relative px-20 max-sm:px-5 flex max-xl:flex-col justify-between items-center max-2xl:gap-5 max-xl:gap-10 m-auto mt-15'>
        <div className='w-115 max-sm:w-full lg:h-42.25 flex flex-col justify-between max-lg:gap-3'>
          <p className='text-custom-gray-1 dark:text-white-400 text-[40px] max-lg:text-[37px] max-md:text-[35px] max-sm:text-[31px] font-bold'>دسته بندی‌ دوره‌ها</p>
          <p className='w-full text-custom-gray-4 dark:text-white-300 text-[14px] max-lg:text-[13px] max-md:text-[12px] max-sm:text-[10px] leading-7'>
            لورم  ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ  و با استفاده از  طراحان گرافیک است   چاپگرها و متون بلکه روزنامه و مجله در ستون و  سطر آنچنان که لازم است   و برای شرایط فعلی تکنولوژی مورد نیاز
          </p>
        </div>
        <div className='w-172 max-lg:w-150 max-md:w-[98%] xl:h-full max-xl:h-160 max-md:h-300 flex max-md:flex-col justify-between max-md:gap-5 z-100'>
          {isLoading ? (
            <div className='w-full flex justify-center items-center'>
              <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
            </div>
          ) : (
            <>
              <div className='w-82 max-[1440px]:w-78 max-lg:w-70 max-md:w-full md:h-full pb-15 max-md:pb-0 flex flex-col justify-between items-center max-xl:gap-5'>
                {techs1.map((tech1) => (
                  <div key={tech1.id} className='w-full h-82 max-xl:h-78 max-lg:h-70 px-5 flex flex-col justify-around items-center bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] rounded-4xl z-50'>
                    <div className='w-26 max-lg:w-20 h-26 max-lg:h-20 rounded-3xl'><img src={categoryImg} alt="categoryImg" className='w-full h-full rounded-3xl' /></div>
                    <div className='flex flex-col items-center gap-3'>
                      <p className='text-custom-gray-1 dark:text-white-400 text-[27px] max-lg:text-[24px] font-bold'>{tech1.techName}</p>
                      <p className='text-custom-gray-4 dark:text-white-300 text-[16px] max-lg:text-[13px] max-sm:text-[12px] text-center leading-7'>
                        {tech1.describe}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className='w-82 max-[1440px]:w-78 max-lg:w-70 max-md:w-full md:h-full pt-15 max-md:pt-0 flex flex-col justify-between items-center max-xl:gap-5'>
                {techs2.map((tech2) => (
                  <div key={tech2.id} className='w-full h-82 max-2xl:h-78 max-lg:h-70 px-5 flex flex-col justify-around items-center bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] rounded-4xl z-50'>
                    <div className='w-26 max-lg:w-20 h-26 max-lg:h-20 rounded-3xl'><img src={categoryImg} alt="categoryImg" className='w-full h-full rounded-3xl' /></div>
                    <div className='flex flex-col items-center gap-3'>
                      <p className='text-custom-gray-1 dark:text-white-400 text-[27px] max-lg:text-[24px] font-bold'>{tech2.techName}</p>
                      <p className='text-custom-gray-4 dark:text-white-300 text-[16px] max-lg:text-[13px] max-sm:text-[12px] text-center leading-7'>
                        {tech2.describe}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div className='w-40 h-40 max-lg:hidden absolute top-60 max-xl:-top-8 right-10 max-xl:right-60 bg-custom-yellow-1 dark:bg-custom-yellow-1-dark rounded-tr-[100px] -z-10'></div>
        <div className='w-101.25 h-38.5 max-xl:hidden absolute bottom-14 right-25.25 max-2xl:right-0 max-xl:right-15 -z-50'><img src={dotsImg} alt="dotsImg" className='w-full h-full' /></div>
        <div className='w-251 max-xl:w-[86%] max-lg:w-[92%] h-120 max-md:hidden absolute top-40 max-xl:top-80 left-0 bg-custom-green-1 dark:bg-custom-green-1-dark rounded-tr-[150px] -z-40'></div>
        <div className='w-30 h-30 max-xl:hidden absolute bottom-10 left-180 border-8 border-custom-pink-1 rounded-[100%] -z-50'></div>
      </div>
    </>
  )
}

export default CategoriesSection;