import Container from "../layout/Container"
import logo from "../../assets/images/logo.png"
import { NavLink } from "react-router"
import { useContext } from "react"
import AuthContext from "../../context/AuthContext"

const Navbar = ({routes}) => {

 const{logout} = useContext(AuthContext)


  return (
    <div className="bg-teal-600 text-white py-2">
        <Container>
            <div className="flex justify-between">
                <div className="p-2 gap-2">
                    <img className="w-9 " src={logo} alt="logo "/>
                </div>
                <div className="flex gap-2 items-center ">

                {
                    routes.map((route ,index)=>(
                    <NavLink key={index} className={({isActive})=>(
                    `font-bold py-1 text-md ${isActive ? "border-b-2 border-b-white" : ""}`
                    )} to={route.link}>{route.linkText}</NavLink>
                    
                    ))
                    
                }

                    <button onClick={logout} className="font-bold py-1 text-md">LOG OUT</button>

                
                </div>
            </div>
        </Container>

    </div>
  )
}

export default Navbar
