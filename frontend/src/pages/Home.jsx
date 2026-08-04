import React from 'react'
import HeroSection from '../components/home/HeroSection'
import CategoriesSection from '../components/home/CategoriesSection'
import FeaturedCourses from '../components/home/FeaturedCourses'
import WhyChooseUs from '../components/home/WhyChooseUs'
import StatisticsSection from '../components/home/StatisticsSection'
import Testimonials from '../components/home/Testimonials'
import CTASection from '../components/home/CTASection'


function Home() {
  return (
    <>

      <HeroSection/>
      <CategoriesSection/>
      <FeaturedCourses/>
      <WhyChooseUs/>
      <StatisticsSection/>
      <Testimonials/>
      <CTASection/>

    </>
  )
}

export default Home