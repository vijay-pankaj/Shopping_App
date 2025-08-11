import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import Cart from "./Components/Cart";
import Favorite from "./Components/Favorite";
import Signup from "./Auth/Signup";
import Login from "./Auth/Login";
import "./App.css";
import BuyNow from "./Components/BuyNow";
import Contact from "./Components/Contact";

function App() {
  return (
    <>
      <Router>
        <div className="flex flex-col h-screen">
          <div>
            <Header/>
          </div>
          <div className="flex flex-1">
            <div>
              <Sidebar/>
            </div>
            <div className="flex-1 overflow-auto">
              <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/cart" element={<Cart/>} />
                <Route path="/favorite" element={<Favorite/>} />
                <Route path="/buy" element={<BuyNow/>} />
                <Route path="/signup" element={<Signup/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/contact" element={<Contact/>} />
              </Routes>
            </div>
          </div>
        </div>
      </Router>
    </>
  );
}

export default App;
