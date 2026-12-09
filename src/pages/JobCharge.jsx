import React from 'react'
import { createJobCharge, deleteJobCharge, getAllJobCharges } from '../services/jobChargeService'

function JobCharge(){
 async function getJobCharges(){
    const Response=await getAllJobCharges();
    }
  return (
    <div>JobCharge</div>
  )

}
export default JobCharge