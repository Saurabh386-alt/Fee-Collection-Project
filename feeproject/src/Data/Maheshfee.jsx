import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Maheshfee(){
const [message,setMessage] = useState();
const navigate = useNavigate()
function handlerhomepage(){
    navigate("/")
}    
function handlerSubmit1(){
   setMessage("Rs. 12500 Fee Dues...")
}
function handlerSubmit2(){
   setMessage("Rs. 10000 Fee Dues...")
}
function handlerSubmit3(){
   setMessage("Rs. 7500 Fee Dues...")
}
function handlerSubmit4(){
   setMessage("Rs. 5000 Fee Dues...")
}
function handlerSubmit5(){
   setMessage("Rs. 2500 Fee Dues...")
}
function handlerSubmit6(){
   setMessage(<p style={{color:"green"}}>No Fee Dues...</p>)
}

return(

<>
        <div className="feeMahesh">
            <h1 style={{textAlign:"center",color:"indigo"}}>Mahesh Agarwal Fee Deposit Summary :-</h1>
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
                        <td>01/12/2010</td>
                        <td>Python Devlopment</td>
                        <td>Rs.15000</td>
                        <td>Rs.2500</td>
                        <td>Rs.2500</td>
                        <td><button onClick={handlerSubmit1}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>2.</td>
                        <td>01/01/2011</td>
                        <td>Python Devlopment</td>
                        <td>Rs.15000</td>
                        <td>Rs.2500</td>
                        <td>Rs.5000</td>
                        <td><button onClick={handlerSubmit2}>Submit</button></td>
                     </tr>   
                     <tr>
                        <td>3.</td>
                        <td>01/02/2011</td>
                        <td>Python Devlopment</td>
                        <td>Rs.15000</td>
                        <td>Rs.2500</td>
                        <td>Rs.7500</td>
                        <td><button onClick={handlerSubmit3}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>4.</td>
                        <td>01/03/2011</td>
                        <td>Python Devlopment</td>
                        <td>Rs.15000</td>
                        <td>Rs.2500</td>
                        <td>Rs.10000</td>
                        <td><button onClick={handlerSubmit4}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>5.</td>
                        <td>01/04/2011</td>
                        <td>Python Devlopment</td>
                        <td>Rs.15000</td>
                        <td>Rs.2500</td>
                        <td>Rs.12500</td>
                        <td><button onClick={handlerSubmit5}>Submit</button></td>
                     </tr>
                     <tr>
                        <td>6.</td>
                        <td>01/05/2011</td>
                        <td>Python Devlopment</td>
                        <td>Rs.15000</td>
                        <td>Rs.2500</td>
                        <td>Rs.15000</td>
                        <td><button onClick={handlerSubmit6}>Submit</button></td>
                     </tr>
                </tbody>
            </table>
            {message && <p style={{color:"red",marginTop:"30px",marginLeft:"350px",fontSize:"20px"}}>{message}</p>}
            <button style={{backgroundColor:"black",color:"white",marginTop:"50px",marginLeft:"650px"}} onClick={handlerhomepage}>Dashboard</button>
        </div>
        

</>


)




}

export default Maheshfee;