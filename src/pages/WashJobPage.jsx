import React, { useEffect, useState } from 'react'
import { createWashJob, deleteWashJob, getAllWashJobs, getJobsByStatus, updateWashJob } from '../services/washJobService'
import { Link } from 'react-router';

function WashJobPage() {
     const[washJobs,setWashJobs]=useState([]);
     const[loading,setLoading]=useState(true);
     const[error,setError]=useState("");
     const[status,setStatus]=useState("ALL");

    //  const[packageName,setPackageName]=useState("");
    //  const[message,setMessage]=useState("");
    //  const[editingId,setEditingId]=useState(null);
     
  async function loadWashJobs(status){
   try{
    let response;
      if(status === "ALL")
       {
           response=await getAllWashJobs();
        
        }else{
            response=await getJobsByStatus(status)
        }
        setWashJobs(response.data);
    }catch(error){
          setError("can not reach the server please make sure server is running");
     
      }
   finally{
       setLoading(false);
       }
   }

   useEffect(()=>{
       loadWashJobs(status);
     },[status]);  
         
  if(loading){
      return <h2>loading</h2>
    }
   
  if(error){
    return <h2 style={{color:'red'}}>{error}</h2>
   }
   

  return (
    <div >
       <h1>Wash Job</h1>
        <Link to="/wash-jobs/new">+ New wash job </Link><br/>
      <label>filter by status</label>
      <select value={status} onChange={(e)=>setStatus(e.target.value)}>
        <option value="ALL">All statuses</option>
        <option value="BOOKED">BOOKED</option>
        <option value="IN_PROGRESS">IN-PROGRESS</option>
        <option value="FINISHED">FINISHED</option>
        <option value="CANCELED">CANCELED</option>
      </select>

     <table border="1" cellPadding="10">
        <thead>
              <tr>
                  <th>Job Date</th>
                  <th>Customer</th>
                  <th>Washer</th>
                  <th>Vehicle Type</th>
                  <th>Status</th>
                  
            </tr>
       </thead>
            <tbody>
                 {washJobs.map(e=>(
                   <tr key={e.id}>
                        <td><Link to={"/wash-jobs/"+e.id}>{e.jobDate}</Link></td>
                        <td>{e.customers?.firstName}</td>
                        <td>{e.washers?.firstName}</td>
                        <td>{e.vehicleType}</td>
                        <th><span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                 e.status === "BOOKED"
                                 ? "bg-orange-100 text-orange-700"
                                 : e.status === "IN_PROGRESS"
                                 ? "bg-blue-100 text-blue-700"
                                 : e.status === "FINISHED"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                                  
                                }`}>
                          
                              {e.status}
                          </span></th>
                           
                   </tr>
               ))}
            </tbody>
        </table>
    
    </div>
     
  )
}

export default WashJobPage