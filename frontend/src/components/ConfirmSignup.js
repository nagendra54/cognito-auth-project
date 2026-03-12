import React,{useState} from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ConfirmSignup(){

const [email,setEmail]=useState("");
const [code,setCode]=useState("");

const navigate = useNavigate();

const confirm = async ()=>{

await API.post("/confirm",{
email,
code
});

alert("Account verified");

navigate("/home");

};

return(

<div>

<h2>Enter OTP</h2>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="OTP"
onChange={(e)=>setCode(e.target.value)}
/>

<button onClick={confirm}>
Verify
</button>

</div>

);

}

export default ConfirmSignup;