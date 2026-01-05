import React from 'react'
import { Link } from 'react-router-dom'
import { Divider } from '@mui/material'
import { FaDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function Preview({ resumeData, isResumeAdded,resumeId ,setResumeData }) {
  console.log(resumeData);

     const downloadPDF = async () => {
      const input = document.getElementById("result") //to get the id
      const canvas = await html2canvas(input, {scale:2})  //convert the selected html to canvas (screenshot)
      const imgdata = canvas.toDataURL("image/png") //convert canvas into image url

      //pdf
      const pdf = new jsPDF('p','mm','a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgdata , 'png' ,0 ,0,pdfWidth,pdfHeight)
      pdf.save("resume.pdf")
     }

  return (
    <>
      <div className='m-3 p-3'>
        <div className='d-flex justify-content-end gap-5 m-1'>
          {isResumeAdded &&
            <>
              <Edit resumeId={resumeId} setResumeData={setResumeData} />
              <button onClick={downloadPDF} className='btn btn-primary'><FaDownload /></button>
            </>
          }
          <Link to={'/history'}><button className='btn btn-primary'><FaHistory /></button></Link>
          <Link to={"/"}><button className='btn btn-primary'>BACK</button></Link>
        </div>
        <div id="result" className='p-3 text-center shadow'>
          <h2>{resumeData.professionalData.name}</h2>
          <h4 className='text-primary'>{resumeData.professionalData.jobTitle}</h4>
          <h4>{resumeData.professionalData.location}</h4>
          <p>{resumeData.professionalData.location}|{resumeData.professionalData.email}|{resumeData.professionalData.phone}</p>
          <div>
            <Link to = {resumeData?.professionalData.github} target='_blank'>GitHib</Link>|
            <Link to = {resumeData?.professionalData.linkedin} target='_blank'>LinkedIn</Link>|
            <Link to = {resumeData?.professionalData.portfolio} target='_blank'>Portfolio</Link>|
          </div>
          <Divider sx={{ fontSize: '20px', marginTop: '10px' }}>Summary</Divider>
          <p>{resumeData.summary}</p>
          <Divider sx={{ fontSize: '20px', marginTop: '10px' }}>Education</Divider>
          <h5>{resumeData.educationData.course}</h5>
          <p>{resumeData.educationData.college}|{resumeData.educationData.university}|{resumeData.educationData.year}</p>

          <Divider sx={{ fontSize: '20px', marginTop: '10px' }}>Experience</Divider>
          <h5>{resumeData.experience.jobRole}</h5>
          <p>{resumeData.experience.company}|{resumeData.experience.jobLocation}|{resumeData.experience.duration}</p>

          <Divider sx={{ fontSize: '20px', marginTop: '10px' }}>Skills</Divider>
          <div className='d-flex flex-wrap gap-3'>
            <button className='btn btn-primary'>HTML</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Preview
