import React from 'react';
import Header from './LandingPageComponents/Header';
import OurServicesSection from './LandingPageComponents/OurServicesSection';
import CoursesSection from './LandingPageComponents/CoursesSection';
import CategoriesSection from './LandingPageComponents/CategoriesSection';

const LandingPageMain = () => {
  return (
    <>
      <Header />
      <OurServicesSection />
      <CoursesSection />
      <CategoriesSection />
    </>
  )
}

export default LandingPageMain;