import React from 'react'
import Footer from '../Components/Footer/Footer'
import NewsAndjournal from '../Components/NewsAndjournal'
import Asatid from '../Components/Asatid'
import Khadamat from '../Components/khadamat'
import DOrehayeAmozeshi from '../Components/DOrehayeAmozeshi'
const MainPage = () => {
  return (
    <div className='text-BigText overflow-x-hidden'>
      <Khadamat/>
      <DOrehayeAmozeshi/>
          <Asatid/>
          <NewsAndjournal/>

            <Footer/>        
    </div>
  )
}

export default MainPage