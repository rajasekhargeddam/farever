import React from 'react'
import { Outlet } from 'react-router-dom';
import Hero from '../components/Hero';
import LastestCollection from '../components/LastestCollection';
import BestSellers from '../components/BestSellers';
import OurPolicy from '../components/OurPolicy';
import NewsletterBox from '../components/NewsletterBox';

const Home = () => {
  return (
    <div>
      <Hero />
      <LastestCollection />
      <BestSellers />
      <OurPolicy />
      <NewsletterBox />
    </div>
  )
}

export default Home