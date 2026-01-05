import React from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
import { Javascript } from '@mui/icons-material';
import { addResumeAPI } from '../services/allApi';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education details', 'Worl experience', 'Skills & Certificaations', 'Review & Submit'];

function StepperForm({ setResumeData, resumeData, setIsResumeAdded, setResumeId }) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [inputSkill, setinputSkill] = useState('')


  const skillSugesstionArray = ['HTML', 'CSS', 'Javascript', 'React', 'Node']
  //add skills
  const addskill = (inputSkill) => {  // function for onClick of button 
    console.log(inputSkill);

    if (!inputSkill) {
      ///alert('Please add a Skill')
      Swal.fire({
        title: "Please add a Skill",
        text: "That thing is still around?",
        icon: "question"
      });
    } else {
      if (resumeData.skills.includes(inputSkill)) { //if it in state
        alert(`${inputSkill}Already exit`)
      } else {
        setResumeData({ ...resumeData, skills: [...resumeData.skills, inputSkill] })
      }
    }
  }
  const handleDeleteSkill = (delskill) => { //create s function for deleting
    console.log(delskill);
    setResumeData({ ...resumeData, skills: resumeData.skills.filter(item => item != delskill) })
  }

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };


  const handleSubmit = async () => {
    const { name, jobTitle, location, email, phone, github, linkedin, portfolio } = resumeData.professionalData
    if (!name || !jobTitle || !location || !email || !phone || !github || !linkedin || !portfolio) {
      alert(`Fill the Data completely`)
    } else {
      try {
        const result = await addResumeAPI(resumeData)
        console.log(result)
        if (result.status == 201) {
          setResumeId(result.data.id)
          setIsResumeAdded(true)
          //alert(`Resume Added Successfully`)
          Swal.fire({
            title: "Resume Added Successfully",
            icon: "success",
          });
        } else {
          //alert(`Error in Adding Resume`)
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            footer: '<a href="#">Why do I have this issue?</a>'
          });
        }
      } catch (error) {
        console.log(error)
      }
    }


  }

  const renderStepArrayContent = (stepcount) => {
    switch (stepcount) {
      case 0: return (
        <div>
          <h1>Personal Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.professionalData.name} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, name: e.target.value } })} label="Full Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.jobTitle} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, jobTitle: e.target.value } })} label="Job Title" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.location} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, location: e.target.value } })} label="Location" variant="outlined" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h1>Contact Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.professionalData.email} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, email: e.target.value } })} label="Email" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.phone} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, phone: e.target.value } })} label="Phone Number" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.github} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, github: e.target.value } })} label="Github Profile Link" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.linkedin} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, linkedin: e.target.value } })} label="LinkedIn Profile Link" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.professionalData.portfolio} onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, portfolio: e.target.value } })} label="Portfolio Profile Link" variant="outlined" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h1>Education Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.educationData.course} onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, course: e.target.value } })} label="Course Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.educationData.college} onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, college: e.target.value } })} label="College Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.educationData.university} onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, university: e.target.value } })} label="University Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.educationData.year} onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, year: e.target.value } })} label="Year of Passout" variant="outlined" />
          </div>
        </div>
      )
      case 3: return (
        <div>
          <h1>Professionals Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField id="outlined-basic" value={resumeData.experience.jobRole} onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, jobRole: e.target.value } })} label="Job or Intership" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.experience.company} onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, company: e.target.value } })} label="Company Name" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.experience.jobLocation} onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, jobLocation: e.target.value } })} label="Location" variant="outlined" />
            <TextField id="outlined-basic" value={resumeData.experience.duration} onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, duration: e.target.value } })} label="Duration" variant="outlined" />
          </div>
        </div>
      )
      case 4: return (
        <div>
          <h3>Skills</h3>
          <div className='d-flex align-items-center justify-content-between px-3'>
            <TextField value={inputSkill} onChange={(e) => setinputSkill(e.target.value)} sx={{ width: '600px' }} id="outlined-basic" label="Enter Skills" variant="outlined" />
            <Button onClick={() => addskill(inputSkill)} variant='outlined' className='ms-2' >Add</Button>
          </div>

          <div>
            <h3>Suggestion</h3>
            <div className='d-flex flex-wrap gap-4 mt-3'>
              {skillSugesstionArray.map((skill) => (
                <Button onClick={() => addskill(skill)} variant='outlined'>{skill}</Button>
              ))}

            </div>
          </div>
          <div>
            <h3>Added Skills</h3>
            <div className='d-flex flex-wrap gap-4 mt-3'>
              {resumeData.skills.map((item) => (
                <span className='btn btn-primary me-3 mb-2'>{item}<button onClick={() => handleDeleteSkill(item)} className='btn btn-primary ms-2'>X</button></span>
              ))}

            </div>
          </div>
        </div>
      )
      case 5: return (
        <div className='d-flex row p-3'>
          <h1>Professional Summary</h1>
          <TextField multiline rows={5} onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })} id="outlined-basic" label="Write a short summary of Your Self" variant="outlined" />
        </div>
      )
    }
  }
  return (
    <div>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
              <Button onClick={handleSubmit}>Submit</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            {renderStepArrayContent(activeStep)}
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </div>
  )
}

export default StepperForm
