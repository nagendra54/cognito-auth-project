import React from "react";
import { useNavigate } from "react-router-dom";

function Home(){

const navigate = useNavigate();

const logout = () => {
localStorage.clear();
navigate("/");
};

return(

<div>

<h1>Welcome To Home Dashboard 🎉</h1>

<button onClick={logout}>
Logout
</button>

</div>

);

}

export default Home;