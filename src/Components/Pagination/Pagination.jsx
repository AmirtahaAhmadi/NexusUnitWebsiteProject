import React, { useEffect, useState } from 'react';
// import getPaginationItems from './PaginationItems';
import nextPageIcon from '../../core/Icons/arrow-right.svg';
import previousPageIcon from '../../core/Icons/arrow-down.svg';

const Pagination = ({ currentPage, totalPages, setCurrentPage, pageRef }) => {
  const [pages, setPages] = useState([]);
  useEffect(() => {
    setPages(Array.from({ length: totalPages }, (_, i) => i + 1));
  }, [totalPages])
  const handleScrollForChangingPage = () => {
    pageRef.current?.scrollIntoView({ behavior: 'smooth' });
  }
  // console.log(pages)
  return (
    <>
      <div dir='ltr' className='h-8 flex items-center gap-2'>
        <button disabled={currentPage == 1} onClick={() => {
          setCurrentPage(currentPage - 1)
          handleScrollForChangingPage()
        }} className={`w-8 h-8 flex justify-center items-center bg-white-400 transition-all duration-100 cursor-pointer rotate-90 ${currentPage == 1 ? 'opacity-40' : 'opacity-100'} rounded-full hover:bg-white-500`}><img src={previousPageIcon} alt="previousPageIcon" className='w-4 h-4' /></button>
        {pages.map((item) => {
          return (
            <button key={item} onClick={() => {
              setCurrentPage(item)
              handleScrollForChangingPage()
            }} className={`w-8 h-8 pt-0.5 flex justify-center items-center ${currentPage === item ? 'text-white-100 bg-custom-blue-1' : 'text-custom-gray-1 bg-white-200 hover:bg-white-500'} text-[14px] transition-all duration-100 cursor-pointer rounded-full`}>{item}</button>
          )
        })}
        <button disabled={currentPage == totalPages} onClick={() => {
          setCurrentPage(currentPage + 1)
          handleScrollForChangingPage()
        }} className={`w-8 h-8 flex justify-center items-center bg-custom-blue-1 transition-all duration-100 cursor-pointer ${currentPage == totalPages ? 'opacity-40' : 'opacity-100'} rounded-full hover:bg-custom-blue-2`}><img src={nextPageIcon} alt="nextPageIcon" className='w-4 h-4' /></button>
      </div>
    </>
  )
}

export default Pagination;