import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { deleteJobCharge, getCustomersChages } from '../services/jobChargeService';
import { toast } from 'sonner';

function CustomerHistoryPage() {
    const {plateNumber}=useParams();
    const[jobCharge,setJobCharge]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");

async function loadCustomerCharges(){
    try {
        const response=await getCustomersChages(plateNumber);
        setJobCharge(response.data);
        
    } catch (error) {
        setError("Cannot reach the server...");
    }
    finally{
        setLoading(false);
    }
}

  async function removeJobCharge(id){
    const confirmDelete=window.confirm("Are you sure you want to delete a Job Charge");
    if(!confirmDelete){
        return;
    }

    try {
        const response=await deleteJobCharge(id);
        toast.success(response.data);
        await loadCustomerCharges();
        
    } catch (error) {
       toast.error(error.response?.data || "can not delete a job charge") 
    }
  }

  useEffect(()=>{
    loadCustomerCharges();
  },[plateNumber]);

  if(loading){
    return <h1>Loading...</h1>
  }
  if(error){
    return <h1>{error}</h1>
  }

  return (
    <div>
        <h1>Customer History</h1>

      <table border="1" cellPadding="10" cellSpacing='0'>
            <thead>
                <tr>
                    <th>chargedDate</th>
                    <th>serviceName</th>
                    <th>remarks</th>
                    <th>amountRwf</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                { jobCharge.length!==0 ?(
                   jobCharge.map(job=>(
                    <tr key={job.id}>
                        <td>{job.chargedDate}</td>
                        <td>{job.serviceName}</td>
                        <td>{job.remarks}</td>
                        <td>{job.amountRwf}</td>
                        <td>
                            <button onClick={()=>removeJobCharge(job.id)}>Delete</button>
                        </td>
                    </tr>
                ))):(<tr><td colSpan="5">No job charge yet</td></tr>)}
            </tbody>
        </table>  
    
    </div>
  )
}

export default CustomerHistoryPage