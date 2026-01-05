import React from 'react'
import { IoDocumentTextSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { FaFileDownload } from "react-icons/fa";

function ResumeGenerator() {
  return (
    <>
      <div className='container mt-5'>
        <h1 className='text-center'>Create a job-writing Resume in minutes</h1>
        <div className='row mt-5'>
          <div className='col-1'></div>
          <div className='col-4'>
            <div className='shadow rounded p-5 text-center'>
              <IoDocumentTextSharp className='fs-1 mb-2 text-primary' />
              <h4>Add your information</h4>
              <p>Add pre-written examples to each section</p>
              <h4>Step -1</h4>
            </div>
          </div>
          <div className='col-2'></div>
          <div className='col-4'>
            <div className='shadow rounded p-5 text-center'>
              <FaFileDownload  className='fs-1 mb-2 text-primary' />
              <h4>Download you resume</h4>
              <p>Download and start applying</p>
              <h4>Step -2</h4>
            </div>
          </div>
          <div className='col-1'></div>
        </div>
        <div className='text-center mt-5'>
          <Link to={'/form'}><button className='btn btn-success'>Let's Start</button></Link>
        </div>
      </div>
    </>
  )
}

export default ResumeGenerator
