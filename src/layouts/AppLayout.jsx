import { Outlet } from "react-router"
import Container from "../Components/layout/Container"
import Navbar from "../Components/global/Navbar"



const AppLayout = ({routes}) => {
  return (
    <>
    <Navbar routes={routes}/>
    <Container>
        <Outlet/>
    </Container>
    </>
  )
  
}

export default AppLayout