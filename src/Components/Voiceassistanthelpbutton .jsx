import React, { useState, useRef } from "react";
import { HelpCircle, X } from "lucide-react";

// لیست دستورات صوتی برای نمایش در مدال راهنما
const voiceCommands = [
  { label: "صفحه اصلی", examples: ["برو صفحه ی خانه", "خانه", "صفحه اصلی"] },
  { label: "دوره‌ها", examples: ["برو صفحه ی دوره ها", "دوره ها", "دوره‌ها"] },
  { label: "اساتید", examples: ["برو صفحه ی اساتید", "اساتید", "معلم"] },
  { label: "اخبار", examples: ["برو صفحه ی اخبار ها", "اخبار ها"] },
  { label: "تماس با ما", examples: ["برو صفحه تماس با ما", "تماس با ما"] },
  { label: "داشبورد", examples: ["برو داشبورد", "داشبورد"] },
];

const VoiceAssistantHelpButton = () => {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  const cancelClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  const handleMouseEnter = () => {
    cancelClose();
    setOpen(true);
  };

  return (
    <div
      className="fixed bottom-10 left-27 max-[600px]:left-15 z-20000"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        title="راهنمای دستیار صوتی"
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-6 w-6 items-center justify-center rounded-lg bg-neutral-800 dark:bg-neutral-700 shadow-[0px_0px_8px_0px_#1f8be4] transition-all duration-150 cursor-pointer hover:bg-neutral-700 dark:hover:bg-neutral-600 hover:-translate-y-1"
      >
        <HelpCircle size={14} className="text-white" />
      </button>

      {open && (
        <div
          className="absolute bottom-8 max-[500px]:bottom-10 left-0 max-[500px]:-left-10 max-[360px]:-left-20 w-[min(280px,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-2xl p-3 text-right"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
              راهنمای دستیار صوتی
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-5 w-5 items-center justify-center rounded-md text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-white transition-colors cursor-pointer"
              title="بستن"
            >
              <X size={14} />
            </button>
          </div>

          <ul className="space-y-2 max-h-65 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none pr-1">
            {voiceCommands.map((cmd) => (
              <li
                key={cmd.label}
                className="rounded-lg bg-neutral-50 dark:bg-neutral-800 px-2.5 py-1.5"
              >
                <p className="text-xs font-medium text-custom-blue-1 dark:text-custom-blue-2 mb-1">
                  {cmd.label}
                </p>
                <p className="text-[11px] leading-5 text-neutral-500 dark:text-neutral-400">
                  {cmd.examples.join(" / ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default VoiceAssistantHelpButton;