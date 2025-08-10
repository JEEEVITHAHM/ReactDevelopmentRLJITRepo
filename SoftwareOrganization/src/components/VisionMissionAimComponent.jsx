import React from 'react'

const VisionMissionAimComponent = () => {
  return (
    <div>
        <div className="row justify-content-evenly ">
            <div className="col-md-3 text-center p-4">
                <h1><i className="bi bi-file-code-fill text-primary"></i></h1>
                <h4>Our Vision</h4>
                <p>To revolutionize pharmacy care through technology, trust, and personalized wellness.</p>
            </div>
            <div className="col-md-3 text-center p-4">
                <h1><i className="bi bi-bookmarks-fill text-danger"></i></h1>
                <h4>Our Mission</h4>
                <p>To deliver accessible, affordable, and smart pharmacy solutions with a human touch.</p>
            </div>
            <div className="col-md-3 text-center p-4">
                <h1><i className="bi bi-calendar-range-fill text-success"></i></h1>
                <h4>Our Aims</h4>
                <p>To be the gp-to health partner for modern, reliable, and convenient care.</p>
            </div>
        </div>
    </div>
  )
}

export default VisionMissionAimComponent