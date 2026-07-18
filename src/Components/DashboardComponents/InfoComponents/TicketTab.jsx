import React, { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage } from "formik";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ReactPaginate from "react-paginate";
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
import userAvatar from "../../../assets/Rectangle 39(3).png";
import adminAvatar from "../../../assets/Rectangle 58.png";
import nextPageIcon from '../../../core/Icons/arrow-right.svg';
import previousPageIcon from '../../../core/Icons/arrow-down.svg';
import { ClipLoader } from "react-spinners";

const getTicketStatus = (ticket) => {
  const done =
    ticket?.isDone === true || ticket?.isDone === 1 || !!ticket?.supporterId;

  return done
    ? {
      label: "تایید شد",
      color: "green",
    }
    : {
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
        className="bg-white dark:bg-[#101828] rounded-2xl shadow-xl w-[92%] max-w-md p-4 flex flex-col gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-bold text-black dark:text-gray-100">
            افزودن تیکت
          </h2>
          <button
            onClick={onClose}
            className="text-custom-gray-5 dark:text-gray-400 hover:opacity-70 transition-opacity text-lg leading-none"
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
                <label className="text-[12px] font-semibold text-custom-gray-5 dark:text-gray-300">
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
                  className="w-full text-[13px] rounded-[12px] outline-none border-2 border-transparent focus:border-custom-blue-1 dark:focus:border-white text-black dark:text-gray-100 px-3 py-2 bg-[#F1F1F1] dark:bg-Text transition-all"
                />
                <ErrorMessage
                  name="title"
                  component="span"
                  className="text-red-500 text-[11px] pr-1"
                />

                {showSuggestions && (
                  <ul className="absolute top-[62px] z-10 w-full bg-white dark:bg-[#1e2939] border border-[#F1F1F1] dark:border-Text rounded-[12px] shadow-md max-h-40 overflow-y-auto">
                    {suggestions.map((s, i) => {
                      const label =
                        typeof s === "string"
                          ? s
                          : (s.title ?? s.problem ?? s.text ?? "");

                      return (
                        <li
                          key={s.id ?? i}
                          onMouseDown={() => {
                            setFieldValue("title", label);
                            setShowSuggestions(false);
                          }}
                          className="px-3 py-2 text-[12px] text-black dark:text-gray-100 hover:bg-[#F1F1F1] dark:hover:bg-Text cursor-pointer"
                        >
                          {label}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[12px] font-semibold text-custom-gray-5 dark:text-gray-300">
                  توضیحات
                </label>
                <Field
                  as="textarea"
                  name="describe"
                  rows={4}
                  placeholder="توضیحات خود را بنویسید..."
                  className="w-full text-[13px] rounded-[12px] outline-none border-2 border-transparent focus:border-custom-blue-1 dark:focus:border-white text-black dark:text-gray-100 px-3 py-2 bg-[#F1F1F1] dark:bg-Text transition-all"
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
                  className="px-4 py-1.5 text-[12px] text-custom-gray-5 dark:text-gray-200 bg-[#F1F1F1] dark:bg-[#1e2939] rounded-full hover:opacity-80 transition-opacity"
                >
                  بازگشت
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-1.5 text-[12px] font-semibold text-white bg-custom-blue-1 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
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

      const success = result?.data?.success ?? result?.success ?? false;

      if (success) {
        setMessageText("");
        await fetchDetail();
        onAccepted?.();
      }
    } catch (error) {
      console.error(error.response?.data || error);
    } finally {
      setSending(false);
    }
  };

  const handleAccept = async () => {
    if (!ticketId) return;

    setAccepting(true);

    try {
      const result = await AcceptTicket({
        ticketId,
      });

      const success = result?.data?.success ?? result?.success ?? !!result;

      if (success) {
        setDetail((prev) =>
          prev ? { ...prev, isDone: true, supporterId: prev.supporterId ?? true } : prev
        );

        await fetchDetail();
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

  console.log("MESSAGES =>", messages);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="bg-white dark:bg-[#101828] rounded-2xl shadow-xl w-[92%] max-w-lg flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 pt-4">
          <h2 className="text-[16px] font-bold text-black dark:text-gray-100">
            {detail?.problem || "تیکت"}
          </h2>
          <button
            onClick={onClose}
            className="text-custom-gray-5 dark:text-gray-400 hover:opacity-70 transition-opacity text-lg leading-none"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3 pb-3 mt-2 border-b border-[#F1F1F1] dark:border-[#1e2939]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-custom-gray-5 dark:text-gray-300">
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

            {!status.accepted && (
              <button
                onClick={handleAccept}
                disabled={accepting}
                className="whitespace-nowrap flex-shrink-0 px-3 py-1 text-[11px] font-semibold text-white bg-custom-blue-1 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {accepting ? "..." : "تایید و بستن"}
              </button>
            )}
          </div>
        </div>

        {detail?.describe && (
          <div className="px-4 pt-3 text-[12px] text-custom-gray-5 dark:text-gray-300 leading-6">
            {detail.describe}
          </div>
        )}

        <div className="px-4 py-3 flex flex-col gap-3">
          {isLoading && (
            <div className='w-full flex justify-center items-center'>
              <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
            </div>
          )}
          {!isLoading && messages.length === 0 && (
            <p className="text-center text-[12px] text-custom-gray-5 dark:text-gray-400">
              پیامی ثبت نشده است.
            </p>
          )}
          {messages.map((msg, idx) => {
            const isAdmin = msg.isSupport;
            const isUser = !isAdmin;

            return (
              <div
                key={msg.id ?? idx}
                className={`flex w-full ${isUser ? "justify-end" : "justify-start"
                  }`}
              >
                <div className="flex items-start gap-2 max-w-[75%]">
                  <img
                    src={isUser ? userAvatar : adminAvatar}
                    alt="avatar"
                    className="w-8 h-8 rounded-full object-cover"
                  />

                  <div
                    className={`rounded-2xl px-3 py-2 text-[12px] ${isUser
                      ? "bg-[#DCF8C6] text-black rounded-br-none"
                      : "bg-[#F6F6F6] dark:bg-[#1e2939] text-custom-gray-5 dark:text-gray-300 rounded-bl-none"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold">
                        {isUser ? "کاربر" : "ادمین"}
                      </span>

                      <span className="text-[10px] text-custom-gray-5 dark:text-gray-400">
                        {dateToLocal(msg.insertDate)}
                      </span>
                    </div>

                    <p className="break-words">{msg.text}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 px-4 pb-4 pt-2 border-t border-[#F1F1F1] dark:border-[#1e2939]">
          <input
            type="text"
            className="flex-1 min-w-0 text-[13px] rounded-[12px] outline-none border-2 border-transparent focus:border-custom-blue-1 dark:focus:border-white text-black dark:text-gray-100 px-3 py-2 bg-[#F1F1F1] dark:bg-Text transition-all"
            placeholder="پیام خود را بنویسید..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            disabled={sending}
            className="flex-shrink-0 px-4 py-2 text-[12px] font-semibold text-white bg-custom-blue-1 rounded-full hover:opacity-90 transition-opacity disabled:opacity-60"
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
  const perPage = 8;
  const [totalCount, setTotalCount] = useState(0);

  const fetchTickets = async (query = "", pageNumber = 1) => {
    setIsLoading(true);

    try {
      const result = await GetMyTickets({
        pageNumber,
        perPage,
        query: query.trim(),
      });

      console.log(result.data);

      const raw = result.data;

      const list = Array.isArray(raw)
        ? raw
        : Array.isArray(raw?.items)
          ? raw.items
          : Array.isArray(raw?.data)
            ? raw.data
            : [];

      setTickets(list.slice(0, perPage));
      setPage(pageNumber);
      setTotalCount(raw.totalCount ?? raw.total ?? raw.count ?? list.length);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      if (mounted) {
        await fetchTickets("", 1);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const totalPages = Math.ceil(totalCount / perPage);

  const handlePagination = (newPage) => {
    setPage(newPage.selected + 1)
    fetchTickets(search, newPage)
  }

  // const handlePageChange = (newPage) => {
  //   if (newPage < 1 || newPage > totalPages) return;

  //   fetchTickets(search, newPage);
  // };

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (searchDebounce.current) {
      clearTimeout(searchDebounce.current);
    }

    searchDebounce.current = setTimeout(() => {
      fetchTickets(value, 1);
    }, 500);
  };

  const openDetail = (id) => {
    setSelectedId(id);
    setDetailOpen(true);
  };

  return (
    <div className="w-full text-black dark:text-gray-100">
      <AddTicketModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onCreated={() => fetchTickets(search, page)}
      />

      <TicketDetailModal
        ticketId={selectedId}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        onAccepted={() => fetchTickets(search, page)}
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
          className="text-[13px] rounded-[12px] outline-none border-2 border-transparent focus:border-custom-blue-1 dark:focus:border-white text-black dark:text-gray-100 px-3 py-2 bg-[#F1F1F1] dark:bg-Text transition-all w-full sm:w-64"
        />
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-white bg-custom-blue-1 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap flex-shrink-0"
        >
          <span className="text-[15px] leading-none">+</span>
          افزودن تیکت
        </button>
      </div>

      {isLoading && (
        <div className='w-full flex justify-center items-center'>
          <ClipLoader className='border-2 border-custom-gray-1! dark:border-white-400! border-b-transparent! dark:border-b-transparent!' size={50} />
        </div>
      )}

      {!isLoading && (
        <div>
          <div className="hidden md:block overflow-x-auto rounded-[16px] bg-[#F6F6F6] dark:bg-[#101828]">
            <table className="w-full text-sm text-center text-custom-gray-5 dark:text-gray-300">
              <thead className="text-[14px] text-black dark:text-gray-100 bg-white dark:bg-[#1e2939]">
                <tr>
                  <th className="px-6 py-3 font-semibold whitespace-nowrap">
                    شماره تیکت
                  </th>
                  <th className="px-6 py-3 font-semibold whitespace-nowrap">
                    موضوع
                  </th>
                  <th className="px-6 py-3 font-semibold whitespace-nowrap">
                    تاریخ ارسال
                  </th>
                  <th className="px-6 py-3 font-semibold whitespace-nowrap">
                    وضعیت
                  </th>
                  <th className="px-6 py-3 font-semibold whitespace-nowrap">
                    عملیات
                  </th>
                </tr>
              </thead>
              <tbody>
                {tickets.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center text-custom-gray-5 dark:text-gray-400 py-8"
                    >
                      هیچ تیکتی ثبت نشده است.
                    </td>
                  </tr>
                ) : (
                  tickets.map((ticket) => {
                    const status = getTicketStatus(ticket);
                    return (
                      <tr
                        key={ticket.id}
                        className="bg-[#F6F6F6] dark:bg-[#101828] border-b border-white dark:border-[#1e2939] hover:bg-white dark:hover:bg-[#1e2939] transition-colors"
                      >
                        <td className="px-6 py-3 text-custom-gray-5 dark:text-gray-300 font-mono text-[11px] whitespace-nowrap">
                          {ticket.id}
                        </td>
                        <td className="px-6 py-3 text-black dark:text-gray-100">
                          {ticket.problem}
                        </td>
                        <td className="px-6 py-3 text-custom-gray-5 dark:text-gray-400 text-xs whitespace-nowrap">
                          {dateToLocal(ticket.insetDate)}
                        </td>
                        <td className="px-6 py-3">
                          <span
                            className={`whitespace-nowrap inline-block px-3 py-1 rounded-full text-[11px] font-semibold ${statusClasses[status.color]}`}
                          >
                            {status.label}
                          </span>
                        </td>
                        <td className="px-6 py-3">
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

          <div className="flex flex-col gap-2 md:hidden px-1">
            {tickets.length === 0 ? (
              <p className="text-center mt-4 text-custom-gray-5 dark:text-gray-400 text-[13px]">
                هیچ تیکتی ثبت نشده است.
              </p>
            ) : (
              tickets.map((ticket) => {
                const status = getTicketStatus(ticket);
                return (
                  <div
                    key={ticket.id}
                    className="bg-[#F6F6F6] dark:bg-[#101828] rounded-[16px] p-3 flex flex-col gap-2 text-right"
                  >
                    <div className="flex justify-between items-center gap-1 flex-wrap">
                      <span className="text-[10px] text-custom-gray-5 dark:text-gray-400 whitespace-nowrap">
                        {dateToLocal(ticket.insetDate)}
                      </span>
                      <span className="text-[10px] font-mono text-custom-gray-5 dark:text-gray-300 truncate max-w-[120px]">
                        {ticket.id}
                      </span>
                    </div>
                    <p className="text-[12px] text-black dark:text-gray-100 font-medium truncate">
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
                        className="flex items-center gap-1 text-[11px] text-custom-blue-1 bg-white dark:bg-[#1e2939] rounded-full px-3 py-1.5 active:opacity-70 whitespace-nowrap flex-shrink-0"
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
        </div>
      )}

      {tickets.length != 0 && totalPages > 1 && (
        <div
          className="flex flex-wrap items-center justify-center gap-2 mt-4 w-full"
        >
          {/* {page > 1 && (
            <button
              onClick={() => handlePageChange(1)}
              className="flex items-center gap-1 h-9 px-3 rounded-full bg-white dark:bg-[#1e2939] text-custom-gray-5 dark:text-gray-300 text-[12px] font-medium hover:opacity-80 transition-opacity whitespace-nowrap flex-shrink-0"
            >
              <ChevronRight size={14} />
              صفحه اول
            </button>
          )} */}

          <ReactPaginate
            pageCount={totalPages}
            forcePage={page !== 0 ? page - 1 : 0}
            onPageChange={handlePagination}
            previousLabel={<img src={previousPageIcon} alt="previousPageIcon" className='w-4 h-4 rotate-90' />}
            nextLabel={<img src={nextPageIcon} alt="nextPageIcon" className='w-4 h-4' />}
            breakLabel={"..."}
            marginPagesDisplayed={1}
            pageRangeDisplayed={3}
            containerClassName={"flex flex-row-reverse justify-center items-center gap-2 mt-2"}
            pageClassName={"flex justify-center items-center"}
            pageLinkClassName={"w-8 h-8 pt-px flex items-center justify-center font-medium text-custom-gray-1 bg-white-200 hover:bg-white-500 cursor-pointer rounded-full"}
            activeClassName={""}
            activeLinkClassName={"text-white-100! bg-custom-blue-1!"}
            previousClassName={"flex justify-center items-center"}
            previousLinkClassName={"w-8 h-8 flex justify-center items-center bg-white-400 cursor-pointer transition-all duration-100 rounded-full hover:bg-white-500"}
            nextClassName={"flex justify-center items-center"}
            nextLinkClassName={"w-8 h-8 flex justify-center items-center bg-custom-blue-1 cursor-pointer transition-all duration-100 rounded-full hover:bg-custom-blue-2"}
            breakClassName={"flex justify-center items-center"}
            breakLinkClassName={"w-8 h-8 flex justify-center items-center text-custom-gray-1 cursor-pointer"}
            disabledClassName={"opacity-40"}
          />
          {/* <ReactPaginate
            previousLabel={<ChevronRight size={16} />}
            nextLabel={<ChevronLeft size={16} />}
            breakLabel="..."
            pageCount={totalPages}
            forcePage={page - 1}
            pageRangeDisplayed={2}
            marginPagesDisplayed={1}
            onPageChange={(selected) => handlePageChange(selected.selected + 1)}
            containerClassName="flex justify-center items-center gap-1.5 flex-wrap list-none m-0 p-0 max-w-full"
            pageClassName="m-0"
            pageLinkClassName="w-9 h-9 flex items-center justify-center rounded-full text-[13px] font-medium bg-white dark:bg-[#1e2939] text-custom-gray-5 dark:text-gray-300 hover:opacity-80 transition-colors cursor-pointer"
            activeLinkClassName="!bg-custom-blue-1 !text-white"
            previousClassName="m-0"
            previousLinkClassName="w-9 h-9 flex items-center justify-center rounded-full bg-white dark:bg-[#1e2939] text-custom-gray-5 dark:text-gray-300 hover:opacity-80 transition-opacity cursor-pointer"
            nextClassName="m-0"
            nextLinkClassName="w-9 h-9 flex items-center justify-center rounded-full bg-white dark:bg-[#1e2939] text-custom-gray-5 dark:text-gray-300 hover:opacity-80 transition-opacity cursor-pointer"
            disabledClassName="opacity-40 pointer-events-none"
            breakClassName="m-0"
            breakLinkClassName="w-9 h-9 flex items-center justify-center text-custom-gray-5 dark:text-gray-300"
          /> */}
        </div>
      )}
    </div>
  );
};

export default TicketTab;