import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const login = async ()=>{
    try{
      const res = await axios.post("http://localhost:5000/auth/login",{email,password});
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");
    }catch(err){
      alert(err.response?.data);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="bg-white p-8 rounded-xl shadow w-80">
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        <input className="border p-2 w-full mb-3" placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
        <input className="border p-2 w-full mb-3" type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
        <button onClick={login} className="bg-blue-500 text-white w-full p-2 rounded">Login</button>
        <p className="mt-3 text-sm">No account? <Link to="/signup" className="text-blue-500">Signup</Link></p>
      </div>
    </div>
  );
}