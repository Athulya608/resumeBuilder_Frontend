import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section style={{ width: '100%', overflowX: "hidden", height: "450px", background: "url('https://www.shrm.org/content/dam/en/shrm/topics-tools/news/organizational-employee-development/jobsearch_d7ycuh.jpeg')", backgroundSize: "cover", backgroundAttachment: "fixed" }}>
        <div className='row mt-5'>
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 shadow border py-5 rounded my-5 text-center bg-white'>
            <h4>Designed to get hired.</h4>
            <p>Your skills,your story,your next job-all in one.</p>
            <Link to={'/resume'}><button className='btn btn-primary'>Make Your Resume</button></Link>
          </div>
          <div className='col-12 col-md-4'></div>
          <div></div>
        </div>
      </section>

      <section className='p-5'>
        <h1 className='text-center'>Tools</h1>
        <div className="row align-item-center">
          <div className="col-12 col-md-6">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards.</p>

            <h4>Cover Letters</h4>
            <p>Automatically receive new and relevent job posting</p>

            <h4>Application</h4>
            <p>Effortlessly manage and track your job applicatiojn in an organized manner.</p>
          </div>
            <div className="col-12 col-md-6">
              <img src="https://cdn.enhancv.com/cv_builder_1286b02adf.jpg" alt=""  className='w-75 ms-5'/>
            </div>
        </div>
      </section>

      <section style={{background:"url('')",width: '100%', overflowX: "hidden", height: "450px",backgroundSize: "cover", backgroundAttachment: "fixed"}}>

      </section>
    </>
  )
}

export default LandingPage
