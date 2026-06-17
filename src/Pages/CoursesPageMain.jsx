import React from "react";
import Navbar from "../Components/Navbar";
import CoursesPageHeader from "../Components/CoursesPageComponents/CoursesPageHeader";
import FiltersSection from "../Components/CoursesPageComponents/FiltersSection";
import Footer from "../Components/Footer/Footer";
const CoursesPageMain = () => {
  return (
    <>
      <div className="w-full max-w-400 pt-8 flex justify-center items-center m-auto">
        <Navbar />
      </div>
      <div className="w-full pl-29.25 max-[640px]:pl-22.25 max-[560px]:pl-5 flex justify-center items-center m-auto">
        <CoursesPageHeader />
      </div>
      <FiltersSection />
      <div className="overflow-hidden">
        <Footer />
      </div>
    </>
  );
};

export default CoursesPageMain;
