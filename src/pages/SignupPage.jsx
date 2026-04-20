
import React, { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button'
import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'


const SignupPage = () => {
  const[isLogin,setIsLogin]=useState(true);
  const[username,setUsername]=useState("");
  const[password,setPassword]=useState("");
  const[confirmPassword,setConfirmPassword]=useState("");
  const[errors,setErrors]=useState({});


  const nav=useNavigate();

 const logbutton=(e)=>{
  e.preventDefault();
  let error={};
  if(!username.trim())
  {
    error.username="username is required";
  }
  if(!password.trim())
  {
    error.password="password is required"
  }
  if(!isLogin){
    if(confirmPassword!==password){
      error.confirmPassword="password do not match"
    }
  
  
  }
  setErrors(error);
if(Object.keys(error).length===0){
 if(isLogin){
   if(username==="admin" && password==="admin123"){
    nav("/")
  }else{
    alert("Incorrect details")
  }
}else{
  alert("Registered");
  setIsLogin(true)
}
 }

 }

  return (
    <div className='w-screen h-screen flex justify-center items-center bg-moss'>
   
      <div className='h-[80%] w-[35%] bg-beige px-6 py-2 rounded-xl '>
        <p onClick={()=>alert("bye")} className='text-amber-700 flex justify-end'><X/></p>
        <h1 className='text-brown-900 text-2xl  text-center font-serif'>{isLogin?"Welcome !" :"Create Account"}</h1>
      <div  className='px-9 w-full h-fit flex flex-col gap-3 items-center mt-10'>
   <div className='flex flex-col gap-2'>
     <label className='w-20 text-lg text-slate-300'>Username</label>
      <input onChange={(e)=>setUsername(e.target.value)} className=' w-80 h-8 bg-slate-800 rounded-xl px-2 text-white' type="text" placeholder='enter your username '/>
      <p className='text-red-400 text-xs px-2'>{errors?errors.username:""}</p>
   </div>
    <div  className='flex flex-col gap-1'>
     <label className='w-20 text-lg text-slate-300'>Password</label> <input onChange={(e)=>setPassword(e.target.value)} className='w-80 h-8 bg-slate-800 rounded-xl px-2 text-white' type="password" placeholder='enter your password'/>
       <p className='text-amber-700  w-80 text-end text-sm'>{isLogin?"forgot password?":""}</p>
     <p className='text-red-400 text-xs px-2'>{errors?errors.password:""}</p>
      
   </div>{!isLogin&&(
     <div  className='flex flex-col gap-1  '>
     <label className='w-50 text-lg text-slate-300'>Confirm Password</label> <input onChange={(e)=>setConfirmPassword(e.target.value)} className='w-80 h-8 bg-slate-800 rounded-xl px-2 text-white' type="password" placeholder='enter your password'/>
     
     <p className='text-red-400 text-xs px-2'>{errors?errors.confirmPassword:""}</p>
      
   </div>
    
   )
    
   }
  
 
  <div className='flex mt-3 w-[98%]'>
 <button onClick={logbutton} className='hover:scale-105 w-full h-9 rounded-2xl bg-emerald-400 text-white'>
 {isLogin?"Login":"Sign up"}</button>
   
  </div>
<div className='flex flex-col items-center'>
    <p className='text-slate-300 text-xs'>{isLogin?"Don't have an account?":"Already have an account?"}</p>
  <p onClick={()=>setIsLogin(!isLogin)} className='underline text-cyan-400 cursor-pointer'>{isLogin?"Register Now":"Back to Login"}</p>
</div>
      </div>
      </div>
    </div>
    
  )
}

export default SignupPage
