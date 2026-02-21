import { Route, Routes } from "react-router"
import Home from "./src/pages/Home"
import About from "./src/pages/About"
import ContactUs from "./src/pages/ContactUs"
import PrivacyPolicy from "./src/pages/PrivacyPolicy"
import Signin from "./src/pages/Signin"
// import PageNotFound from "./src/pages/PageNotFound"
import AppLayout from "./src/layouts/AppLayout"
import AdminDashboard from "./src/pages/admin/AdminDashboard"
import StudentDashboard from "./src/pages/student/StudentDashboard"
import TeacherDashboard from "./src/pages/teacher/TeacherDashboard"
import AddUser from "./src/pages/admin/AddUser"
import { useContext, useEffect, useState } from "react"
import AuthContext from "./src/context/AuthContext"

const AppRouter = () => {
   
 const {user} = useContext(AuthContext)

   const adminRoutes =[
{link:"/admin",linkText:"Dashboard"},
{link:"/admin/teacher",linkText:"Teachers"},
{link:"/admin/students",linkText:"Students"},
{link:"/admin/classes",linkText:"Classes"},
{link:"/admin/account",linkText:user?.username},
   ]
   const teacherRoutes=[
    {link:"/teacher",linkText:"Dashboard"},
{link:"/teacher/generate-qr",linkText:"Generate QR"},
{link:"/teacher/classes",linkText:"Classes"},
{link:"/teacher/students",linkText:"Students"},
{link:"/teacher/account",linkText:user?.username},
   ]
   const studentRoutes=[
    {link:"/student",linkText:"Dashboard"},
{link:"/student/mark-attendence",linkText:"Mark Attandance"},
{link:"/student/my-attendence",linkText:"My Attendence"},
{link:"/student/account",linkText:user?.username},

   ]



  return (
    <>
    <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/about" element={<About/>}></Route>
        <Route path="/privacy-policy" element={<PrivacyPolicy/>}></Route>
        <Route path="/contact-us" element={<ContactUs/>}></Route>
        <Route path="/sign-in" element={<Signin/>}></Route>
        {/* <Route path="*" element={<PageNotFound/>}></Route>  */}
        
     </Routes>

   {/*  admin router   */}
    <Routes>
       <Route path="/admin" element={<AppLayout routes={adminRoutes}/>}>
          <Route index element={<AdminDashboard/>}></Route>
          <Route path="add-user" element={<AddUser/>}></Route>
      </Route>
    </Routes>

    {/*  student router   */}
    <Routes>
       <Route path="/student" element={<AppLayout routes={studentRoutes}/>}>
          <Route index element={<StudentDashboard/>}>

          </Route>
      </Route>
    </Routes>


    {/*  teacher router   */}
    <Routes>
       <Route path="/teacher" element={<AppLayout routes={teacherRoutes}/>}>
          <Route index element={<TeacherDashboard/>}>

          </Route>
      </Route>
    </Routes>

   
     
    </>
  )
}
//* jo defined url hai unn ke ilava agar kuch bhi chalye ge toh ye chle ga 

export default AppRouter


//child routes ke liye route ke andar route bna doo or To render child routes you need outlets components