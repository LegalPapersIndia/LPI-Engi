import React from 'react'
import HeroCarousel from '../components/Hero'
import AboutSection from '../components/About'
import ClientsSection from '../components/Client'
import ProductsServices from '../components/Product'
import Testimonials from '../components/Testimonial'

const Home = () => {
  return (
    <div>
        <HeroCarousel />
        <AboutSection />
        <ProductsServices />
        <ClientsSection />
        <Testimonials />
    </div>
  )
}

export default Home