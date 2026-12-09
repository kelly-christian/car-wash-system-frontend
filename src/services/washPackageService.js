import api from "../api/api";

 
 export const getAllWashPackages=()=>api.get("/wash-packages/all");
 export const createWashPackage=(data)=>api.post("/wash-packages/save",data);
 export const updateWashPackage=(id,data)=>api.put(`/wash-packages/update/${id}`,data);
 export const deleteWashPackage=(id)=>api.delete(`/wash-packages/delete/${id}`);