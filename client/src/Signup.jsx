import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup(){
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const signup = async ()=>{
    try{
      await axios.post("http://localhost:5000/auth/signup",{name,email,password,role:"admin"});
      alert("Signup success");
      navigate("/");
    }catch(err){
      alert(err.response?.data);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500">
      <div className="bg-white p-8 rounded-xl shadow w-80">
        <h2 className="text-2xl font-bold mb-4">Signup</h2>
        <input className="border p-2 w-full mb-3" placeholder="Name" onChange={e=>setName(e.target.value)}/>
        <input className="border p-2 w-full mb-3" placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
        <input className="border p-2 w-full mb-3" type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
        <button onClick={signup} className="bg-purple-500 text-white w-full p-2 rounded">Signup</button>
        <p className="mt-3 text-sm">Already have account? <Link to="/" className="text-blue-500">Login</Link></p>
      </div>
    </div>
  );
}