import api from "../api/api";

export const getAllWashers=()=>api.get("/washers/all");
export const createWasher=(data,washBayId,washPackageIds)=>api.post("/washers/save",data,{
    params:{
        washBayId:washBayId,
        washPackageIds:washPackageIds
    }
});
export const updateWasher=(id,data,washBayId,washPackageIds)=>api.put(`/washers/update/${id}`,data,{
    params:{
        washBayId:washBayId,
        washPackageIds:washPackageIds
    }
});
export const deleteWasher=(id)=>api.delete(`/washers/delete/${id}`);
export const getOneWasher=(id)=>api.get(`/washers/${id}`);
export const addWashPackage=(id,chosenId)=>api.put("/washers/"+ id +"/wash-packages/"+ chosenId);
export const changeWashBay=(id,chosenNumber)=>api.patch("washers/"+id+"/wash-bay",null,{
    params:{
        bayNumber:chosenNumber
    }
})