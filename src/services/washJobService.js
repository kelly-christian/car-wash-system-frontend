import api from "../api/api";

export const getAllWashJobs=()=>api.get("/wash-jobs/all");
export const createWashJob=(data,customerId,washerId)=>api.post("/wash-jobs/save",data,{
    params:{
        customerId:customerId,
        washerId:washerId
    }
});
export const updateWashJob=(id,data,customerId,washerId)=>api.put(`/wash-jobs/update/${id}`,data,{
    params:{
        customerId:customerId,
        washerId:washerId
    }
});
export const deleteWashJob=(id)=>api.delete(`/wash-jobs/delete/${id}`);
export const getJobsByStatus=(status)=>api.get("/wash-jobs/by-status",{
    params:{
        status:status
    }
})
export const updateStatus=(id,status)=>api.patch("/wash-jobs/"+id+"/status",null,{
    params:{
        newStatus:status
    }
})
export const getOneWashJob=(id)=>api.get("/wash-jobs/"+id);