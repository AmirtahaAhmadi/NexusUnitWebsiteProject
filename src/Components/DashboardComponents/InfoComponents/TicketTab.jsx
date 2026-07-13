import React, { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import vidible from "../../../assets/eye.png";
import { dateToLocal } from "../../../assets/TolocalDate/TolocalDate";
import {
  GetMyTickets,
  GetTicketChatDetail,
  GetTicketAutoComplete,
} from "../../../core/Interceptor/Services/AddTicketTab/get";
import {
  AcceptTicket,
  CheckExistTicket,
} from "../../../core/Interceptor/Services/AddTicketTab/patch";
import {
  CreateTicket,
  SendUserMessage,
} from "../../../core/Interceptor/Services/AddTicketTab/post";

const getTicketStatus = (ticket) => {
  if (ticket?.supporterId) {
    return {
      label: "تایید شد",
      color: "green",
    };
  }

  return {
    label: "در انتظار تایید",
    color: "yellow",
  };
};

const statusClasses = {
  yellow:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",

  green: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
};

const AddTicketModal = ({ open, onClose, onCreated }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debounceRef = useRef(null);

  const validationSchema = Yup.object({
    title: Yup.string().required("عنوان الزامی است"),
    describe: Yup.string().required("توضیحات الزامی است"),
  });

  const handleTitleChange = (e, setFieldValue) => {
    const value = e.target.value;
    setFieldValue("title", value);

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (value.trim().length < 2) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const result = await GetTicketAutoComplete({ text: value });
        const list = result?.data ?? [];
        setSuggestions(Array.isArray(list) ? list : []);
        setShowSuggestions(Array.isArray(list) && list.length > 0);
      } catch (error) {
        console.error(error);
      }
    }, 400);
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      try {
        const check = await CheckExistTicket({ title: values.title });
        console.log("CHECK RESULT =>", check);
      } catch (checkError) {
        console.warn("checkExistTicket failed (ignored)", checkError);
      }

      const body = {
        describe: values.describe,
        problem: values.title,
        errorId: null,
        ticketTypeId: null,
      };

      console.log("CREATE BODY =>", body);

      const result = await CreateTicket(body);

      console.log("CREATE RESULT =>", result);
      console.log("CREATE DATA =>", result?.data);

      if (result) {
        resetForm();

        await onCreated?.();

        onClose();
      }
    } catch (error) {
      console.error("خطا در ثبت تیکت:", error.response?.data || error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-[92%] max-w-md p-4 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-[#263238] dark:text-gray-200">
            افزودن تیکت
          </h2>
          <button
            onClick={onClose}
            className="text-[#90A4AE] hover:text-[#455A64] transition-colors text-lg leading-none"
          >
            ✕
          </button>
        </div>

        <Formik
          initialValues={{ title: "", describe: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, setFieldValue, values }) => (
            <Form className="flex flex-col gap-3">
              <div className="flex flex-col gap-1 relative">
                <label className="text-[12px] font-semibold text-[#607D8B]">
                  عنوان
                </label>
                <input
                  name="title"
                  type="text"
                  value={values.title}
                  onChange={(e) => handleTitleChange(e, setFieldValue)}
                  onFocus={() =>
                    suggestions.length > 0 && setShowSuggestions(true)
                  }
                  onBlur={() =>
                    setTimeout(() => setShowSuggestions(false), 150)
                  }
                  placeholder="عنوان تیکت..."
                  autoComplete="off"
                  className="w-full text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] dark:border-gray-700 focus:border-[#2196F3] text-[#455A64] dark:text-gray-200 px-3 py-2 bg-[#F5F7F8] dark:bg-gray-800 transition-colors"
                />
                <ErrorMessage
                  name="title"
                  component="span"
                  className="text-red-500 text-[11px] pr-1"
                />

                {showSuggestions && (
                  <ul className="absolute top-[62px] z-10 w-full bg-white dark:bg-gray-800 border border-[#ECEFF1] dark:border-gray-700 rounded-xl shadow-md max-h-40 overflow-y-auto">
                    {suggestions.map((s, i) => (
                      <li
                        key={i}
                        onMouseDown={() => {
                          setFieldValue("title", s.title ?? s.problem ?? s);
                          setShowSuggestions(false);
                        }}
                        className="px-3 py-2 text-[12px] text-[#455A64] dark:text-gray-200 hover:bg-[#F5F7F8] dark:hover:bg-gray-700 cursor-pointer"
                      >
                        {s.title ?? s.problem ?? s}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-[#607D8B]">
                  توضیحات
                </label>
                <Field
                  as="textarea"
                  name="describe"
                  rows={4}
                  placeholder="توضیحات خود را بنویسید..."
                  className="w-full text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] dark:border-gray-700 focus:border-[#2196F3] text-[#455A64] dark:text-gray-200 px-3 py-2 bg-[#F5F7F8] dark:bg-gray-800 transition-colors"
                />
                <ErrorMessage
                  name="describe"
                  component="span"
                  className="text-red-500 text-[11px] pr-1"
                />
              </div>

              <div className="flex gap-2 justify-end mt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-1.5 text-[12px] text-[#607D8B] bg-[#ECEFF1] rounded-full hover:bg-[#CFD8DC] transition-colors"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-1.5 text-[12px] font-semibold text-white bg-[#2196F3] rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {isSubmitting ? "در حال ارسال..." : "تایید"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

const TicketDetailModal = ({ ticketId, open, onClose, onAccepted }) => {
  const [detail, setDetail] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const [accepting, setAccepting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

 const fetchDetail = async () => {
  if (!ticketId) return;

  setIsLoading(true);

  try {
    const result = await GetTicketChatDetail({ id: ticketId });

    const data = result?.data ?? result;

    setDetail(data);

    console.log("CHAT DETAIL =>", data);
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};

  useEffect(() => {
    if (open) fetchDetail();
  }, [open, ticketId]);
  const handleSend = async () => {
    if (!messageText.trim()) return;

    setSending(true);

    try {
      const result = await SendUserMessage({
        ticketId,
        text: messageText,
      });

      console.log("SEND RESULT =>", result);

      const success = result?.data?.success ?? result?.success;

      if (success) {
        setMessageText("");
        fetchDetail(); 
      }
    } catch (error) {
      console.error(error.response?.data || error);
    } finally {
      setSending(false);
    }
  };

  const handleAccept = async () => {
    setAccepting(true);
    try {
      const result = await AcceptTicket({ ticketId });
      if (result) {
        setDetail((prev) => (prev ? { ...prev, isDone: true } : prev));
        onAccepted?.();
      }
    } catch (error) {
      console.error(error.response?.data || error);
    } finally {
      setAccepting(false);
    }
  };

  if (!open) return null;

  const status = getTicketStatus(detail);
const messages = Array.isArray(detail?.ticketMessages)
  ? detail.ticketMessages
  : [];
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-[92%] max-w-lg flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 pt-4">
          <h2 className="text-[16px] font-bold text-[#263238] dark:text-gray-200">
            {detail?.problem || "تیکت"}
          </h2>
          <button
            onClick={onClose}
            className="text-[#90A4AE] hover:text-[#455A64] transition-colors text-lg leading-none"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3 pb-3 mt-2 border-b border-[#ECEFF1] dark:border-gray-700">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#607D8B] dark:text-gray-400">
            <span className="whitespace-nowrap">شماره: {detail?.id}</span>
            <span className="whitespace-nowrap">
              تاریخ: {detail?.insetDate ? dateToLocal(detail.insetDate) : "-"}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`whitespace-nowrap flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold ${statusClasses[status.color]}`}
            >
              {status.label}
            </span>

            {!detail?.isDone && (
              <button
                onClick={handleAccept}
                disabled={accepting}
                className="whitespace-nowrap flex-shrink-0 px-3 py-1 text-[11px] font-semibold text-white bg-[#2196F3] rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {accepting ? "..." : "تایید و بستن"}
              </button>
            )}
          </div>
        </div>

        {detail?.describe && (
          <div className="px-4 pt-3 text-[12px] text-[#455A64] dark:text-gray-300 leading-6">
            {detail.describe}
          </div>
        )}

        <div className="px-4 py-3 max-h-[300px] overflow-y-auto flex flex-col gap-3">
          {isLoading && (
            <p className="text-center text-[12px] text-gray-400">
              در حال بارگذاری...
            </p>
          )}
          {!isLoading && messages.length === 0 && (
            <p className="text-center text-[12px] text-gray-400">
              پیامی ثبت نشده است.
            </p>
          )}
          {messages.map((msg, idx) => (
            <div
              key={msg.id ?? idx}
              className={`flex items-start gap-2 ${
                msg.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              <img
                src={msg.userAvatar || vidible}
                alt={msg.userName || "کاربر"}
                className="w-7 h-7 rounded-full object-cover flex-shrink-0"
              />
              <div
                className={`max-w-[75%] rounded-xl px-3 py-2 text-[12px] ${
                  msg.sender === "user"
                    ? "bg-[#2196F3]/10 text-[#263238] dark:text-gray-100"
                    : "bg-[#F5F7F8] dark:bg-gray-800 text-[#455A64] dark:text-gray-300"
                }`}
              >
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold">
                    {msg.userName || "کاربر"}
                  </span>
                  <span className="text-[10px] text-gray-400 whitespace-nowrap">
                    {msg.insetDate || msg.createdAt
                      ? dateToLocal(msg.insetDate || msg.createdAt)
                      : ""}
                  </span>
                </div>
                <p className="break-words">{msg.text || msg.message}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 px-4 pb-4 pt-2 border-t border-[#ECEFF1] dark:border-gray-700">
          <input
            type="text"
            className="flex-1 min-w-0 text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] dark:border-gray-700 focus:border-[#2196F3] text-[#455A64] dark:text-gray-200 px-3 py-2 bg-[#F5F7F8] dark:bg-gray-800 transition-colors"
            placeholder="پیام خود را بنویسید..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={sending}
            className="flex-shrink-0 px-4 py-2 text-[12px] font-semibold text-white bg-[#2196F3] rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {sending ? "..." : "ارسال"}
          </button>
        </div>
      </div>
    </div>
  );
};

const TicketTab = () => {
  const { userInfo, setProfileInfoRender } = useOutletContext();

  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const searchDebounce = useRef(null);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const fetchTickets = async (query = "", pageNumber = 1) => {
    setIsLoading(true);

    try {
      const result = await GetMyTickets({
        pageNumber,
        perPage,
        query: query.trim(),
      });

      console.log("SEARCH PARAM =>", {
        pageNumber,
        perPage,
        query: query.trim(),
      });

      const raw = result.data;

      const list = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.items)
          ? raw.items
          : Array.isArray(raw?.data)
            ? raw.data
            : [];

      setTickets(list);
      setPage(pageNumber);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchTickets("", 1);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (searchDebounce.current) {
      clearTimeout(searchDebounce.current);
    }

    searchDebounce.current = setTimeout(() => {
      fetchTickets(value, 0);
    }, 500);
  };

  const openDetail = (id) => {
    setSelectedId(id);
    setDetailOpen(true);
  };

  return (
    <div className="w-full text-gray-900 dark:text-gray-200">
      <AddTicketModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={() => fetchTickets(search)}
      />

      <TicketDetailModal
        ticketId={selectedId}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        onAccepted={() => fetchTickets(search)}
      />

      <div
        dir="rtl"
        className="flex flex-wrap items-center justify-between gap-3 mb-4"
      >
        <input
          type="text"
          value={search}
          onChange={handleSearchChange}
          placeholder="جستجو در تیکت‌ها..."
          className="text-[13px] rounded-xl outline-none border-2 border-[#ECEFF1] dark:border-gray-700 focus:border-[#2196F3] text-[#455A64] dark:text-gray-200 px-3 py-2 bg-[#F5F7F8] dark:bg-gray-800 transition-colors w-full sm:w-64"
        />
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-white bg-[#2196F3] rounded-full hover:opacity-90 transition-opacity whitespace-nowrap flex-shrink-0"
        >
          <span className="text-[15px] leading-none">+</span>
          افزودن تیکت
        </button>
      </div>

      {isLoading && (
        <p className="text-center mt-4 text-[13px] text-gray-400">
          در حال بارگذاری...
        </p>
      )}

      {!isLoading && (
        <div className="hidden md:block overflow-x-auto rounded-2xl shadow-sm">
          <table className="w-full text-sm text-center text-gray-500 dark:text-gray-300">
            <thead className="text-[14px] text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">شماره تیکت</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">موضوع</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">تاریخ ارسال</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">وضعیت</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {tickets.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-gray-400 py-8">
                    هیچ تیکتی ثبت نشده است.
                  </td>
                </tr>
              ) : (
                tickets.map((ticket) => {
                  const status = getTicketStatus(ticket);
                  return (
                    <tr
                      key={ticket.id}
                      className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300 font-mono text-[11px] whitespace-nowrap">
                        {ticket.id}
                      </td>
                      <td className="px-6 py-4 text-gray-700 dark:text-gray-300">
                        {ticket.problem}
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-xs whitespace-nowrap">
                        {dateToLocal(ticket.insetDate)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`whitespace-nowrap inline-block px-3 py-1 rounded-full text-[11px] font-semibold ${statusClasses[status.color]}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <img
                          src={vidible}
                          alt="view"
                          className="cursor-pointer w-5 h-5 mx-auto"
                          onClick={() => openDetail(ticket.id)}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {!isLoading && (
        <div className="flex flex-col gap-2 md:hidden px-1">
          {tickets.length === 0 ? (
            <p className="text-center mt-4 text-gray-400 text-[13px]">
              هیچ تیکتی ثبت نشده است.
            </p>
          ) : (
            tickets.map((ticket) => {
              const status = getTicketStatus(ticket);
              return (
                <div
                  key={ticket.id}
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-3 flex flex-col gap-2 text-right"
                >
                  <div className="flex justify-between items-center gap-1 flex-wrap">
                    <span className="text-[10px] text-gray-400 whitespace-nowrap">
                      {dateToLocal(ticket.insetDate)}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400 truncate max-w-[120px]">
                      {ticket.id}
                    </span>
                  </div>
                  <p className="text-[12px] text-gray-700 dark:text-gray-300 font-medium truncate">
                    {ticket.problem}
                  </p>
                  <div className="flex justify-between items-center gap-2 mt-1 flex-wrap">
                    <span
                      className={`whitespace-nowrap flex-shrink-0 px-3 py-1 rounded-full text-[11px] font-semibold ${statusClasses[status.color]}`}
                    >
                      {status.label}
                    </span>
                    <button
                      onClick={() => openDetail(ticket.id)}
                      className="flex items-center gap-1 text-[11px] text-blue-500 bg-blue-50 rounded-lg px-3 py-1.5 active:opacity-70 whitespace-nowrap flex-shrink-0"
                    >
                      <img src={vidible} alt="view" className="w-3.5 h-3.5" />
                      مشاهده
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export default TicketTab;