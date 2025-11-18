import { createContext, useEffect, useState } from "react";
// import { doctors } from "../assets/assets_frontend/assets";
import axios from 'axios'
import {toast} from 'react-toastify'

export const AppContext = createContext();
export const AppContextProvider = (props)=>{
    const currencySymbol = '$'
    const backendURL = import.meta.env.VITE_BACKEND_URL;
    const[doctors,setDoctors] = useState([])
    const[userData,setUserData] = useState(false)
    const[token,setToken] = useState(localStorage.getItem('token')?localStorage.getItem('token'):false)

    const getDoctorsData = async()=>{
        try {
            const {data} = await axios.get(`${backendURL}/api/doctor/list`)
            if(data.success){
                setDoctors(data.doctors)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
            
        }
    }

    const loadUserProfileData = async(req,res)=>{
        try {
            const {data} = await axios.get(`${backendURL}/api/user/get-profile`,{headers:{token}})
          
            if(data.success){
                
                setUserData(data.userData)
                console.log(data.userData)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(()=>{
        getDoctorsData()
    },[])

    useEffect(()=>{
        if(token){
            loadUserProfileData()
        }else{
            setUserData(false)
        }
    },[token])
    const value =  {
        doctors,
        currencySymbol,
        backendURL,
        token,
        setToken,
        userData,setUserData,loadUserProfileData,getDoctorsData
    }
    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}