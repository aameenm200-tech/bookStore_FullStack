import apiService from "../API/apiService";

// register api : called by Auth component when register button clicked

export const registerAPI = async(userData)=>{
    return await apiService("POST","/register",userData)
}

