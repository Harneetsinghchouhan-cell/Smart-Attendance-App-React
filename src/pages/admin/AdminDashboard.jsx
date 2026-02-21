import { Link } from "react-router"


const AdminDashboard = () => {
  return (
    <div className="py-5">
      <div>
        <h3>Quick Link</h3>
        <div className="flex gap-3 items-center">
         <Link to="/admin/add-user" className="bg-teal-600 text-white 
         px-5 py-2 rounded-full font-bold">Add User</Link>
 
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard