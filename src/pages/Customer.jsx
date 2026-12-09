import React, { useState } from 'react'
import { createCustomer, deleteCustomer, getAllCustomers, updateCustomer } from '../services/customerService';

function Customer() {
    const[firstName,setFirstName]=useState("");
    const[lastName,setLastName]=useState("");
    const[plateNumber,setPlateNumber]=useState("");
    const[phone,setPhone]=useState("");
    const[carModel,setCarModel]=useState("");
    const[customers,setCustomers]=useState([]);

    async function getCustomers(){
        const response=await getAllCustomers();
        
        setCustomers(response.data);
    }
    
  return (
    <div><h1>Customers</h1></div>
  )
}

export default Customer