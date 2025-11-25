import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { loginApi, registerApi } from '../services/Allapi'



function Auth({insideRegister}) {
  //state for holding user entering input values
  const [userDetails,setuserDetails]=useState({name:'',phone:'',email:'',paymentStatus:'',paymentId:''})
  
  //register function
  const registeruser=async()=>{
      const {name,phone,email}=userDetails
      if(name&&phone&&email){

        //calling register api for passing the details to server
        //passed the user info to register
        const reg_Response=await registerApi(userDetails)
        console.log(reg_Response);
      }
      else{
        toast.error('Enter all details to register')
      }
  }

  const loginuser=async()=>{
     
    const {phone,email}=userDetails
    if(phone&&email){
         
       const log_Response=await loginApi(userDetails) 

    }
    else{
      toast.error('Enter all details to log In')
    }

  }


  return (
    <>
    <div className='d-flex justify-content-evenly ' style={{marginTop:'100px'}}>
       
       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQpHLfk8OHoGjyZsYfYyEtDZZ3OSHP3xKgNhTgONyOxZ18G0wG_y6v__B_LZ3epkUkvUs&usqp=CAU" width={'600px'} alt="" />
       <div className=' border border-2 p-5 rounded-5' style={{width:'600px'}}>
        {insideRegister&&
           <input onChange={(e)=>setuserDetails({...userDetails,name:e.target.value})} className='mb-5 form-control p-3' type="text" placeholder='Enter your name' /> 
        }
         
         <input onChange={(e)=>setuserDetails({...userDetails,phone:e.target.value})} type="text" className='mb-5 form-control p-3' placeholder='Enter your phone number'/> 
         <input onChange={(e)=>setuserDetails({...userDetails,email:e.target.value})} type="text" className=' form-control p-3' placeholder='Enter your email '/> 
         {/* <input type="text" className='mb-3 form-control' placeholder=''/> */}
         {insideRegister?
          <div>
            <button onClick={registeruser} className='btn btn-primary mt-5 w-50 fs-5 fw-bold' style={{marginLeft:'120px'}}>Sign Up</button>
            <p className='mt-5 fs-5'>Already have an account? <Link to={'/login'}>LogIn</Link></p>
             
          </div>
          
          :
          <div>
             <button onClick={loginuser} className='btn btn-primary mt-5 w-50 fs-5 fw-bold' style={{marginLeft:'120px'}}>Log In</button>
             <p className='mt-5 fs-5'>Dont have an account? <Link to={'/register'}>SignUp</Link></p>
             
          </div>
         

         }
         
       </div>
      
    </div>

     
    </>
    
  )
}

export default Auth