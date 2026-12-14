import React, { useEffect, useState } from 'react'
import { getAllCustomers } from '../services/customerService';
import { getAllWashers } from '../services/washerService';
import { createWashJob } from '../services/washJobService';
import { toast } from 'sonner';
import { useNavigate } from 'react-router';

function WashJobFormPage() {
      const[customers,setCustomers]=useState([]);
      const[washers,setWashers]=useState([]);
      const[loading,setLoading]=useState(true);
      const[error,setError]=useState("");
      const[customerId,setCustomerId]=useState("");
      const[washerId,setWasherId]=useState("");
      const[jobDate,setJobDate]=useState("");
      const[vehicleType,setVehicleType]=useState("");
      const[message,setMessage]=useState("");
      const navigate=useNavigate();


      
    async function loadData(){
        try{
            const customersResponse=await getAllCustomers();
            setCustomers(customersResponse.data);
            const washersResponse=await getAllWashers();
            setWashers(washersResponse.data);
            
       
        }catch(error){
             setError("can not reach the server please make sure server is running");
       
         }
     finally{
          setLoading(false);
           }
      }

      async function saveWashJob(e){
        e.preventDefault();
        try {
                await createWashJob({
                jobDate:jobDate,
                vehicleType:vehicleType
              
            },customerId,washerId)
        navigate("/wash-jobs") 
        
        } catch (error) {
           setMessage(error.response?.data || "can not save the washJob");
        }
      }

   useEffect(()=>{
          loadData();
        },[]);  
            
     if(loading){
         return <h2>loading</h2>
       }
      
     if(error){
       return <h2 style={{color:'red'}}>{error}</h2>
      }   


  return (
    <div>
        <h1>WashJob FORM</h1>
      <form onSubmit={saveWashJob}>  
        <label>jobDate</label>
        <input type='date' required value={jobDate} onChange={(e)=>setJobDate(e.target.value)}/><br/>

        <label>vehicleType</label>
        <input type='text' required value={vehicleType} onChange={(e)=>setVehicleType(e.target.value)}/><br/>

        <label>Customer</label>
        <select value={customerId} required onChange={(e)=>setCustomerId(e.target.value)}> 
            <option value="">Select customer</option>
            {customers.map(customer=>(
                <option key={customer.id} value={customer.id}>
                    {customer.firstName} {customer.lastName}
                </option>
            ))}

        </select><br/>
        

       <label>Washer</label>
        <select value={washerId} required onChange={(e)=>setWasherId(e.target.value)}> 
            <option value="">Select washer</option>
            {washers.map(washer=>(
                <option key={washer.id} value={washer.id}>
                    {washer.firstName} {washer.lastName}
                </option>
            ))}

        </select><br/>
        <button type='submit'>save WashJob</button><br/>
        <p style={{color:'red'}}>{message}</p>

        </form>


    </div>
  )
}

export default WashJobFormPage