import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import "./style/style.css";

function Adminlogin(){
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
        fetch("http://localhost:8000/adminlogin",
            {method:"post",body:JSON.stringify(senddata),headers:{"content-type":"application/json"}})
            .then((res)=>res.json())
            .then((d)=>{
                if(d){
                    setUser(d)
                    navigate("/admin")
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
        <div className="header"><h1>Welcome Shopkeeper</h1></div>
        <div className="container">
        <div className="imgcontainer">
        <img src="shopkeeper.jpeg" alt="Avatar" className="avatar" />
        </div>
        <form onSubmit={getdata}>
            <label htmlFor="userid"><b>Shopkeeper ID:</b></label>
            <input type="text" name="userid" placeholder="Enter the admin userid"/><br />
            <label htmlFor="userid"><b>Password:</b></label>
            <input type="password" name="password" placeholder="Enter the admin password"/><br />
            <button type="submit">Login</button>
            <a href="/">Go to Home page</a>
        </form>
        <h3>{k}</h3>
        </div></div>
        </>
    )
}

export default Adminlogin;