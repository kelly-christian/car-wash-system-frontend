import api from "../api/api";

export const getAllJobCharges=()=>api.get("/job-charges/all");
export const createJobCharge=(data,washJobId)=>api.post("/job-charges/save",data,{
    params:{
        washJobId:washJobId
    }
});
export const deleteJobCharge=(id)=>api.delete(`/job-charges/delete/${id}`);