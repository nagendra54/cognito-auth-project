import React,{useState} from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const navigate = useNavigate();

const login = async ()=>{

const res = await API.post("/login",{
email,
password
});

localStorage.setItem("token",res.data.tokens.AccessToken);

navigate("/home");

};

const googleLogin = ()=>{

window.location.href =
"https://YOUR_DOMAIN.auth.ap-south-1.amazoncognito.com/login?response_type=code&client_id=YOUR_CLIENT_ID&redirect_uri=http://localhost:3000";

};

return(

<div>

<h2>Login</h2>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
placeholder="Password"
type="password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button onClick={login}>
Login
</button>

<br/><br/>

<button onClick={()=>navigate("/forgot")}>
Forgot Password
</button>

<br/><br/>

<button onClick={googleLogin}>
Login with Google
</button>

</div>

);

}

export default Login;