import { useContext } from "react";
import { UserContext } from "../App";
import { useNavigate } from "react-router-dom";
import "./style/style.css";

function Home(){
    const navigate=useNavigate();
    const {user,setUser}=useContext(UserContext);

    function finalorder(event){
        event.preventDefault();
    const data=new FormData(event.target);
    const senddata={
        userid:user.userid,
        cheeseandcorn:data.get("cheeseandcorn"),
        capsicum:data.get("capsicum"),
        margherita:data.get("margherita"),
        onion:data.get("onion"),
        address:user.address,
       totalamount:data.get("cheeseandcorn")*110+data.get("capsicum")*90+data.get("margherita")*130+data.get("onion")*105
    }
    setUser(senddata)
    navigate("/mycart")
        
        }

    if(user){

    return(
        <>
        <div className="fullpage">
        <div className="header"><h2>Welcome,{user.userid}</h2>
        <h2>Your order will be delivered to,{user.address}</h2><h3>Order id:{user.orderid}</h3></div>
        <form onSubmit={finalorder}>
            <div className="menu">
                <div className="card">
                    <img src="cheeseandcorn.jpg" alt="Avatar" className="icon" />
                    <div className="container-card">
                        <h3><b>Cheese and Corn</b></h3>
                        <h3><b>price: Rs.110</b></h3>
                        <input type="number" name="cheeseandcorn" min="0" defaultValue={0}/>
            </div>
            </div>
            <div className="card">
                    <img src="capsicum.jpg" alt="Avatar" className="icon" />
                    <div className="container-card">
                        <h3><b>Capsicum</b></h3>
                        <h3><b>price: Rs.90</b></h3>
                        <input type="number" name="capsicum" min="0" defaultValue={0}/>
            </div>
            </div>
            <div className="card">
                    <img src="margherita.jpg" alt="Avatar" className="icon" />
                    <div className="container-card">
                        <h3><b>Margherita</b></h3>
                        <h3><b>price: Rs.130</b></h3>
                        <input type="number" name="margherita" min="0" defaultValue={0}/>
            </div>
            </div>
            <div className="card">
                    <img src="onion.png" alt="Avatar" className="icon" />
                    <div className="container-card">
                        <h3><b>Onion</b></h3>
                        <h3><b>price: Rs.105</b></h3>
                        <input type="number" name="onion" min="0" defaultValue={0}/>
            </div>
            </div>

            
           <div className="container"> <button type="submit">Add Pizza</button></div></div>
           <a href="/">Go to Home page</a>
        </form>
        </div>
        
        </>
    )
}
else{
    return(
    <><h1>YOU ARE NOT LOGGED IN</h1></>)
}
}
export default Home;
