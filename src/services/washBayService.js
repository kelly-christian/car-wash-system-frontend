import api from "../api/api";

export const getAllWashBays=()=>api.get("/wash-bays/all");
export const createWashBay=(data)=>api.post("/wash-bays/save",data);
export const updateWashBay=(id,data)=>api.put(`/wash-bays/update/${id}`,data);
export const deleteWashBay=(id)=>api.delete(`/wash-bays/delete/${id}`);
export const getFreeWashBays=()=>api.get("/wash-bays/free");
export const changeWashBay = (id, chosenNumber) =>
    api.put('/washers/' + id + '/wash-bay', null, {
        params: { bayNumber: chosenNumber }
    });