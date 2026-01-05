import React, { useState } from 'react'
import { FaRegEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { getAResumeAPI, updateResumeAPI } from '../services/allApi';
import { duration } from '@mui/material';
import Swal from 'sweetalert2'
import { data } from 'react-router-dom';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 700,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: 'auto',
  maxHeight: '90vh'
};

function Edit({ resumeId ,setResumeData }) {
  const [editData, setEditData] = useState({})
  const [inputSkill, setinputSkill] = useState('')
  const skillSugesstionArray = ['HTML', 'CSS', 'Javascript', 'React', 'Node', 'Angular']

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true)
    getEditResumeData()
  };
  const handleClose = () => setOpen(false);

  console.log(resumeId)

  const getEditResumeData = async () => {  //create a function to pass to the server for 'Get' 
    try {
      const result = await getAResumeAPI(resumeId)
      console.log(result)
      setEditData(result.data)
    } catch (error) {
      console.log(error)
    }
  }
  console.log(editData)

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
        if (editData.skills.includes(inputSkill)) { //if it in state
          alert(`${inputSkill}Already exit`)
        } else {
          setEditData({ ...editData, skills: [...editData.skills, inputSkill] })
        }
      }
    }
  const handleDeleteSkill = (delskill) => {
    console.log(delskill);
    setEditData({ ...editData, skills:editData.skills.filter(item => item != delskill) })
  }

  //update resume
  const updateResume = async () => { //for calling the update api  
    try {
      const result = await updateResumeAPI(resumeId, editData)  //calling the update data in api
      console.log(result)
      if (result.status == 200) {
        setResumeData(result.data)
        handleClose()
      } else {
        //alert('Something went wrong')
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
          footer: '<a href="#">Why do I have this issue?</a>'
        });
      }
    }
    catch (error) {
      console.log(error)
    }
  }

  return (
    <div>
      <button onClick={handleOpen} className='btn btn-primary'><FaRegEdit /></button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Your Resume Data
          </Typography>
          <div>
            <div>
              <h1>Personal Details</h1>
              <div className='d-flex row p-3 gap-2'>
                <TextField value={editData?.professionalData?.name} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, name: e.target.value } })} id="outlined-basic" label="Full Name" variant="outlined" />
                <TextField value={editData?.professionalData?.jobTitle} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, jobTitle: e.target.value } })} id="outlined-basic" label="Job Title" variant="outlined" />
                <TextField value={editData?.professionalData?.location} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, location: e.target.value } })} id="outlined-basic" label="Location" variant="outlined" />
              </div>
            </div>
            <div>
              <h1>Contact Details</h1>
              <div className='d-flex row p-3 gap-2'>
                <TextField value={editData?.professionalData?.email} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, email: e.target.value } })} id="outlined-basic" label="Email" variant="outlined" />
                <TextField value={editData?.professionalData?.phone} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, phone: e.target.value } })} id="outlined-basic" label="Phone Number" variant="outlined" />
                <TextField value={editData?.professionalData?.github} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, github: e.target.value } })} id="outlined-basic" label="Github Profile Link" variant="outlined" />
                <TextField value={editData?.professionalData?.linkedin} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, linkedin: e.target.value } })} id="outlined-basic" label="LinkedIn Profile Link" variant="outlined" />
                <TextField value={editData?.professionalData?.portfolio} onChange={(e) => setEditData({ ...editData, professionalData: { ...editData.professionalData, portfolio: e.target.value } })} id="outlined-basic" label="Portfolio Profile Link" variant="outlined" />
              </div>
            </div>
            <div>
              <h1>Education Details</h1>
              <div className='d-flex row p-3 gap-2'>
                <TextField value={editData?.educationData?.course} onChange={(e) => setEditData({ ...editData, educationData: { ...editData.educationData, course: e.target.value } })} id="outlined-basic" label="Course Name" variant="outlined" />
                <TextField value={editData?.educationData?.college} onChange={(e) => setEditData({ ...editData, educationData: { ...editData.educationData, college: e.target.value } })} id="outlined-basic" label="College Name" variant="outlined" />
                <TextField value={editData?.educationData?.university} onChange={(e) => setEditData({ ...editData, educationData: { ...editData.educationData, university: e.target.value } })} id="outlined-basic" label="University Name" variant="outlined" />
                <TextField value={editData?.educationData?.year} onChange={(e) => setEditData({ ...editData, educationData: { ...editData.educationData, year: e.target.value } })} id="outlined-basic" label="Year of Passout" variant="outlined" />
              </div>
            </div>
            <div>
              <h1>Professionals Details</h1>
              <div className='d-flex row p-3 gap-2'>
                <TextField value={editData?.experience?.jobRole} onChange={(e) => setEditData({ ...editData, experience: { ...editData.experience, jobRole: e.target.value } })} id="outlined-basic" label="Job or Intership" variant="outlined" />
                <TextField value={editData?.experience?.company} onChange={(e) => setEditData({ ...editData, experience: { ...editData.experience, company: e.target.value } })} id="outlined-basic" label="Company Name" variant="outlined" />
                <TextField value={editData?.experience?.jobLocation} onChange={(e) => setEditData({ ...editData, experience: { ...editData.experience, jobLocation: e.target.value } })} id="outlined-basic" label="Location" variant="outlined" />
                <TextField value={editData?.experience?.duration} onChange={(e) => setEditData({ ...editData, experience: { ...editData.experience, duration: e.target.value } })} id="outlined-basic" label="Duration" variant="outlined" />
              </div>
            </div>
            <div>
              <h3>Skills</h3>
              <div className='d-flex align-items-center justify-content-between px-3'>
                <TextField value={inputSkill} onChange={(e) => setinputSkill(e.target.value)} sx={{ width: '600px' }} id="outlined-basic" label="Enter Skills" variant="outlined" />
                <Button onClick={() => addskill(inputSkill)} variant='outlined' className='ms-2' >Add</Button>
              </div>

              <div>
                <h3>Suggestion</h3>
                <div className='d-flex flex-wrap gap-4 mt-3'>
                  {skillSugesstionArray.map(item => (<Button onClick={() => addskill(item)} variant='outlined'>{item}</Button>))}
                </div>
              </div>
              <div>
                <h3>Added Skills</h3>
                <div className='d-flex flex-wrap gap-4 mt-3'>
                  {editData?.skills?.map(item => (<span className='btn btn-primary me-3 mb-2'>{item}<button onClick={()=> handleDeleteSkill(item)} className='btn btn-primary ms-2'>X</button></span>))}
                </div>
              </div>
            </div>
            <div className='d-flex row p-3'>
              <h1>Professional Summary</h1>
              <TextField multiline rows={5} onChange={(e) => setEditData({ ...editData, summary: e.target.value })} value={editData.summary} id="outlined-basic" label="Write a short summary of Your Self" variant="outlined" />
            </div>

            <div className='d-flex justify-content-end gap-3'>
              <button className='btn btn-warning'>Reset</button>
              <button className='btn btn-primary' onClick={updateResume} type='button'>Update</button>
            </div>

          </div>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit
