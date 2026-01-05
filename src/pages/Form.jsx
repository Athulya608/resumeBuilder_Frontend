import React from 'react'
import StepperForm  from '../components/StepperForm'
import Preview  from '../components/Preview'
import { useState } from 'react'


function Form() {
  const [resumeData,setResumeData]=useState({
      professionalData:{
        name:'',
        jobTitle:'',
        location:'',
        email:'',
        phone:'',
        github:'',
        linkedin:'',
        portfolio:'',
      },
      educationData:{
        course:'',
        college:'',
        university:'',
        year:'',
      },
      experience:{
        jobRole:'',
        company:'',
        jobLocation:'',
        duration:'',
      },
      skills:[],
      summary:''
    })

    const[isResumeAdded,setIsResumeAdded]=useState(false)
    const[resumeId,setResumeId]=useState("")
    console.log(isResumeAdded)


  return (
    <>
    {
         isResumeAdded ? <div className='container-fluid'>
        <div className='row '>
          <div className='col-2'></div>

          <div className='col-8'>
            <Preview resumeId={resumeId} isResumeAdded={isResumeAdded}   resumeData={resumeData}   setResumeData={setResumeData} />
          </div>
          <div className="col-2"></div>
        </div>
      </div>
:
 <div className='container-fluid'>
        <div className='row mt-5'>
          <div className='col-6'>
            <StepperForm setResumeId={setResumeId} setResumeData={setResumeData} resumeData={resumeData} setIsResumeAdded = {setIsResumeAdded}/>
          </div>
          <div className='col-6'>
            <Preview resumeData={resumeData}/>
          </div>
        </div>
      </div>
    }
      
   
    </>
  )
}

export default Form
