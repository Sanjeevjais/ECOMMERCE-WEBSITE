import React from 'react'

import Hero from '../components/Hero.jsx'
import LatestCollection from '../components/LatestCollection.jsx'
import BestSeller from '../components/BestSeller.jsx'
import OurPolicy from '../components/OurPolicy.jsx'
import NewsletterBox from '../components/NewsletterBox.jsx'

const Home = () => {
  
  return (
     <>
       <Hero />
       <LatestCollection/>
       <BestSeller/>
       <OurPolicy/>
       <NewsletterBox />
     </>
  )
}

export default Home