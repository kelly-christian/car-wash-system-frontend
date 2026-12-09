import React from 'react'
import { createWashPackage, deleteWashPackage, getAllWashPackages, updateWashPackage } from '../services/washPackageService'

function WashPackage() {
     async function getWashPackages(){
            const response=await getAllWashPackages();
         }
  return (
    <div>WashPackage</div>
  )
}

export default WashPackage