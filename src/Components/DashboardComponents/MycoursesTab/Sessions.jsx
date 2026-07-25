import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { saveAs } from "file-saver";
import toast from "react-hot-toast";
import { GetMySessionCall } from "../../../core/Interceptor/Services/UserHomeWork/GetMySession";
import { GetSessionHomeWorksCall } from "../../../core/Interceptor/Services/UserHomeWork/GetSessionHomeWorkCall";
import { GetSessionByIDcall } from "../../../core/Interceptor/Services/UserHomeWork/GetSessionByid";
import { AddCourseUserHomeWorkCall } from "../../../core/Interceptor/Services/UserHomeWork/AddHomeWorkStep1";
import Navbar from "../../Navbar";
import { getStudentHomeworkListCall } from "../../../core/Interceptor/Services/UserHomeWork/getStudentHomeworkLis";

const Sessions = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();

  const [sessionIds, setSessionIds] = useState([]);
  const [homeworks, setHomeworks] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDownloadFile = (file) => {
    saveAs(file.fileAddress, file.fileName);
  };

  const handleAddHomework = async (hwid, specificCStudentId) => {
    try {
      setLoading(true);

      const data = {
        hwid: hwid,
        cstudentId: specificCStudentId,
      };

      const response = await AddCourseUserHomeWorkCall(data);
      console.log("data id", response.id);

      toast.success("تکلیف با موفقیت ایجاد شد");

      navigate(`/${response.id}/SendhomeWork`);
    } catch (error) {
      console.error("error homework", error);
      toast.error("خطا در ثبت تکلیف");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadSessions = async () => {
      const result = await GetMySessionCall();
      const allSessions = result || [];

      const filteredSessions = allSessions.filter(
        (session) => session.courseGroupId === groupId
      );

      const ids = filteredSessions.map((session) => session.id);
      setSessionIds(ids);

      if (ids.length === 0) setHomeworks([]);
    };

    if (groupId) loadSessions();
  }, [groupId]);

  useEffect(() => {
    const loadHomeworks = async () => {
      try {
        const studentHomeworkData = await getStudentHomeworkListCall();

        const homeworkResults = await Promise.all(
          sessionIds.map(async (id) => {
            const sessionDetail = await GetSessionByIDcall(id);
            const result = await GetSessionHomeWorksCall(id);
            const rawHomeworks = Array.isArray(result)
              ? result
              : result || [];

            const enrichedHomeworks = rawHomeworks.map((hw) => {
              const match = studentHomeworkData.find(
                (item) => item.homeWorkId === hw.homeWorkId
              );

              return {
                ...hw,
                courseStudentId: match ? match.courseStudentId : null,
              };
            });

            return {
              sessionId: id,
              sessionDetail,
              homework: enrichedHomeworks,
            };
          })
        );

        setHomeworks(homeworkResults);
      } catch (error) {
        console.error("loadHomeworks error", error);
        toast.error("خطا در دریافت تکالیف");
      }
    };

    if (sessionIds.length > 0) {
      loadHomeworks();
    } else if (sessionIds.length === 0) {
      setHomeworks([]);
    }
  }, [sessionIds]);

  return (
    <div className="p-6 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-200">
      <div className="flex justify-center items-center">
        <Navbar />
      </div>

      {homeworks === null && (
        <div className="text-gray-500 dark:text-gray-400 mx-auto p-4 w-fit">
          در حال جست و جو...
        </div>
      )}

      {homeworks && homeworks.length > 0 && (
        homeworks.map((sessionItem) => (
          <div
            key={sessionItem.sessionId}
            className="mb-6 rounded-xl border border-gray-300 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-800"
          >
            <div className="mb-3 flex gap-2 font-semibold text-gray-900 dark:text-gray-100 break-all">
              {sessionItem.sessionDetail?.sessionTitle}
            </div>

            {sessionItem.homework.length > 0 ? (
              sessionItem.homework.map((item) => (
                <div
                  key={item.homeWorkId}
                  className="mb-3 rounded-lg border border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                >
                  <div className="flex flex-wrap items-start gap-1 mb-2">
                    <span className="font-medium shrink-0">عنوان:</span>
                    <span className="break-all">{item.hwTitle}</span>
                  </div>

                  <div className="flex flex-wrap items-start gap-1">
                    <span className="font-medium shrink-0">توضیحات:</span>
                    <span className="break-all">{item.hwDescribe}</span>
                  </div>

                  <button
                    onClick={() =>
                      handleAddHomework(item.homeWorkId, item.courseStudentId)
                    }
                    disabled={loading || !item.courseStudentId}
                    className="mt-4 rounded bg-green-600 dark:bg-green-700 px-4 py-2 text-white hover:bg-green-700 dark:hover:bg-green-600 disabled:bg-gray-400"
                  >
                    {loading ? "در حال ارسال..." : "ارسال تکلیف"}
                  </button>

                  {!item.courseStudentId && (
                    <p className="text-xs text-red-500 mt-1">
                      شناسه دانشجو برای این تکلیف یافت نشد
                    </p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                تکلیفی یافت نشد
              </p>
            )}

            {sessionItem.sessionDetail?.sessionFileDtos?.length > 0 && (
              <div className="mb-4">
                <h3 className="mb-2 font-semibold">فایل‌های جلسه</h3>

                {sessionItem.sessionDetail.sessionFileDtos.map((file) => (
                  <div
                    key={file.id}
                    className="mb-3 rounded-lg border border-gray-200 dark:border-gray-700 p-3 bg-white dark:bg-gray-700"
                  >
                    <div className="flex flex-wrap items-start gap-1">
                      <span className="font-medium shrink-0">نام فایل:</span>
                      <span className="break-all">{file.fileName}</span>
                    </div>

                    <button
                      onClick={() => handleDownloadFile(file)}
                      className="mt-3 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                      دانلود فایل
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Sessions;
