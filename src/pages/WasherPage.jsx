import React, { useEffect, useState } from 'react'
import { createWasher, deleteWasher, getAllWashers, updateWasher } from '../services/washerService'
import { getAllWashBays } from '../services/washBayService';
import { getAllWashPackages } from '../services/washPackageService';
import { Link } from 'react-router';


function WasherPage() {
  const[washers,setWashers]=useState([]);
  const[washBays,setWashBays]=useState([]);
  const[washPackages,setWashPackages]=useState([]);
  const[fName,setFName]=useState("");
  const[lName,setLName]=useState("");
  const[phon,setPhon]=useState("");
  const[washBayId,setWashBayId]=useState("");
  const[washPackageIds,setWashPackageIds]=useState([]);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(true);
  const[message,setMessage]=useState("");
  const[editingWasherId,setEditingWasherId]=useState(null);

     async function getWashers(){
        try {
          const response=await getAllWashers();
          console.log("washers drom backend:",response.data);
          console.log(JSON.stringify(response.data,null,2));
          setWashers(response.data);
              
       } catch (error) {
          setError("can not reach the server please make sure server is running");
         }
       finally{
        setLoading(false);
       }  
      }
    
    async function getWashBays(){
      try {
        const response=await getAllWashBays();
         setWashBays(response.data);
              
       } catch (error) {
          setError("can not reach the server please make sure server is running");
         }
     finally{
        setLoading(false);
       }  
      }
    async function getWashPackages(){
       try {
        const response=await getAllWashPackages();
        setWashPackages(response.data);
              
       } catch (error) {
          setError("can not reach the server please make sure server is running");
         }
    finally{
        setLoading(false);
       }     
      }

   async function saveWasher(e){
      e.preventDefault();
      try {
        if(editingWasherId === null){
          const response=await createWasher({
          firstName:fName,
          lastName:lName,
          phone:phon},washBayId,washPackageIds);

          setMessage(response.data);
        }else{
          const response=await updateWasher(editingWasherId,{
            firstName:fName,
            lastName:lName,
            phone:phon  
          },washBayId,washPackageIds);

          setMessage(response.data);
          setEditingWasherId(null);
        }

          
          setFName("");
          setLName("");
          setPhon("");
          setWashBayId("");
          setWashPackageIds([]);
       await getWashers();
       
        
      } catch (error) {
        setMessage(error.response?.data?.message || error.response?.data || error.message);
      }
   }   

   function updateWashers(washer){
      setEditingWasherId(washer.id);
      setFName(washer.firstName);
      setLName(washer.lastName);
      setPhon(washer.phone);
      setWashBayId(washer.washBays?.id || "");
      setWashPackageIds(washer.washPackages?.map(packages=>packages.id) || []);

   }

   async function removeWasher(id){
    try {
      const response=await deleteWasher(id);
      setMessage(response.data);
      await getWashers();
      
    } catch (error) {
      setMessage(error.response?.data?.message || error.message);
    }
    
   }
     
   useEffect(()=>{
     getWashers();
     getWashBays();
     getWashPackages();

   },[]);

   if(loading){
    return <h1> loading</h1>
   }
  if(error){
    return <h2 style={{color:'red'}}>{error}</h2>
  }


  return (
    <div>
      <h1>Washers</h1>

      <form onSubmit={saveWasher}>
        <label>firstName:</label>
        <input type='text' 
        value={fName}
        required
        onChange={(e)=>setFName(e.target.value)}/><br/>

        <label>lastName:</label>
        <input type='text' 
        value={lName}
        required
        onChange={(e)=>setLName(e.target.value)}/><br/>

        <label>phone:</label>
        <input type='text' 
        value={phon}
        required
        onChange={(e)=>setPhon(e.target.value)}/><br/>

        <label>Wash Bay</label>
         <select value={washBayId}
                 required
                onChange={(e)=>setWashBayId(e.target.value)}>
                
                <option value="">select wash bay</option>

                {washBays.map(bay=>(
                 <option key={bay.id} value={bay.id}>
                  {bay.name}-{bay.bayNumber}
                 </option>
                ))}
         </select><br/>

         <label>Wash Packages</label>
          {washPackages.map(packages=>(
            <div key={packages.id}>
              <input type='checkbox'
                value={packages.id}
                checked={washPackageIds.includes(packages.id)}
                onChange={(e)=>{
                  if(e.target.checked){
                    setWashPackageIds([...washPackageIds,packages.id]);
                  }else{
                    setWashPackageIds(washPackageIds.filter(id=>id!==packages.id));
                  }
                }}
              />
              {packages.name}
            </div>
          ))}
        
            <button type='submit'>{editingWasherId === null ?
            "save" :"update" }</button>
            {
              editingWasherId !== null &&(<button 
                type='button'
                 onClick={()=>{
                  setEditingWasherId(null)
                  setFName("")
                  setLName("")  
                  setPhon("")
                  setWashBayId("")
                  setWashPackageIds([])
                 }}>
                cancel
              </button>)
            }
      </form>
      <p style={{color:'green'}}>{message}</p>

      <table border="1" cellPadding="10">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>FirstName</th>
                    <th>LastName</th>
                    <th>phone</th>
                    <th>Wash Bay</th>
                    <th>Wash Packages</th>
                    <th>Action</th>

                </tr>
            </thead>
            <tbody>
                {washers.map(washer=>(
                    <tr key={washer.id}>
                        <td>{washer.id}</td>
                        <td><Link to={"/washers/"+washer.id}>{washer.firstName}</Link></td>
                        <td>{washer.lastName}</td>
                        <td>{washer.phone}</td>
                        <td>{washer.washBays ?
                         washer.washBays.bayNumber :"-"}</td>

                        <td>{washer.washPackages?.map(packages=>packages.name).join(",") || "-"}</td>

                        <td>
                          <button onClick={()=>updateWashers(washer)}>Edit</button> <button onClick={()=>removeWasher(washer.id)}>Delete</button>
                        </td>

                        
                    </tr>
                ))}
            </tbody>
        </table>
      
    </div>
  )
}

export default WasherPage