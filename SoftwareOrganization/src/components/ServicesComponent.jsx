import React from 'react'
import ServiceImage from './../assets/images/pharma.jpg'
const ServicesComponent = () => {
    return (
        <div>
            <div className="row justify-content-evenly p-5">
                <h4 className='text-center pb-5'>Our Services</h4>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Online Courses and Certificate</h5>
                            <p className="card-text">Partner with universities or provide in-house certification..</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Virtual Labs and Simulation</h5>
                            <p className="card-text">Simulate drug manufacturing, prescription workflows, or clinical trials.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">E-Library and Knowledge Hub</h5>
                            <p className="card-text">Access to research papers, drug databases, case studies, pharma news, and regulatory updates.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row justify-content-evenly p-5">
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} className="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Workshops and Webinars</h5>
                            <p className="card-text">Pharmacovigilance, Pharma automation,Blockchain in healthcare, Good Manufacturing Practise.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div class="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Pharma Tech Project platform</h5>
                            <p className="card-text">Allow students to build and showcase the projects.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card">
                        <img src={ServiceImage} class="img-fluid" alt="Team member Image" />
                        <div className="card-body">
                            <h5 className="card-title">Mentorship Programs</h5>
                            <p className="card-text">Connect learners with industry experts and professionals.</p>
                            <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ServicesComponent