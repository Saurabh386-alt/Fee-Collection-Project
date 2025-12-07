import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function SignUp(props){


const [data, setData] = useState("")

const[name,setName] = useState("")
const[email,setEmail] = useState("")
const[pass,setPass] = useState("")
const[message,setMessage] = useState("")

const api = "http://localhost:6500/"

async function getData(){
    const d = axios.get(api)
    console.log(d.data)
    setData(d.data)
}

async function Signature(e){
    e.preventDefault()
    const Sign = {name,email,pass}

    try{
        const d = await axios.post(api,Sign)
        console.log(d)
    if(d.data.success)
    {
        setMessage("Signed Up Successfully")
        alert("Signed Up Successfully")
        
    }    
    else
    {
        setMessage(d.data.message || "Signed Up Successfully , Well Done.")
        navigate("/login")
    }
    }
    catch(error){
        console.error("Error to Signup the Page",error);
    }

}

const navigate = useNavigate()    

function Dashboard(){
    navigate("/")
}

return(

<>

        <h1 style={{textAlign:"center"}}>Sign Up Page</h1>
        <div className="Signup"><br /><br /><br />
            Name :- <input type="text" value={name} onChange={(e)=>setName(e.target.value)} /><br /><br />
            Email :- <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/><br /><br />
            Password :- <input type="password" value={pass} onChange={(e)=>setPass(e.target.value)}/><br /><br />
            <button onClick={Signature} id="b1">Sign Up</button>
        </div>
<br />
        <button  style={{backgroundColor:"brown",border:"4px solid black"}} onClick={Dashboard}>Dashboard</button>
</>

)


}

export default SignUp;