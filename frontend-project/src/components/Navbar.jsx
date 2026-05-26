import {Link, useNavigate} from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

 const NavBar=()=>{
  const {user,logout}=useContext(AuthContext);
  const navigate=useNavigate();
  const handleLogout=()=>{
    logout();
    navigate("/");
  }
return (
    <center>
        <nav>
            {user? (
                <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/department">Department</Link>
                   <Link to="/employee">Employee</Link>
                <Link to="/allowance">Allowance</Link>
                   <Link to="/deduction">Deduction</Link>
                <Link to="/payment">Payment</Link>
                   <Link to="/reports">Reports</Link>
                <button onClick={handleLogout}>Logout</button>
            
                </>
            ):(
                <>
                 <Link to="/">Login</Link>
                <Link to="/register">Register</Link>
                </>
            )}
        </nav>
    </center>
);

} ;
export default  NavBar;