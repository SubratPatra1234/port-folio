import React from 'react'

const SecondSection = () => {
  const navlist = ["about","skills","portfolio","reviews","contact"]
  return (
    <div className='second'>
      <ul>
        {
          navlist.map((ele)=>{
            return <li>{ele}</li>
          })
        }
      </ul>
    </div>
  )
}

export default SecondSection
