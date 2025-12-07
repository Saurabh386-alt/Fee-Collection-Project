import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AnilFee(){
const [message,setMessage] = useState("");
const navigate = useNavigate()
function handlerhomepage(){
    navigate("/")
}    
function handlerSubmit1(){
setMessage("Rs. 20000 Fee Dues...")
}
function handlerSubmit2(){
setMessage("Rs. 10000 Fee Dues...")
}
function handlerSubmit3(){
    setMessage(<p style={{color:"green"}}>No Fee Dues...</p>)
}
return(

<>
        <div className="feeAnil">
            <h1 style={{textAlign:"center",color:"indigo"}}>Anil Gupta Fee Deposit Summary :-</h1>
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
                        <td>01/10/2021</td>
                        <td>Mern Stack Devlopment</td>
                        <td>Rs.30000</td>
                        <td>Rs.10000</td>
                        <td>Rs.10000</td>
                        <td><button onClick={handlerSubmit1}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>2.</td>
                        <td>01/11/2021</td>
                        <td>Mern Stack Devlopment</td>
                        <td>Rs.30000</td>
                        <td>Rs.10000</td>
                        <td>Rs.20000</td>
                        <td><button onClick={handlerSubmit2}>Submit</button></td>
                     </tr>   
                     <tr>
                        <td>3.</td>
                        <td>01/12/2021</td>
                        <td>Mern Stack Devlopment</td>
                        <td>Rs.30000</td>
                        <td>Rs.10000</td>
                        <td>Rs.30000</td>
                        <td><button onClick={handlerSubmit3}>Submit</button></td>
                     </tr>
                </tbody>
            </table>
            {message && <p style={{color:"red",marginTop:"30px",marginLeft:"350px",fontSize:"20px"}}>{message}</p>}
            <button style={{backgroundColor:"black",color:"white",marginTop:"50px",marginLeft:"650px"}} onClick={handlerhomepage}>Dashboard</button>
        </div>
        

</>


)




}

export default AnilFee;