import React, { useEffect, useState } from 'react'
import { deleteResumeAPI, getAllResumeAPI } from '../services/allApi'
import { MdDelete } from "react-icons/md";



function History() {

  const [allResumes , setAllResumes ] = useState([])

  //to get from the server
  const getAllResumes = async () =>{
    try{
      const result = await getAllResumeAPI()
      console.log(result)
      if(result.status == 200){
        setAllResumes(result.data)
      }
    }
    catch(error){
      console.log(error)
    }
  }

  console.log(allResumes)

  const deleteAResume = async(id) => {
    try{
      const result = await deleteResumeAPI(id)
      console.log(result)
      getAllResumes()
    }catch(error){
      console.log(error)
    }
  }

  useEffect(() => { //to load the page 
    getAllResumes() //call the function
  },[])

  return (
    <>
    <div className="container">
        <div className="row mt-5">
          {
            allResumes?.length > 0 ?
              allResumes.map((resume, index) => (
                <div key={index} className="col-4">
                  <div className="card mb-3" style={{ width: "100%" }}>
                    <div className="card-header d-flex justify-content-between">
                      <h5>{resume.professionalData?.name}</h5>
                      <span
                        onClick={() =>deleteAResume(resume.id)}
                        className='fs-5 text-danger btn d-flex justify-content-center align-items-center'
                      >
                        <MdDelete />
                      </span>
                    </div>
                    <div className="card-body">
                      <h5 className='card-title'>{resume.professionalData?.jobTitle}</h5>
                      <p className='card-text'>{resume.summary}.</p>
                    </div>
                  </div>
                </div>
              ))
              :
              <p>No Resumes added</p>
          }
        </div>
      </div>
    </>
    
  )
}

export default History
