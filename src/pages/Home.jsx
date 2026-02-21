import { Link } from "react-router"
import Container from "../Components/layout/Container"
import logo from "../assets/images/logo.png"


//children write in notes and how to insert images in react, realtive and absolute path
function Home() {
  return (
   <Container>
    <div className="h-screen flex flex-col items-center justify-center gap-6">
      <img className="w-24" src={logo} alt="smart attendance system"/>
      
      <h1 className="text-4x1 font-bold">Smart Attendance System</h1>
  
      <Link to="/sign-in" className="bg-teal-600 text-white px-5 py-2 rounded-full font-bold">Signin</Link>

    </div>
   </Container>
  )
}

export default Home