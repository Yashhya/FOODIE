import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import "./style/style.css";

function Login(){
    const navigate=useNavigate();
    const {user,setUser}=useContext(UserContext);
    const [k,updatek]=useState("")
    function getdata(event){
        event.preventDefault();
        const data=new FormData(event.target);
        const senddata={
            userid:data.get("userid"),
            password:data.get("password")
        }
        fetch("http://localhost:8000/checklogin",
            {method:"post",body:JSON.stringify(senddata),headers:{"content-type":"application/json"}})
            .then((res)=>res.json())
            .then((d)=>{
                if(d){
                    const result={userid:d.userid,address:d.address,orderid:"no order yet"}
                    setUser(result)
                    navigate("/home")
                }
                else{
                    updatek("Incorrect Id or Password")
                }
            })
            .catch((err)=>console.log(err));
    }
    return(

        <>
        <div className="fullpage">
        <div className="header"><h1><b>Food Ordering System</b></h1></div>
        <div className="container" >
            <div className="imgcontainer">
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" />
                <img src="foodie.png" alt="Avatar" className="avatarlogin" /><br/>
                <img src="chef.jpg" alt="Avatar" className="avatar" />
                
            </div>
            <form onSubmit={getdata}>
            <label htmlFor="userid"><b>Username:</b></label>
            <input type="text" name="userid" placeholder="Enter the username"/><br />
            <label htmlFor="password"><b>Password:</b></label>
            <input type="password" name="password" placeholder="Enter the password" />
            <button type="submit">Login</button>
        </form>
        <h3>{k}</h3>
        <a href="/createaccount">I do not have an Account</a><br/>
        <a href="/adminlogin">I am a Shopkeeper</a>
        </div></div>
        </>
    )
} 
export default Login;