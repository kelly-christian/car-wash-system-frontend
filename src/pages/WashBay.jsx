import React from 'react'
import { createWashBay, deleteWashBay, getAllWashBays, updateWashBay } from '../services/washBayService'

function WashBay() {
     async function getWashBays(){
        const response=await getAllWashBays();
     }
  return (
    <div>WashBay</div>
  )
}

export default WashBay