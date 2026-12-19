import apiService from "../API/apiService";

// register api : called by Auth component when register button clicked

export const registerAPI = async(userData)=>{
    return await apiService("POST","/register",userData)
}

// Login api : called by Auth component when Login button clicked

export const LoginAPI = async(userData)=>{
    return await apiService("POST","/login",userData)
}

// Login api : called by Auth component when Login button clicked

export const googleLoginAPI = async(userData)=>{
    return await apiService("POST","/google-login",userData)
}

// userEdit : called by edit component when update button clicked

export const userUpdateAPI = async(userId,userData)=>{
    return await apiService("PUT",`/user/${userId}`,userData)
}
