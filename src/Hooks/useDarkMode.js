import { useEffect, useState } from "react"

const useDarkMode = () => {
  const [isDarkOn, setIsDarkOn] = useState(() => localStorage.getItem('theme') === 'dark');
  useEffect(() => {})
}