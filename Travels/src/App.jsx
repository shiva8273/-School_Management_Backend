import React, { useState } from "react";
import RegisterPage from "./Components/RegisterPage";
import LoginPage from "./Components/LoginPage";
import { Routes, Route, useNavigate } from "react-router-dom";
import BusList from "./Components/BusList";
import BusSeats from "./Components/BusSeats";
import UserBookings from "./Components/UserBookings";
import Wrapper from "./Components/wrapper";
import HomePage from "./Components/Home";
const App = () => {

  const [token, settoken] = useState(localStorage.getItem("token"));
  const [userId, setUserId] = useState(localStorage.getItem("userId"));

  console.log("token",token)
  console.log("userId",userId);

  const navigate = useNavigate()
  

  const handleLogin = (token, userId) => {
    console.log("------------")
    settoken(token)
    setUserId(userId)
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
  };

  const handleLogout = () => {
    settoken(null)
    setUserId(null)
    localStorage.removeItem("token")
    localStorage.removeItem("userId")
    navigate("/login")
    console.log("==========================")
    
  }
  return (
    <div>
      <Wrapper handleLogout = {handleLogout} token = {token}>
      <Routes>
        <Route path="" element={<HomePage />}></Route>
        <Route path="/register" element={<RegisterPage />}></Route>
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />}></Route>
        <Route path="/buslist" element={<BusList />}></Route>
        <Route path="/bus/:busid" element={<BusSeats token={token} />}></Route>
        <Route path="/my-bookings" element={<UserBookings token={token} userId={userId} />}></Route>
      </Routes>
      </Wrapper>
    </div>
  );
};

export default App;
