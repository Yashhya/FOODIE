import { useState } from "react";
import "./style/style.css";

function Createaccount(){
    const[data,updatedata]=useState("");

    function register(event){
        event.preventDefault();
        const data=new FormData(event.target);
        const senddata={
            userid:data.get("userid"),
            password:data.get("password"),
            address:data.get("address"),
        }
        fetch("http://localhost:8000/createaccount",
            {method:"post",body:JSON.stringify(senddata),headers:{"content-type":"application/json"}})
            .then((res)=>res.json())
            .then((d)=> updatedata(d))
            .catch((err)=>console.log(err));
    }
    return(
        <>
        <div className="fullpage">
        <center className="header"><h1>JOIN US</h1></center>
        <div className="conatiner" >
            <div className="imgcontainer">
                <img src="createaccount.jpeg" alt="Avatar" className="avatar" />
            </div>
        <form onSubmit={register}>
            <label htmlFor="userid"><b>Enter your Email ID:</b></label>
            <input type="text" name="userid" placeholder="Enter ID"/><br />
            <label htmlFor="userid"><b>Enter Passowrd:-  </b></label>
            <input type="password" name="password" placeholder="Enter passsword"/><br />
            <label htmlFor="userid"><b>Enter the Delivery Address:</b> </label>
            <input type="text" name="address" placeholder="Enter the Address"/><br />
            <button type="submit">Register</button>
        </form>
        <h2>{data.Mesg}</h2>
        <a href="/">Go to Home page</a>
        </div>
        </div>
        </>
    )
}
export default Createaccount;