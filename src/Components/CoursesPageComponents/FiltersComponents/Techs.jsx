import React from 'react';

const Techs = ({ techs, setFiltersForShow, fCategories }) => {
  return (
    <>
      {techs.map((tech) => (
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
          <label htmlFor={tech.id} className='text-[14px] text-gray-500'>{tech.techName}</label>
        </div>
      ))}
    </>
  )
}

export default Techs;