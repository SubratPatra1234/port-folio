import React from 'react'
import ContentSection from './ContentSection'
import PhotoSection from './PhotoSection'

const HeroSection = () => {
  return (
    <div className='herosection'>
      <div className="container">
       <ContentSection/>
       <PhotoSection/>
      </div>
    </div>
  )
}

export default HeroSection
