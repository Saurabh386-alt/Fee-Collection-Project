import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Mukeshfee(){
const [message,setMessage] = useState();
const navigate = useNavigate()
function handlerhomepage(){
    navigate("/")
}    
function handlerSubmit1(){
   setMessage("Rs.40000 Fee Dues...")
}
function handlerSubmit2(){
   setMessage("Rs.30000 Fee Dues...")
}
function handlerSubmit3(){
   setMessage("Rs.20000 Fee Dues...")
}
function handlerSubmit4(){
   setMessage("Rs.10000 Fee Dues...")
}
function handlerSubmit5(){
   setMessage(<p style={{color:"green"}}>No Fee Dues...</p>)
}

return(

<>
        <div className="feeMukesh">
            <h1 style={{textAlign:"center",color:"indigo"}}>Mukesh Bharadwaj Fee Deposit Summary :-</h1>
            <table id="T2" border={0} cellPadding={15}>
                <thead>
                    <td>S.No.</td>
                    <td>Receipt Date</td>
                    <td>Course Name</td>
                    <td>Course Fee</td>
                    <td>Installment</td>
                    <td>Total Fee Deposite</td>
                    <td>Submit Button</td>
                </thead>
                <tbody>
                     <tr>
                        <td>1.</td>
                        <td>01/11/2015</td>
                        <td>App Devlopment</td>
                        <td>Rs.50000</td>
                        <td>Rs.10000</td>
                        <td>Rs.10000</td>
                        <td><button onClick={handlerSubmit1}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>2.</td>
                        <td>01/12/2015</td>
                        <td>App Devlopment</td>
                        <td>Rs.50000</td>
                        <td>Rs.10000</td>
                        <td>Rs.20000</td>
                        <td><button onClick={handlerSubmit2}>Submit</button></td>
                     </tr>   
                     <tr>
                        <td>3.</td>
                        <td>01/01/2016</td>
                        <td>App Devlopment</td>
                        <td>Rs.50000</td>
                        <td>Rs.10000</td>
                        <td>Rs.30000</td>
                        <td><button onClick={handlerSubmit3}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>4.</td>
                        <td>01/02/2016</td>
                        <td>App Devlopment</td>
                        <td>Rs.50000</td>
                        <td>Rs.10000</td>
                        <td>Rs.40000</td>
                        <td><button onClick={handlerSubmit4}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>5.</td>
                        <td>01/01/2016</td>
                        <td>App Devlopment</td>
                        <td>Rs.50000</td>
                        <td>Rs.10000</td>
                        <td>Rs.50000</td>
                        <td><button onClick={handlerSubmit5}>Submit</button></td>
                     </tr>
                </tbody>
            </table>
            {message && <p style={{color:"red",marginTop:"30px",marginLeft:"350px",fontSize:"20px"}}>{message}</p>}
            <button style={{backgroundColor:"black",color:"white",marginTop:"50px",marginLeft:"650px"}} onClick={handlerhomepage}>Dashboard</button>
        </div>
        

</>


)




}

export default Mukeshfee;