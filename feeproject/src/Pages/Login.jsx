import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login(props){
const[data,setData] = useState({name:"",email:"",pass:""});
const[message,setMessage] = useState("");
 const navigate = useNavigate()
        
 function Dashboard(){
      navigate("/")  
 }       

 async function Loginthepage(e){
        e.preventDefault();

    try{
        const d = await axios.post("http://localhost:6500/login",data);
           console.log("Response:",d.data);
        if(d.data.success){
           setMessage("Login Successfully")
        alert("Login Successfully");
        navigate("/home");
        }
        else{
                setMessage("Login failed");
                alert("Login failed");
        }
    }    
    catch(error){
                console.error("Failed to Login",error)
        }
 }

return(

<>

        <h1 style={{textAlign:"center"}}>Login Page</h1>
        <form onSubmit={Loginthepage} className="Login"><br /><br /><br />
            Name :- <input type="text" value={data.name} onChange={(e)=>setData({...data,name:e.target.value})}/><br /><br />
            Email :- <input type="text" value={data.email} onChange={(e)=>setData({...data,email:e.target.value})}/><br /><br />
            Password :- <input type="password" value={data.pass} onChange={(e)=>setData({...data,pass:e.target.value})}/><br /><br />
            <button type="submit" id="b1">Login</button>
        </form>
        {message && <p style={{margin:"20px",textAlign:"center",color:"blue",fontSize:"20px"}}>{message}</p>}
<br />
        <button style={{backgroundColor:"brown",border:"4px solid black"}} onClick={Dashboard}>Dashboard</button>
</>


)



}


export default Login;