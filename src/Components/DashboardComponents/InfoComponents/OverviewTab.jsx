import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getMyCourses,
  getMyCoursesReserve,
  getNews,
} from "../../../core/Interceptor/Services/DashboardPageServies/get";
import coursePlaceImg from '/Images/CourseImg2.png';
import newsPlaceImg from '/Images/CourseImg.png';

const formatDate = (dateString) => {
  if (!dateString) return "";
  try {
    return new Date(dateString).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  } catch {
    return "";
  }
};

const formatCost = (cost) => {
  if (cost === null || cost === undefined || cost === "") return "";
  const num = Number(cost);
  if (Number.isNaN(num)) return "";
  return `${num.toLocaleString("fa-IR")} تومان`;
};

const OverviewTab = ({ userInfo, setProfileInfoRender }) => {
  const [myCourses, setMyCourses] = useState([]);
  const [myReserve, setMyReserve] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchMyCourses = async () => {
      try {
        const fetchMyCoursesResponse = await getMyCourses();
        setMyCourses(fetchMyCoursesResponse.data.listOfMyCourses);
      } catch (fetchMyCoursesError) {
        console.error("fetchMyCourses error:", fetchMyCoursesError);
      }
    };
    fetchMyCourses();
  }, []);
  useEffect(() => {
    const fetchMyReserve = async () => {
      try {
        const fetchMyReserveResponse = await getMyCoursesReserve();
        setMyReserve(fetchMyReserveResponse.data);
      } catch (fetchMyReserveError) {
        console.error("fetchMyReserve error:", fetchMyReserveError);
      }
    };
    fetchMyReserve();
  }, []);
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const fetchNewsResponse = await getNews();
        setNews(fetchNewsResponse.data.news);
      } catch (fetchNewsError) {
        console.error("fetchNews error:", fetchNewsError);
      }
    };
    fetchNews();
  }, []);
  const profilePercentage = userInfo?.profileCompletionPercentage ?? 0;
  const radius = 33;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (profilePercentage / 100) * circumference;

  return (
    <div className="flex flex-col gap-4 p-3 sm:p-6" dir="rtl">
      <div className="flex gap-2 sm:gap-4 h-fit">
        <div className="flex flex-1 flex-col items-center justify-center gap-1 bg-white dark:bg-gray-800 rounded-2xl py-4 px-2 shadow-sm border border-gray-100 dark:border-gray-700">
          <span className="text-[11px] sm:text-sm text-gray-500 dark:text-gray-400 text-center">
            دوره‌های من
          </span>
          <span className="text-2xl sm:text-4xl font-bold text-blue-500">
            {myCourses.length}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-1 bg-white dark:bg-gray-800 rounded-2xl py-4 px-2 shadow-sm border border-gray-100 dark:border-gray-700">
          <span className="text-[11px] sm:text-sm text-gray-500 dark:text-gray-400 text-center">
            پرداخت نشده
          </span>
          <span className="text-2xl sm:text-4xl font-bold text-amber-500">
            {myReserve.length}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-1 bg-white dark:bg-gray-800 rounded-2xl py-4 px-2 shadow-sm border border-gray-100 dark:border-gray-700">
          <span className="text-[11px] sm:text-sm text-gray-500 dark:text-gray-400 text-center">
            تکمیل پروفایل
          </span>
          <div className="relative w-14 h-14 sm:w-20 sm:h-20">
            <svg
              className="-rotate-90"
              width="100%"
              height="100%"
              viewBox="0 0 80 80"
            >
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                className="stroke-gray-100 dark:stroke-gray-700"
                strokeWidth="7"
              />
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#2196F3"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[11px] sm:text-sm font-bold text-gray-800 dark:text-white">
                {profilePercentage}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex flex-col gap-1 px-3 py-2.5 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-[12px] sm:text-sm font-bold text-gray-700 dark:text-white">
                دوره‌های من
              </span>
              <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 whitespace-nowrap">
                {Math.min(myCourses.length, 5)} دوره
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
              آخرین دوره‌های ثبت‌نام‌شده شما به همراه عنوان دوره، مدرس، وضعیت
              پرداخت و آخرین بروزرسانی نمایش داده می‌شود. برای مشاهده جزئیات
              و ادامه یادگیری روی هر دوره کلیک کنید.
            </p>
          </div>
          <div className="flex flex-col">
            {myCourses.slice(0, 5).map((item) => (
              <Link
                to={`/courseDetails/${item.courseId}`}
                key={item.id}
                className="flex items-start gap-2.5 px-3 py-2.5 border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <img
                  src={item.tumbImageAddress || coursePlaceImg}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/64x64/e5e7eb/9ca3af?text=%20";
                  }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover flex-shrink-0 bg-gray-100 dark:bg-gray-700"
                />
                <div className="flex flex-col min-w-0 flex-1 gap-1">
                  <span className="text-[11px] sm:text-xs font-medium text-gray-800 dark:text-white line-clamp-1">
                    {item.courseTitle ?? item.courseId}
                  </span>
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                    {item.paymentStatus && (
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full ${item.paymentStatus === "پرداخت نشده"
                          ? "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                          : "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                          }`}
                      >
                        {item.paymentStatus}
                      </span>
                    )}
                    {item.fullName && (
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">
                        👨‍🏫 {item.fullName}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[10px] text-gray-400 dark:text-gray-500">
                    {item.cost !== undefined && item.cost !== null && (
                      <span>💰 {formatCost(item.cost)}</span>
                    )}
                    {item.lastUpdate && (
                      <span>📅 {formatDate(item.lastUpdate)}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="flex flex-col gap-1 px-3 py-2.5 border-b border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-[12px] sm:text-sm font-bold text-gray-700 dark:text-white">
                جدیدترین اخبار
              </span>
              <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300 whitespace-nowrap">
                {Math.min(news.length, 5)} خبر
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-gray-400 dark:text-gray-500 leading-relaxed">
              جدیدترین اخبار و مقالات آموزشی به همراه دسته‌بندی، میزان
              محبوبیت و تعداد بازدید. برای مطالعه کامل روی هر خبر کلیک کنید.
            </p>
          </div>
          <div className="flex flex-col">
            {news.slice(0, 5).map((item) => (
              <Link
                to={`/blogDetail/${item.id}`}
                key={item.id}
                className="flex items-start gap-2.5 px-3 py-2.5 border-b border-gray-100 dark:border-gray-700 last:border-b-0 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <img
                  src={item.currentImageAddressTumb || item.currentImageAddress || newsPlaceImg}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/64x64/e5e7eb/9ca3af?text=%20";
                  }}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover flex-shrink-0 bg-gray-100 dark:bg-gray-700"
                />
                <div className="flex flex-col min-w-0 flex-1 gap-1">
                  <span className="text-[11px] sm:text-xs font-medium text-gray-800 dark:text-white line-clamp-1">
                    {item.title}
                  </span>
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
                    {item.newsCatregoryName && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                        🏷 {item.newsCatregoryName}
                      </span>
                    )}
                    {item.newsRate?.count > 0 && (
                      <span className="text-[10px] text-gray-500 dark:text-gray-400">
                        ⭐ {item.newsRate.avg?.toFixed(1)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-[10px] text-gray-400 dark:text-gray-500">
                    <span>❤️ {item.currentLikeCount ?? 0}</span>
                    <span>👁 {item.currentView ?? 0}</span>
                    {item.insertDate && (
                      <span>📅 {formatDate(item.insertDate)}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;