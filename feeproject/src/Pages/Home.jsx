import { useNavigate } from "react-router-dom";

function Home(){
const navigate = useNavigate();
function handlerdashboard(){
    navigate("/")
}

return(

<>

        <h1 style={{textAlign:"center",color:"blue"}}>Home Page of Fee Collection Project...</h1>
        <img src="https://mir-s3-cdn-cf.behance.net/projects/404/8d3bb7151859165.Y3JvcCw0OTAwLDM4MzIsNTA5LDE5NA.jpg" alt="" style={{height:"500px",width:"100%"}}/>
        <button style={{backgroundColor:"black",marginTop:"5px"}} onClick={handlerdashboard}>Dashboard</button>        
</>


)

}

export default Home;