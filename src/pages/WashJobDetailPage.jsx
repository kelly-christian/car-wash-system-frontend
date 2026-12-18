import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router';
import { getOneWashJob } from '../services/washJobService';
import { toast } from 'sonner';
import { createJobCharge } from '../services/jobChargeService';

function WashJobDetailPage() {
    const[washJob,setWashJob]=useState(null);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");
    const{ id }=useParams();
    const[serviceName,setServiceName]=useState("");
    const[remarks,setRemarks]=useState("");
    const[amountRwf,setAmountRwf]=useState("");

    async function loadWashjJob(){
        try {
            const response=await getOneWashJob(id);
            setWashJob(response.data);
            
        } catch (error) {
            setError("Cannot reach the server")
        }

      finally{
        setLoading(false);
      }  
    }

   async function saveCharge(e){
    e.preventDefault();
    const charge={
        serviceName:serviceName,
            remarks:remarks,
            amountRwf:amountRwf
    }
      try {
         const response=await createJobCharge(charge,id)
         toast.success(response.data);
         setServiceName("");
         setRemarks("");
         setAmountRwf("");

      } catch (error) {
        toast.error(error.response?.data || "can not save job charge")
      }
   }

    useEffect(()=>{
        loadWashjJob();
    },[id])  

    if(!washJob){
        return <h1>Loading...</h1>
    }
    if(error){
        return <h1 style={{color:'red'}}>{error}</h1>
    }
 

  return (
    <div>
        <Link to={"/customers/"+washJob.customers?.plateNumber+"/job-charges"}>See all the job charges of this customer</Link>
        <h1>Wash Job Details</h1>
        <p>job Date:{washJob.jobDate}</p>
        <p>Customer:{washJob.customers?.firstName} {washJob.customers?.lastName}</p>
        <p>Washer:{washJob.washers?.firstName} {washJob.washers?.lastName}</p>
        <p>Status:{washJob.status}</p>

        {
          washJob.status==="FINISHED" ?(
            <form onSubmit={saveCharge}>
                <h1>Add Job Charge</h1>
                <label>serviceName</label>
                <input type='text' value={serviceName} 
                onChange={(e)=>setServiceName(e.target.value)} /><br/>

               <label>remarks</label>
                <input type='text' value={remarks} 
                onChange={(e)=>setRemarks(e.target.value)} /><br/> 

                <label>amountRwf</label>
                <input type='number' value={amountRwf} 
                onChange={(e)=>setAmountRwf(e.target.value)} /><br/>
                <button type='submit'>Save job charge</button>

            </form>
          )  :(<p style={{color:'red'}}>Job charges are only for FINISHED wash jobs</p>)

        }
    </div>
  )
}

export default WashJobDetailPage