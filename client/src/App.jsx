import {Routes,Route,BrowserRouter}from 'react-router-dom';
import Login from './components/login.jsx';
import Home from './components/home.jsx';
import Admin from './components/admin.jsx';
import Adminlogin from './components/adminlogin.jsx';
import Mycart from './components/mycart.jsx';
import Createaccount from './components/createaccount.jsx';
import { useState,createContext } from 'react';

export const UserContext=createContext(null);


function App() {
  const [user,setUser]=useState(false);

  return (
    <>
    <BrowserRouter>
    <UserContext.Provider value={{user:user,setUser:setUser}}>
    <Routes>
      <Route path="/" element={<Login/>}>
      </Route>
      <Route path="/home" element={<Home/>}>
      </Route>
      <Route path="/admin" element={<Admin/>}>
      </Route>
      <Route path="/adminlogin" element={<Adminlogin/>}>
      </Route>
      <Route path="/mycart" element={<Mycart/>}>
      </Route>
      <Route path="/createaccount" element={<Createaccount/>}>
      </Route>
      <Route path="*" element={<h1>Sorry,The page does not exist.</h1>}>
      </Route>
      </Routes>
      </UserContext.Provider>
      </BrowserRouter>
     
    </>
  )
}

export default App
