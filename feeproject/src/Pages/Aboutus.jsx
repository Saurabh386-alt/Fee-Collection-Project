import { useNavigate } from "react-router-dom";

function Aboutus(){
const navigate = useNavigate();
function handlerdashboard(){
    navigate("/")
}

return(

<>

        <h1 style={{color:"green",textAlign:"center"}}>About Us Page of Fee Collection Project...</h1>
        <img style={{width:"100%",height:"500px"}} src="https://img.freepik.com/free-vector/landing-page-design-mocksite_23-2148156143.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
        
        <button style={{backgroundColor:"black",marginTop:"5px"}} onClick={handlerdashboard}>Dashboard</button>

</>


)


}

export default Aboutus;