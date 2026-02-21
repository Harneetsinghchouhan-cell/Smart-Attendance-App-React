import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";

const AuthContext = createContext()
export const AuthProvider =({children})=>{

  const navigate=useNavigate();
//User Signinn code 

const userSignin= async (formData)=>{
          const response= await fetch
          (`http://localhost:5001/users?email=${formData.email}&password=${formData.password}`,
            {method:"GET"})
            const user=await response.json();
            if(user.length>0)
           {
            localStorage.setItem("sasuser", JSON.stringify(user[0]))
            setUser(user[0])
              alert ("logged in successfully")
//role ke basis pai hamne data ko paticular dashboard pee redirect krr diya
// debugger
              if(user[0].role === "admin")
                {navigate("/admin")}
              else if (user[0].role === "teacher")
              {navigate("/teacher")}
              else if (user[0].role === "student")
              {navigate("/student")}

            }
            else
            {
            alert("email/password not valid")
            }
           
        }

//logout

const logout =()=>{
    localStorage.removeItem("sasuser")
    setUser(null)
    navigate("/sign-in")
}











      const [user,setUser]=useState(null)
   //useEffect()
   useEffect(() =>{
      const localUser =JSON.parse(localStorage.getItem("sasuser"));
      [setUser(localUser)]
   },[])

    return(

        <AuthContext.Provider value={{user,userSignin,
        logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext