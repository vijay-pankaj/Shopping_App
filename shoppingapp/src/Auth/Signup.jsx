import React, { useState } from 'react'

const Signup = () => {
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const[phone,setPhone]=useState('');
  const[error,setError]=useState('');

const handleSubmit = (e) => {
  e.preventDefault();

  const userInfo = {
    name,
    email,
    password,
    phone,
  };

  localStorage.setItem('user', JSON.stringify(userInfo));
  const user = JSON.parse(localStorage.getItem('user'));
  console.log(user);
};



  return (
   <div className="h-screen bg-gray-700 flex justify-center items-center p-4">
  <div className=" w-full max-w-md rounded-xl shadow-xl p-8 border border-red-500">
    <h1 className="text-2xl font-bold  text-center">Create an Account</h1>
    <p className="text-gray-300 text-center text-sm mt-1">
      Please fill in the details below to sign up
    </p>

    <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Username"
        value={name}
        onChange={(e)=>setName(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="password"
        placeholder="Confirm Password"
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <input
        type="number"
        placeholder="Enter Contact Number"
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all duration-300 shadow-md"
      >
        Sign Up
      </button>
    </form>

    <p className="text-sm text-center text-gray-300 mt-4">
      Already have an account?{" "}
      <a href="/login" className="text-blue-500 hover:underline">
        Log in
      </a>
    </p>
  </div>
</div>

  )
}

export default Signup