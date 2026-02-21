import { useContext, useState } from "react";
import Container from "../Components/layout/Container";
import { useNavigate } from "react-router";
import AuthContext from "../context/AuthContext";

// Add-user se copy paste kiya hai 
const Signin = () => {
  
  const {userSignin} = useContext(AuthContext)
     const [formData,setFormData] =useState(
     {
      email:"",password:""
     }
     );

   
    
        const inputHandler=(e)=>{
           const {value,name} =e.target;
           setFormData((prev)=>({
            ...prev,
            [name]: value
           }))
        }
    
        
    
      return (
        <>
        <Container>
        <div className="py-5">
            <h2  className="text-2xl font-bold mb-4 px-5">Sign in</h2>
            <div className="max-w-2xl mx-auto px-4 ">
               
    
                 <div className="mb-3">
                    <label className="block mb-3" >Email</label>
                    <input type="email" name="email" onChange={inputHandler} 
                    className="h-10 border-slate-300 bg-white outline-none p-2 text-slate-300 w-full" />
                </div>
    
                 <div className="mb-3">
                    <label className="block mb-3">Password</label>
                    <input type="password" name="password" onChange={inputHandler} 
                    className="h-10 border-slate-300 bg-white outline-none p-2 text-slate-300 w-full" />
                </div>
    
                 <div className="mb-3">
                   
    
                    <button onClick={()=> userSignin(formData)}>Add User</button>
                    
                   
                </div>
    
            </div>
        </div>
        </Container>
        </>
      )
  
}

export default Signin