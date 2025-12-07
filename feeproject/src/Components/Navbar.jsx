import { Link } from "react-router-dom";

function Navbar(){

return(

<>

        <div className="navbar">
            <Link to="/">Dashboard</Link>
            <Link to="/anilfee">Anil Fee Summary</Link>
            <Link to="/Sunilfee">Sunil Fee Summary</Link>
            <Link to="/Mukeshfee">Sunil Fee Summary</Link>
            <Link to="/Ravifee">Sunil Fee Summary</Link>
            <Link to="/Maheshfee">Sunil Fee Summary</Link>
            <Link to="/home">Home Page</Link>
            <Link to="/about">About Us Page</Link>
            <Link to="/login">Login Page</Link>
            <Link to="/SignUp">Sign Up Page</Link>
        </div>

</>



)


}

export default Navbar;