import React,{createContext,useState,useEffect} from "react";
import axios from "axios";

 export const AuthContext=createContext();
 export const AuthProvider=({children})=>{
 const [user,setUser]=useState(null);
 const [token,setToken]=useState(localStorage.getItem("token"));
 //on reload , reestore user if token exist
 useEffect(()=>{
    const StoredUser=localStorage.getItem("user");
    if(StoredUser && token){
     setUser(JSON.parse(StoredUser));
    }
 },[token]);

 const login=(userData,authToken)=>{
    setUser(userData);
    setToken(authToken);
    localStorage.setItem("user",JSON.stringify(userData));
    localStorage.setItem("token",authToken);


    axios.defaults.headers.common['Authorization']=`Bearer ${authToken}`;

 };

const logout=()=>{
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    delete axios.defaults.headers.common["Authorization"];
};
 return (
    <div>
        <AuthContext.Provider value={{user,token,login,logout}}>
            {children}
        </AuthContext.Provider>
    </div>
 )
 };