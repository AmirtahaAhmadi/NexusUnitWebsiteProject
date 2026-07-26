import React, { useEffect, useState } from 'react';
import { Range, getTrackBackground } from 'react-range';
import { getAllCourseLevels, getAllTeachers } from '../../core/Interceptor/Services/CoursesPageServices/get';
import { getAllTechs } from '../../core/Interceptor/Services/LandingPageServices/get';
import { ChevronUp, ChevronDown, Filter, ThumbsDown } from 'lucide-react';
import FilteredCoursesSection from './FilteredCoursesSection';
import trashIcon from '../../core/Icons/trash.svg';
import searchIcon from '../../core/Icons/search-normal.svg';
// import arrowDownIcon from '../../core/Icons/arrow-down.svg';
// import arrowUpIcon from '../../core/Icons/arrow-up.svg';
import { ClipLoader } from 'react-spinners';
import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';


let fCategories = [];
let fCourseTeachers = [];

const FiltersSection = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [cLevels, setCLevels] = useState([]);
  const [priceValues, setPriceValues] = useState([0, 10000000]);
  const [teacherSearchQ, setTeacherSearchQ] = useState('');
  const [resetFiltersStatus, setResetFiltersStatus] = useState(false);
  const [fSorting, setFSorting] = useState({
    sortingCostStatus: '',
    sortingTimeSpan: '',
  });
  const [FiltersForShow, setFiltersForShow] = useState({
    filteredCategories: '',
    filteredCourseTeachersIds: '',
    filteredCourseCostDown: '',
    filteredCourseCostUp: '',
    filteredSortingCol: '',
    filteredCourseLevelId: null,
    filteredStartDate: null,
    filteredEndDate: null,
  });
  const [categoriesOpenStatus, setCategoriesOpenStatus] = useState(true);
  const [priceOpenStatus, setPriceOpenStatus] = useState(true);
  const [timeOpenStatus, setTimeOpenStatus] = useState(true);
  const [teachersOpenStatus, setTeachersOpenStatus] = useState(true);
  const [levelsOpenStatus, setLevelsOpenStatus] = useState(true);

  const [filtersBarOpen, setFiltersBarOpen] = useState(true);
  const [filtersBarOpenAbsolute, setFiltersBarOpenAbsolute] = useState(false);

  const [showAllTechs, setShowAllTechs] = useState(false);
  const [showAllTeachers, setShowAllTeachers] = useState(false);
  const [showAllCourseLvls, setShowAllCourseLvls] = useState(false);

  const [startDateV, setStartDateV] = useState(null);
  const [endDateV, setEndDateV] = useState(null);

  // const costStatus = [
  //   { id: 1, status: 'free', statusText: 'فقط رایگان' },
  //   { id: 2, status: 'cost', statusText: 'فقط پولی' },
  //   { id: 3, status: 'all', statusText: 'همه' },
  // ];
  // const timeSpans = [
  //   { id: 1, timeSpan: 15, },
  //   { id: 2, timeSpan: 30, },
  //   { id: 3, timeSpan: 45, },
  //   { id: 4, timeSpan: 60, },
  //   { id: 5, timeSpan: 90, },
  // ];
  const mediaQuery = window.matchMedia('(not (min-width: 1000px))');
  const handleScreenChange = (e) => {
    if (e.matches) {
      setFiltersBarOpen(false)
      setFiltersBarOpenAbsolute(true)
    } else {
      setFiltersBarOpen(true)
      setFiltersBarOpenAbsolute(false)
    }
  }
  const handleResetFilters = () => {
    const timeoutForRFilters = setTimeout(() => {
      setResetFiltersStatus(true)
      setFiltersForShow(() => ({
        filteredCategories: '',
        filteredCourseTeachersIds: '',
        filteredSortingCol: '',
        filteredCourseLevelId: null,
        filteredStartDate: null,
        filteredEndDate: null,
      }))
      setPriceValues([0, 10000000])
      setStartDateV(null)
      setEndDateV(null)
      setTeacherSearchQ('')
      setFSorting(() => ({
        sortingCostStatus: '',
        sortingTimeSpan: '',
      }))
      document.querySelectorAll('input[type="checkbox"], input[type="radio"]')
        .forEach(input => input.checked = false);
    }, 100)
    return () => clearTimeout(timeoutForRFilters)
  }
  const fetchFilters = async () => {
    setIsLoading(true);
    try {
      const response = await getAllTechs();
      setFilters(response.data)
      // console.log('دیتای دریافتی از سرور: ', response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  const fetchTeachers = async () => {
    setIsLoading(true);
    try {
      const response = await getAllTeachers();
      setTeachers(response.data)
      // console.log('دیتای دریافتی از سرور: ', response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  const fetchCourseLvls = async () => {
    setIsLoading(true);
    try {
      const response = await getAllCourseLevels();
      setCLevels(response.data)
      console.log('دیتای دریافتی از سرور: ', response.data)
    } catch (error) {
      console.error(error)
    }
    finally {
      setIsLoading(false)
    }
  }
  const techsToShow = showAllTechs ? filters : filters.slice(0, 6);
  const teachersToShow = showAllTeachers ? teachers : teachers.slice(0, 3);
  const cLevelsToShow = showAllCourseLvls ? cLevels : cLevels.slice(0, 6);
  const MIN = 0;
  const MAX = 10000000;
  useEffect(() => {
    setFiltersForShow(() => ({
      filteredSortingCol: [fSorting.sortingCostStatus, fSorting.sortingTimeSpan].join(','),
    }))
  }, [fSorting])
  useEffect(() => {
    fetchFilters();
    fetchTeachers();
    fetchCourseLvls();
    handleScreenChange(mediaQuery)
    mediaQuery.addListener(handleScreenChange)
  }, [])
  return (
    <>
      <div className='w-[90%] max-[720px]:w-[97%] max-w-360 relative flex max-[1000px]:flex-col justify-between max-[1000px]:items-center text-custom-gray-1 dark:text-white-400 m-auto mt-20'>
        {isLoading ? (
          <div className='w-full flex justify-center items-center'>
            <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
          </div>
        ) : (
          <>
            <div onClick={() => {
              if (!filtersBarOpen) {
                setFiltersBarOpenAbsolute(true)
              } else {
                setFiltersBarOpenAbsolute(false)
              }
              setFiltersBarOpen(prev => !prev)
            }} className={`w-10 h-10 absolute top-1 max-[640px]:top-0.5 right-0 pt-0.5 hidden max-[1000px]:flex justify-center items-center ${!filtersBarOpen ? 'bg-white-100 dark:bg-custom-gray-6 hover:bg-white-500 dark:hover:bg-custom-gray-4' : 'bg-white-700 dark:bg-custom-gray-1 hover:bg-white-800 dark:hover:bg-custom-gray-6'} transition-all duration-100 cursor-pointer rounded-2xl`}>
              <Filter className='w-5 h-5 text-custom-gray-1 dark:text-white-400' />
            </div>
            <div onClick={() => { setFiltersBarOpen(false) }} className={`w-full h-full fixed top-0 right-0 hidden ${filtersBarOpen ? 'max-[1000px]:flex' : 'hidden'} bg-custom-black-1 z-10`}></div>
            <div className={`w-74 max-[1440px]:w-63 max-[1360px]:w-74 max-[1270px]:w-63 max-[1000px]:w-74 h-fit pt-3 ${filtersBarOpen && !filtersBarOpenAbsolute ? 'flex' : filtersBarOpen && filtersBarOpenAbsolute ? 'flex absolute top-15 right-0' : 'hidden'} flex-col items-center gap-5 bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_15px_0px_#e1e1e1] dark:shadow-[0px_0px_15px_0px_#3D3D3D] rounded-3xl z-10`}>
              <div className='w-68 max-[1440px]:w-[95%] h-12 px-2 flex justify-between items-center bg-white-400 dark:bg-custom-gray-1 rounded-2xl'>
                <div className='flex items-center gap-2'>
                  <Filter className='w-5 h-5 text-custom-gray-1 dark:text-white-400 max-[1000px]:hidden' />
                  <p className='text-[16px] font-bold'>فیلتر</p>
                </div>
                <div onClick={() => { handleResetFilters() }} className='w-8 h-8 pr-px flex justify-center items-center bg-custom-red-1 transition-all duration-100 cursor-pointer rounded-xl hover:bg-custom-red-4'><img src={trashIcon} alt="resetFiltersIcon" className='w-5 h-5 cursor-pointer' /></div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400 dark:border-b-custom-gray-2'>
                <div onClick={() => { setCategoriesOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>دسته بندی ها</p>
                  {categoriesOpenStatus ? (
                    <ChevronUp className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  ) : (
                    <ChevronDown className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  )}
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-2 ease-in-out ${categoriesOpenStatus ? `max-h-${filters.length * 10} opacity-100` : 'max-h-0 opacity-0'}`}>
                  {techsToShow.map((tech) => (
                    <div key={tech.id} className='w-full flex items-center gap-2'>
                      <input type="checkbox" name={tech.id} id={tech.id} onChange={(e) => {
                        if (fCategories.includes(e.target.id)) {
                          fCategories = fCategories.filter(item => item !== e.target.id)
                        } else {
                          fCategories.push(e.target.id)
                        }
                        setFiltersForShow(prevState => ({
                          ...prevState,
                          filteredCategories: fCategories.join(','),
                        }))
                      }} className='w-5 h-5 appearance-none border border-white-700 bg-white-400 cursor-pointer rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor={tech.id} className='text-[14px] text-custom-gray-4 dark:text-white-300'>{tech.techName}</label>
                    </div>
                  ))}
                  {filters.length > 5 && (
                    <>
                      {showAllTechs ? (<></>) : (
                        <div onClick={() => { setShowAllTechs(true) }} className='w-full text-custom-blue-1 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-blue-2'>مشاهده بیشتر</div>
                      )}
                    </>
                  )}
                </div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400 dark:border-b-custom-gray-2'>
                <div onClick={() => { setPriceOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>قیمت</p>
                  {priceOpenStatus ? (
                    <ChevronUp className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  ) : (
                    <ChevronDown className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  )}
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-5 ease-in-out ${priceOpenStatus ? `max-h-60 opacity-100` : 'max-h-0 opacity-0'} mb-1`}>
                  <div className='w-full flex flex-col items-center gap-2'>
                    <div className='w-full flex justify-between items-center'>
                      <p className='text-[12px] text-custom-gray-3 dark:text-white-200'>از {priceValues[0].toLocaleString('fa-IR')} تومان</p>
                      <p className='text-[12px] text-custom-gray-3 dark:text-white-200'>تا {priceValues[1].toLocaleString('fa-IR')} تومان</p>
                    </div>
                    <Range
                      min={MIN}
                      max={MAX}
                      step={100000}
                      values={priceValues}
                      onChange={(v) => {
                        setPriceValues(v)
                        setFiltersForShow(prevState => ({
                          ...prevState,
                          filteredCourseCostDown: priceValues[0],
                          filteredCourseCostUp: priceValues[1],
                        }))
                      }}
                      rtl={true}
                      renderTrack={({ props, children }) => (
                        <div {...props} className='w-full h-1.5 rounded-full' style={{
                          background: priceValues.length === 2 ? getTrackBackground({
                            values: priceValues,
                            colors: ['#e1e1e1', '#1f8be4', '#e1e1e1'],
                            min: MIN,
                            max: MAX,
                            rtl: true,
                          }) : '#e1e1e1',
                        }}>
                          {children}
                        </div>
                      )}
                      renderThumb={({ props }) => (
                        <div {...props} key={props.key} className='w-4.5 h-4.5 bg-custom-blue-1 border-2 border-white-400 outline-0 rounded-full' />
                      )}
                    />
                  </div>
                  {/* <div className='w-full flex justify-between items-center'>
                    {costStatus.map((status) => (
                      <div key={status.id} className='flex items-center gap-1'>
                        <input type="radio" name="costStatus" id={status.status}
                          onChange={() => {
                            setFSorting(prevState => ({
                              ...prevState,
                              sortingCostStatus: status.status,
                            }))
                          }}
                          className='w-5 h-5 appearance-none border border-white-700 bg-white-400 cursor-pointer rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                        <label htmlFor={status.status} className='text-[14px] max-[1440px]:text-[11px] text-custom-gray-4 dark:text-white-300'>{status.statusText}</label>
                      </div>
                    ))}
                  </div> */}
                </div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400 dark:border-b-custom-gray-2'>
                <div onClick={() => { setTimeOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>مدت زمان</p>
                  {timeOpenStatus ? (
                    <ChevronUp className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  ) : (
                    <ChevronDown className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  )}
                </div>
                <div className={`w-full flex flex-col transition-all duration-200 gap-2 ease-in-out ${timeOpenStatus ? `max-h-50 opacity-100` : 'max-h-0 opacity-0'} mb-1`}>
                  <label htmlFor="startTime" className='text-[14px] text-custom-gray-4 dark:text-white-300'>زمان شروع</label>
                  {/* <input type="date" name="startTime" id="startTime" onChange={(e) => {
                    const formatedStartDate = new Date(e.target.value).toISOString() || null
                    setFiltersForShow(prevState => ({
                      ...prevState,
                      filteredStartDate: formatedStartDate,
                    }))
                  }} className='w-full h-11 px-2 border border-white-700 rounded-lg' /> */}
                  <DatePicker calendar={persian} locale={persian_fa} name="startTime" id="startTime" value={startDateV} onChange={(e) => {
                    setStartDateV(e.toDate().toISOString())
                    const formatedStartDate = e.toDate().toISOString() || null
                    // console.log(formatedStartDate)
                    setFiltersForShow(prevState => ({
                      ...prevState,
                      filteredStartDate: formatedStartDate,
                    }))
                  }} inputClass='w-full h-9 px-2 border border-white-700 rounded-lg' />
                  {/* <input type="date" name="endTime" id="endTime" onChange={(e) => {
                    const formatedEndDate = new Date(e.target.value).toISOString() || null
                    setFiltersForShow(prevState => ({
                      ...prevState,
                      filteredEndDate: formatedEndDate,
                    }))
                  }} className='w-full h-11 px-2 border border-white-700 rounded-lg' /> */}
                  <DatePicker calendar={persian} locale={persian_fa} name="endTime" id="endTime" value={endDateV} onChange={(e) => {
                    setEndDateV(e.toDate().toISOString())
                    const formatedEndDate = e.toDate().toISOString() || null
                    // console.log(formatedEndDate)
                    setFiltersForShow(prevState => ({
                      ...prevState,
                      filteredEndDate: formatedEndDate,
                    }))
                  }} inputClass='w-full h-9 px-2 border border-white-700 rounded-lg' />
                  <label htmlFor="endTime" className='text-[14px] text-custom-gray-4 dark:text-white-300'>زمان پایان</label>
                  {/* {timeSpans.map((timeSpan) => (
                    <div key={timeSpan.id} className='w-full flex items-center gap-2'>
                      <input type="radio" name="timeSpanRadio" id={timeSpan.id}
                        onChange={() => {
                          setFSorting(prevState => ({
                            ...prevState,
                            sortingTimeSpan: timeSpan.timeSpan,
                          }))
                        }}
                        className='w-5 h-5 appearance-none border border-white-700 bg-white-400 cursor-pointer rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor={timeSpan.id} className='text-[14px] text-custom-gray-4 dark:text-white-300'>{timeSpan.timeSpan} روزه</label>
                    </div>
                  ))} */}
                </div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3 border-b border-b-white-400 dark:border-b-custom-gray-2'>
                <div onClick={() => { setLevelsOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>سطح بندی ها</p>
                  {levelsOpenStatus ? (
                    <ChevronUp className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  ) : (
                    <ChevronDown className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  )}
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-2 ease-in-out ${levelsOpenStatus ? `max-h-${cLevels.length * 10} opacity-100` : 'max-h-0 opacity-0'}`}>
                  {cLevelsToShow.map((cLvl) => (
                    <div key={cLvl.id} className='w-full flex items-center gap-2'>
                      <input type="radio" name='courseLevel' id={cLvl.id} onChange={() => {
                        setFiltersForShow(prevState => ({
                          ...prevState,
                          filteredCourseLevelId: cLvl.id,
                        }))
                      }} className='w-5 h-5 appearance-none border border-white-700 bg-white-400 cursor-pointer rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor={cLvl.id} className='text-[14px] text-custom-gray-4 dark:text-white-300'>{cLvl.levelName || '--'}</label>
                    </div>
                  ))}
                  {cLevels.length > 5 && (
                    <>
                      {showAllCourseLvls ? (<></>) : (
                        <div onClick={() => { setShowAllCourseLvls(true) }} className='w-full text-custom-blue-1 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-blue-2'>مشاهده بیشتر</div>
                      )}
                    </>
                  )}
                </div>
              </div>
              <div className='w-full p-2 px-6 flex flex-col gap-3'>
                <div onClick={() => { setTeachersOpenStatus(prev => !prev) }} className='w-full h-6.25 flex justify-between items-center cursor-pointer'>
                  <p className='text-[16px] font-bold'>اساتید</p>
                  {teachersOpenStatus ? (
                    <ChevronUp className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  ) : (
                    <ChevronDown className='w-5 h-5 text-custom-gray-1 dark:text-white-400 cursor-pointer' />
                  )}
                </div>
                <div className={`w-full flex flex-col items-center transition-all duration-200 gap-2 ease-in-out ${teachersOpenStatus ? `max-h-${teachers.length * 10 + 40} opacity-100` : 'max-h-0 opacity-0'}`}>
                  {/* <form className='w-full h-11.5 pt-px flex justify-between items-center bg-white-100 dark:bg-custom-gray-6 shadow-[0px_0px_5px_0px_#e1e1e1] dark:shadow-[0px_0px_5px_0px_#263238] rounded-2xl'>
                    <input type="text" name="teacherSearch" id="teacherSearch" value={teacherSearchQ} onChange={(e) => {
                      setTeacherSearchQ(e.target.value)
                    }} placeholder='جستجوی استاد' className='w-56 max-[1440px]:w-[90%] h-full pb-0.75 pr-3 lg:text-[14px] sm:text-[12px] max-sm:text-[11px] outline-0 rounded-r-2xl' />
                    <label htmlFor="teacherSearch" className='w-11 max-[1440px]:w-[10%] h-full max-[1440px]:pb-0.5 pl-1 max-[1440px]:pl-2 flex justify-center items-center rounded-l-2xl'><img src={searchIcon} alt="searchIcon" className='w-4 h-4' /></label>
                  </form> */}
                  {teachersToShow.map((teacher) => (
                    <div key={teacher.id} className='w-full flex items-center gap-2'>
                      <input type="checkbox" name={teacher.teacherId} id={teacher.teacherId} onChange={(e) => {
                        if (fCourseTeachers.includes(e.target.id)) {
                          fCourseTeachers = fCourseTeachers.filter(item => item !== e.target.id)
                        } else {
                          fCourseTeachers.push(e.target.id)
                        }
                        setFiltersForShow(prevState => ({
                          ...prevState,
                          filteredCourseTeachersIds: fCourseTeachers.join(','),
                        }))
                      }} className='w-5 h-5 appearance-none border border-white-700 bg-white-400 cursor-pointer rounded-lg checked:bg-[url("/Images/checkbox.png")] checked:bg-size-[100%_100%] checked:bg-no-repeat checked:border-0' />
                      <label htmlFor={teacher.teacherId} className='text-[14px] text-custom-gray-4 dark:text-white-300'>{teacher.fullName}</label>
                    </div>
                  ))}
                  {teachers.length > 2 && (
                    <>
                      {showAllTeachers ? (<></>) : (
                        <div onClick={() => { setShowAllTeachers(true) }} className='w-full text-custom-blue-1 text-[14px] transition-all duration-100 cursor-pointer hover:text-custom-blue-2'>مشاهده بیشتر</div>
                      )}
                    </>)}
                </div>
              </div>
            </div>
            <FilteredCoursesSection filters={FiltersForShow} resetFiltersStatus={resetFiltersStatus} setResetFiltersStatus={setResetFiltersStatus} />
          </>
        )}
      </div>
    </>
  )
}

export default FiltersSection;