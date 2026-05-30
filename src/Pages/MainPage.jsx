import React from 'react'
import Footer from '../Components/Footer/Footer'
import NewsAndjournal from '../Components/NewsAndjournal'
import Asatid from '../Components/Asatid'
import Khadamat from '../Components/khadamat'
import DOrehayeAmozeshi from '../Components/DOrehayeAmozeshi'
import Header from '../Components/LandingPage/LandingPageComponents/Header'
import OurServicesSection from '../Components/LandingPage/LandingPageComponents/OurServicesSection'
import CoursesSection from '../Components/LandingPage/LandingPageComponents/CoursesSection'
import CategoriesSection from '../Components/LandingPage/LandingPageComponents/CategoriesSection'
const MainPage = () => {
  return (
    <>
      <Header />
      <OurServicesSection />
      <CoursesSection />
      <CategoriesSection />
      <div className='text-BigText overflow-hidden'>
        {/* <Khadamat/>
      <DOrehayeAmozeshi/> */}
        <Asatid />
        <NewsAndjournal />
        <Footer />
      </div>
    </>
  )
}

export default MainPage