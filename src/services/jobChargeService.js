import api from "../api/api";

export const getAllJobCharges=()=>api.get("/job-charges/all");
export const createJobCharge=(data,id)=>api.post("/job-charges/save",data,{
    params:{
        washJobId:id
    }
});
export const deleteJobCharge=(id)=>api.delete(`/job-charges/delete/${id}`);
export const getCustomersChages=(plateNumber)=>api.get("/job-charges/customer/"+plateNumber);