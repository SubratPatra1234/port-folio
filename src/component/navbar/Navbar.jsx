import React from 'react'
import Firstsection from './Firstsection'
import SecondSection from './SecondSection'
import ThirdSection from './ThirdSection'

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="header">
        <Firstsection
        logo="S"
        name="Subrat"
        />
        <SecondSection/>
        <ThirdSection/>
      </div>
    </div>
  )
}

export default Navbar
