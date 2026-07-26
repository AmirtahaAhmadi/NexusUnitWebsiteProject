import React, { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

const ScrollToTopButton = () => {
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowBtn(true);
      } else {
        setShowBtn(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {showBtn && (
        <button type="button" onClick={() => { scrollToTop() }} className='w-9 h-9 fixed bottom-10 right-15 max-[600px]:right-3 flex justify-center items-center bg-custom-blue-1 shadow-[0px_0px_10px_0px_#1f8be4] transition-all duration-150 cursor-pointer rounded-lg z-10000 hover:bg-custom-blue-2 hover:-translate-y-1'>
          <ChevronUp size={27} className='text-white-400' />
        </button>
      )}
    </>
  )
}

export default ScrollToTopButton;