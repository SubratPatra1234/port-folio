import React from 'react'
import AddresSection from './AddresSection'
import EducationSection from './EducationSection'

const Details = () => {
  return (
    <div className='details'>
      <div className="section">
        <AddresSection/>
        <EducationSection/>
      </div>
    </div>
  )
}

export default Details
