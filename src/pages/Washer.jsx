import React from 'react'
import { createWasher, deleteWasher, getAllWashers, updateWasher } from '../services/washerService'


function Washer() {
     async function getWashers(){
            const response=await getAllWashers();
         }
  return (
    <div>Washer</div>
  )
}

export default Washer