import React from 'react'
import { createWashJob, deleteWashJob, getAllWashJobs, updateWashJob } from '../services/washJobService'

function WashJob() {
     async function getWashJobs(){
            const response=await getAllWashJobs();
         }
  return (
    <div>WashJob</div>
  )
}

export default WashJob