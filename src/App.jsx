import { useState,useEffect } from 'react';
import './App.css';
import {  useDispatch } from "react-redux";
import authService from "./Appwrite/auth"
import { login,logout } from "./Store/authSlice";
import  Header from "./Components/Header/Header";
import  Footer  from "./Components/Footer/Footer";

const App = () => {
   const[loading,setLoading]=useState(true);
   const dispatch=useDispatch();
   useEffect(()=>{
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData){
        dispatch(login({userData}));
      }
      else{
        dispatch(logout());
   }
    }
  )
    .finally(()=>setLoading(false))
   },[])

  

  


  return !loading ? (
  <div className="min-h-screen flex flex-col justify-between bg-gray-400">
    <Header />
    <main className="flex-wrap-grow flex items-center justify-center">
      {/* <Outlet /> */}
      <h1>HELLO JIIII</h1>
    </main>
    <Footer />
  </div>
) : null;

}

export default App
