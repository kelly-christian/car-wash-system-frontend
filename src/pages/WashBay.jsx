import React, { useEffect, useState } from 'react'
import { createWashBay, deleteWashBay, getAllWashBays, getFreeWashBays, updateWashBay } from '../services/washBayService'

function WashBay() {
    const[washBays,setWashBays]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");
    const[bayName,setBayName]=useState("");
    const[baNumber,setBaNumber]=useState("");
    const[message,setMessage]=useState("");
    const[editingId,setEditingId]=useState(null);
     
    async function getWashBays(){
   
    try{
         const response=await getAllWashBays();
          setWashBays(response.data);
    
    }catch(error){
         setError("can not reach the server please make sure server is running");
    
     }
    finally{
     setLoading(false);
      } 
 }

  async function saveWashBay(e){
        e.preventDefault();
        try{
          
            if(editingId === null){
                const response=await createWashBay({
                    bayNumber:Number(baNumber),
                    name:bayName
                });
                setMessage(response.data);

           }
          else{
             const response=await updateWashBay(editingId,{
                bayNumber:Number(baNumber),
                name:bayName
             });

             setMessage(response.data);
             
          }
         setEditingId(null); 
          setBaNumber("");
          setBayName("");
          await getWashBays();
        }catch(error){
           setMessage(error.response?.data || error.message);
        }

      }
    function editWashBay(bays){
        setEditingId(bays.id);
        setBaNumber(bays.bayNumber);
        setBayName(bays.name);
        setMessage("");
      }

    async function removeWashBay(id){
         const confirmDelete=window.confirm("Are sure you want do delete wash bay");
      
          if(confirmDelete){
            try{
             const response=await deleteWashBay(id);
             setMessage(response.data);
             await getWashBays();
            }catch(error){
                setMessage(error.response?.data || error.message);
            }
               }
            }

    async function loadFreeWashBay(){
        try{
            setError(null);
            const response=await getFreeWashBays();
            setWashBays(response.data);

        }catch(error){
          setError(error.response?.data || "can not fetch free wash bay");
        }
    }        

    useEffect(()=>{
          getWashBays();
       },[]);  
       
    if(loading){
         return <h2>loading</h2>
       }
 
    if(error){
        return <h2 style={{color:'red'}}>{error}</h2>
       }
 

  return (
    <div>
        <h1>Wash Bay</h1>

        <form onSubmit={saveWashBay}>
        <label>bay Number:</label> <input type='number' 
        onChange={(e)=>setBaNumber(e.target.value)} 
        value={baNumber} required/><br/>

        <label>bay Name:</label> <input type='text' 
        onChange={(e)=>setBayName(e.target.value)} 
        value={bayName} required/><br/>

        <button type='submit'>{editingId ===null ? " save" :"update"}</button>
        {
            editingId !== null && (<button type='button'
            onClick={()=>{
                setEditingId(null);
                setBaNumber("");
                setBayName("");
                setMessage("");
            }}>
                cancel
            </button>)
        }
       </form>
        <p style={{color:'green'}}>{message}</p>

        <button onClick={getWashBays}>All wash bays</button> <button onClick={loadFreeWashBay}>Free wash bays</button>

       <table border="1">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Bay Number</th>
                    <th>Bay Name</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {washBays.map(bays=>(
                    <tr key={bays.id}>
                        <td>{bays.id}</td>
                        <td>{bays.bayNumber}</td>
                        <td>{bays.name}</td>
                        <td>
                            <button onClick={()=>editWashBay(bays)}>Edit</button> <button onClick={()=>removeWashBay(bays.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table> 

    </div>
  )
}

export default WashBay