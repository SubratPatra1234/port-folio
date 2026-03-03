import React from 'react'

const SubjectSection = () => {
  return (
   <div class="subject">
    <div className="skill">
      <div class="fronted">
          <div class="skill_header">
            <h2>Fronted</h2>
          </div>
          <div class="skill_list">
            <span>HTML</span>
            <span>CSS</span>
            <span>Bootstrap</span>
            <span>JavaScript</span>
            <span>Tailwind css</span>
            <span>React</span>
          </div>
        </div>
        <div class="server">
          <div class="skill_header">
            <h2>Backend</h2>
          </div>
          <div class="skill_list">
            <span>Node js</span>
            <span>Express js</span>
            <span>Java</span>
          </div>
        </div>
        <div class="data">
           <div class="skill_header">
            <h2>Database</h2>
          </div>
          <div class="skill_list">
            <span>Node js</span>
            <span>Express js</span>
          </div>
        </div>
    </div>
    <div className="extra">
      <div className="visual">
        <h2>Visual Design</h2>
        <p>Create user interface design with unique & modern ideas</p>
      </div>
      <div className="reaserch">
        <h2>UX Reaserch</h2>
        <p>Create digital user products with updated ideas</p>
      </div>
      <div className="proto">
        <h2>Design Prototype</h2>
        <p>Create advance design prototype with figma words</p>
      </div>
    </div>
   </div>
      
  )
}

export default SubjectSection
