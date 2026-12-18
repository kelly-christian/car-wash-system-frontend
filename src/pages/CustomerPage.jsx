import React, { useEffect, useState } from 'react'
import { createCustomer, deleteCustomer, getAllCustomers, getCustomerByLastName, updateCustomer } from '../services/customerService';
import { Link } from 'react-router';

function CustomerPage() {
    const[customers,setCustomers]=useState([]);
    const[message,setMessage]=useState("");
    const[editingId,setEditingId]=useState(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");
    const[searchLastName,setSearchLastName]=useState("");
    const[form,setForm]=useState({
      firstName:"",
      lastName:"",
      plateNumber:"",
      phone:"",
      carModel:""
    });

    function handleChange(e){
      setForm({
        ...form,
        [e.target.name]:e.target.value
      });
    }

    async function getCustomers(){
     try {
      const response=await getAllCustomers();
       setCustomers(response.data);
       setError("");
      
       } catch (error) {
          setError("Cannot reach the server...");
          }    

    finally{
      setLoading(false);
    }
  }

  async function saveCustomers(e){
     e.preventDefault();
     
      try{
         if(editingId === null){
           const response=await createCustomer({
             firstName:form.firstName,
             lastName:form.lastName,
             plateNumber:form.plateNumber,
             phone:form.phone,
             carModel:form.carModel

           });
           setMessage(response.data);
  
      } else{
           const response=await updateCustomer(editingId,{
             firstName:form.firstName,
             lastName:form.lastName,
             plateNumber:form.plateNumber,
             phone:form.phone,
             carModel:form.carModel

           });
           setMessage(response.data);
           
      }
        setEditingId(null);
        setForm({
                  firstName:"",
                  lastName:"",
                  plateNumber:"",
                  phone:"",
                  carModel:""

            });
        await getCustomers();

    }catch(error){
      setMessage(error.response?.data || error.message);
     }
  
   }
  
    function editCustomers(customer){
       setEditingId(customer.id);
       setForm({
         firstName:customer.firstName,
         lastName:customer.lastName,
         plateNumber:customer.plateNumber,
         phone:customer.phone,
         carModel:customer.carModel

       });
       setMessage("");
     }

    async function removeCustomer(id){
      try {
          const confirmDelete=window.confirm("Are sure you want to delete customer");
    
          if(confirmDelete){
            const response=await deleteCustomer(id);
            setMessage(response.data);
            await getCustomers();
     }
          
    } catch (error) {
          setMessage(error.response?.data || "data could not be deleted");
        }
    }

   async function searchCustomer(){
     if(searchLastName.trim() ===""){
      setMessage("please enter the last name to search");
      return;
     }
    try {
      const response=await getCustomerByLastName(searchLastName);
      setCustomers(response.data);
      setError("");
      setMessage("");
      
      
    } catch (error) {
      setMessage(error.response?.data.error || error.message);
    }
   }

    useEffect(()=>{
       getCustomers();
      },[]);  
          
    if(loading){
       return <h2>Loading...</h2>
    }
    
    if(error){
       return <h2 style={{color:'red'}}>{error}</h2>
     }
      
  
    
  return (
    <div><h1>Customers</h1>

       <form onSubmit={saveCustomers}>
        <label>firstName:</label> <input
        type='text'
        name='firstName' 
        value={form.firstName}
        onChange={handleChange} 
        required
        /><br/>

        <label>lastName:</label> <input 
        type='text'
        name='lastName' 
        value={form.lastName}
        onChange={handleChange} 
        required
        /><br/>

        <label>plateNumber:</label> <input 
        type='text'
        name='plateNumber' 
        value={form.plateNumber}
        onChange={handleChange} 
        required
        /><br/>

        <label>phone:</label> <input 
        type='text'
        name='phone' 
        value={form.phone}
        onChange={handleChange} 
        required
        /><br/>

        <label>carModel:</label> <input 
        type='text'
        name='carModel' 
        value={form.carModel}
        onChange={handleChange} 
        required
        
        /><br/>


        <button type='submit'>{editingId ===null ? " save" :"Update"}</button>
        {
            editingId !== null && (<button type='button'
            onClick={()=>{
                setEditingId(null);
                setForm({
                  firstName:"",
                  lastName:"",
                  plateNumber:"",
                  phone:"",
                  carModel:""

            });
                setMessage("");
            }}>
                cancel
            </button>)
        }
       </form>
        <p style={{color:'green'}}>{message}</p>

        <input type='text' 
        placeholder='Search by lastName'
        value={searchLastName}
        onChange={(e)=>setSearchLastName(e.target.value)}/><br/>
        <button  onClick={searchCustomer}>Search</button> <button 
        onClick={async ()=>{setSearchLastName(""); await getCustomers();}}>Show all</button>


     <table border="1">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>firstName</th>
                    <th>lastName</th>
                    <th>plateNumber</th>
                    <th>phone</th>
                    <th>carModel</th>
                    <th>History</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                  customers.length===0 ?(
                    <tr>
                      <td colSpan="7">No customer found</td>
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
                        <td>
                          <Link to={"/customers/"+customer.plateNumber+"/job-charges"}>History</Link>
                        </td>
                        <td>
                            <button onClick={()=>editCustomers(customer)}>Edit</button> <button onClick={()=>removeCustomer(customer.id)}>Delete</button>
                        </td>
                    </tr>
                )))}
            </tbody>
        </table>
    
    
    </div>
  )
  
}

export default CustomerPage