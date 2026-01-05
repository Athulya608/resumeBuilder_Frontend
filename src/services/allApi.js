import commonAPI from "./commonAPI"
import { serverURl } from "./serveURL"


export const addResumeAPI= async(reqBody)=>{
    return await commonAPI('POST',`${serverURl}/all-resumes`,reqBody)
}

//get a particular resume data
export const getAResumeAPI=async(id)=>{
    return await commonAPI("GET",`${serverURl}/all-resumes/${id}`) //path parameter - send data to the path
}

//update resume data
export const updateResumeAPI = async (id,reqBody)=>{
    return await commonAPI("PUT",`${serverURl}/all-resumes/${id}`,reqBody)
}


//get all resumes in history
export const getAllResumeAPI = async ()=>{
    return await commonAPI("GET",`${serverURl}/all-resumes`)
}

//delete a resume from history
export const deleteResumeAPI = async (id) => {
    return await commonAPI("DELETE" ,`${serverURl}/all-resumes/${id}`)
}
