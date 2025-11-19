import React from 'react'
import Hero from './Hero'
import FeaturedCars from './FeaturedCars'
import Footer from './Footer'
import Features from './Features'
import VideoSection from './VideoSection'

const Home = () => {
  return (
    <>
        <Hero/>
        <FeaturedCars/>
        <VideoSection/>
        <Features/>
        <Footer/>
    </>
  )
}

export default Home