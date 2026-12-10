import React, { useEffect, useState } from 'react'
import { createWashPackage, deleteWashPackage, getAllWashPackages, updateWashPackage } from '../services/washPackageService'

function WashPackage() {
    const[washPackages,setWashPackages]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");
    const[packageName,setPackageName]=useState("");
    const[message,setMessage]=useState("");
    const[editingId,setEditingId]=useState(null);

     async function getWashPackages(){
         try{
            const response=await getAllWashPackages();
            setWashPackages(response.data);

         }catch(error){
            setError("can not reach the server please make sure server is running");

         }
         finally{
            setLoading(false);
         }
      }

      async function saveWashPackage(e){
        e.preventDefault();
        try{
          
            if(editingId === null){
                const response=await createWashPackage({name:packageName});
                setMessage(response.data);

           }
          else{
             const response=await updateWashPackage(editingId,{name:packageName});
             setMessage(response.data);
             setEditingId(null);
          }

          setPackageName("");
          await getWashPackages();
        }catch(error){
           setMessage(error.response?.data || error.message);
        }

      }

      function editWashPackage(packages){
        setEditingId(packages.id);
        setPackageName(packages.name);
        setMessage("");
      }

      async function removeWashPackage(id){
         const confirmDelete=window.confirm("Are sure you want do delete wash package");

         if(confirmDelete){
            const response=await deleteWashPackage(id);
            setMessage(response.data);
            getWashPackages();

         }
      }

      useEffect(()=>{
           getWashPackages();
      },[]);  
      
      if(loading){
        return <h2>loading</h2>
      }

      if(error){
        return <h2 style={{color:'red'}}>{error}</h2>
      }

  return (
    <div>
        <h1>Wash Packages</h1>
       <form onSubmit={saveWashPackage}>
        <label>package Name:</label> <input type='text' 
        onChange={(e)=>setPackageName(e.target.value)} 
        value={packageName} required/><br/>
        <button type='submit'>{editingId ===null ? " save" :"update"}</button>
        {
            editingId !== null && (<button type='button'
            onClick={()=>{
                setEditingId(null);
                setPackageName("");
                setMessage("");
            }}>
                cancel
            </button>)
        }
       </form>
        <p style={{color:'green'}}>{message}</p>

        <table border="1">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {washPackages.map(packages=>(
                    <tr key={packages.id}>
                        <td>{packages.id}</td>
                        <td>{packages.name}</td>
                        <td>
                            <button onClick={()=>editWashPackage(packages)}>Edit</button> <button onClick={()=>removeWashPackage(packages.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  )
}

export default WashPackage