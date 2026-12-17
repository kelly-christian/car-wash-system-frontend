import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { addWashPackage, changeWashBay, getOneWasher } from '../services/washerService';
import { getCustomerOfWasher } from '../services/customerService';
import { toast } from 'sonner';
import { getAllWashPackages } from '../services/washPackageService';
import { getFreeWashBays } from '../services/washBayService';

function WasherDetailPage() {
    const { id }=useParams();
    const[washer,setWasher]=useState(null);
    const[customers,setCustomers]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");
    const[chosenId,setChosenId]=useState("");
    const[washPackages,setWashPackages]=useState([]);
    const[chosenNumber,setChosenNumber]=useState("");
    const[freeBays,setFreeBays]=useState([]);

    async function loadData(){
      try {
        const washeResponse=await getOneWasher(id);
        setWasher(washeResponse.data);

        const custommerResponse=await getCustomerOfWasher(id);
        setCustomers(custommerResponse.data);

    }catch(error){
    
       setError(error.response?.data?.message || "Cannot reach the server" ); 
   }
   finally{
    setLoading(false);
   }

}

async function loadWashPackages(){
    try {
        const response=await getAllWashPackages();
        setWashPackages(response.data);
        
    } catch (error) {
        toast.error("could not load wash Packages");
    }
}

async function handleAddPackage(){
     
    if(!chosenId){
        toast.error("please select washPackage")
        return;
    }

    try {
        const response=await addWashPackage(id,chosenId)
        toast.success(response.data)

        setChosenId("");
        
    } catch (error) {
         toast.error(error.response?.data || "can not add package")
    }
     await loadData();
}

async function getFreeBays(){
    try {
        const response=await getFreeWashBays();
        setFreeBays(response.data);
        
    } catch (error) {
        toast.error("could not load free washBays");
    }
}

async function handleChangeWashBay(){
    if(!chosenNumber){
        toast.error("please select washBay");
        return;
    }

    try {
        const response=await changeWashBay(id,chosenNumber);
        toast.success(response.data);
        
    } catch (error) {
        toast.error(error.response?.data?.message ||  "can not add washbay");
    }
    loadData();
    getFreeBays();
    

}

    useEffect(()=>{
       loadData();
       loadWashPackages();
       getFreeBays();
    },[id]);

    if(loading){
        return <h2>Loading...</h2>
    }

    if(error){
         return <h2 style={{color:'red'}}>{error}</h2>
        
    }
    
  return (
    <div>
        <h2>Washer Detail</h2>
        <Link to="/washers">Back to washers</Link>
        <p>ID:{washer.id}</p>
        <p>firstName:{washer.firstName}</p>
        <p>lastName:{washer.lastName}</p>
        <p>phone:{washer.phone}</p>
        <p>washBay:{washer.washBays?.name}</p>
        <p>washPackages:{washer.washPackages?.map(packages=>packages.name).join(",")}</p>
        <label>Wash Packages:</label>
        <select value={chosenId}
                onChange={(e)=>setChosenId(e.target.value)}>

                    <option value="">select washPackege</option>

                {washPackages.map(packages=>(
                    <option key={packages.id} value={packages.id}>
                        {packages.name}
                    </option>
                ))}    

        </select><button onClick={handleAddPackage}>Add wash package</button><br/> 
        <label>Wash Bays:</label>
      <select value={chosenNumber}
                onChange={(e)=>setChosenNumber(e.target.value)}>

                    <option value="">select washBays</option>

                {freeBays.map(bays=>(
                    <option key={bays.id} value={bays.bayNumber}>
                        {bays.bayNumber}
                    </option>
                ))}    

        </select> <button onClick={handleChangeWashBay}>Change wash bay</button>

        

       <h2>Customers of this Washer</h2>

        <table border="1" cellPadding="10" cellSpacing="0">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>firstName</th>
                    <th>lastName</th>
                    <th>plateNumber</th>
                    <th>phone</th>
                    <th>carModel</th>
                </tr>
            </thead>
            <tbody>
                {
                  customers.length===0 ?(
                    <tr>
                      <td colSpan="6">no customer found</td>
                    </tr>
                  ):(
                
                customers.map(customer=>(
                    <tr key={customer.id}>
                        <td>{customer.id}</td>
                        <td>{customer.firstName}</td>
                        <td>{customer.lastName}</td>
                        <td>{customer.plateNumber}</td>
                        <td>{customer.phone}</td>
                        <td>{customer.carModel}</td>
                    
                    </tr>
                )))}
            </tbody>
        </table>

    </div>
  )

}

export default WasherDetailPage