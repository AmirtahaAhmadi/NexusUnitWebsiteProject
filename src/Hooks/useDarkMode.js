import { useEffect, useState } from "react";

const useDarkMode = () => {
  const [isDarkOn, setIsDarkOn] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  useEffect(() => {
    document.body.style.background = isDarkOn ? "#242424" : "#f7f7f7";
    document.documentElement.classList.toggle("dark", isDarkOn);
    localStorage.setItem("theme", isDarkOn ? "dark" : "light");
  }, [isDarkOn]);
  return { isDarkOn, toggle: () => setIsDarkOn((prev) => !prev) };
};

export default useDarkMode;
