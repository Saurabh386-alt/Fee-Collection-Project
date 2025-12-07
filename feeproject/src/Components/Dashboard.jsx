import { useNavigate } from "react-router-dom";

function Dashboard(){
const navigate = useNavigate()

function handlerAnilfee(){
    navigate("/anilfee");
}
function handlerSunilfee(){
    navigate("/Sunilfee");
}
function handlerMukeshfee(){
    navigate("/Mukeshfee");
}
function handlerRavifee(){
    navigate("/Ravifee");
}
function handlerMaheshfee(){
    navigate("/Maheshfee");
}
function handlerhomepage(){
    navigate("/home")
}
function handleraboutuspage(){
    navigate("/about")
}
function handlerLogin(){
    navigate("/login")
}
function handlerSignUp(){
    navigate("/SignUp")
}
return(

<>
    <div className="dashboard">
                <h1>
                 <button onClick={handlerLogin} style={{backgroundColor:"black"}}>Login Page</button>   
                 <button onClick={handlerSignUp} style={{backgroundColor:"black"}}>Sign Up Page</button>   
                <button onClick={handlerhomepage} style={{backgroundColor:"black"}}>Home Page</button>
                <button onClick={handleraboutuspage} style={{backgroundColor:"black"}}>About Us Page</button>
                </h1>   
            <h1 style={{textAlign:"center",color:"indigo"}}>Fee Collection Project :-</h1>
        <table id="T1" border={0} cellPadding={15}>
                <thead>
                    <td>S.No.</td>
                    <td>Student Name</td>
                    <td style={{textAlign:"center"}}>Course Name</td>
                    <td style={{textAlign:"center"}}>Admission Date</td>
                    <td>Check Fee Button</td>
                </thead>
                <tbody>
                <tr>
                    <td>1.</td>
                    <td>Anil Gupta</td>
                    <td>Mern Stack Devlopment</td>
                    <td>01/10/2021</td>
                    <td><button onClick={handlerAnilfee}>Check Fee</button></td>
                </tr>
                <tr>
                    <td>2.</td>
                    <td>Sunil Kumar</td>
                    <td>Game Devlopment</td>
                    <td>10/10/2018</td>
                    <td><button onClick={handlerSunilfee}>Check Fee</button></td>
                </tr>
                <tr>
                    <td>3.</td>
                    <td>Mukesh Bharadwaj</td>
                    <td>App Devlopment</td>
                    <td>01/11/2015</td>
                    <td><button onClick={handlerMukeshfee}>Check Fee</button></td>
                </tr>
                <tr>
                    <td>4.</td>
                    <td>Ravi Sharma</td>
                    <td>Web Devlopment</td>
                    <td>11/01/2011</td>
                    <td><button onClick={handlerRavifee}>Check Fee</button></td>
                </tr>
                <tr>
                    <td>5.</td>
                    <td>Mahesh Agarwal</td>
                    <td>Python Devlopment</td>
                    <td>01/12/2010</td>
                    <td><button onClick={handlerMaheshfee}>Check Fee</button></td>
                </tr>
            </tbody>
        </table>
    </div>

</>


)



}

export default Dashboard;