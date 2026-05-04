import { useEffect, useState } from "react";
import axios from "axios";

export default function CreateTask(){

  const [title,setTitle] = useState("");
  const [users,setUsers] = useState([]);
  const [assignedTo,setAssignedTo] = useState("");
  const [dueDate,setDueDate] = useState("");

  useEffect(()=>{
    fetchUsers();
  },[]);

  const fetchUsers = async ()=>{
    const res = await axios.get("http://localhost:5000/auth/users");
    setUsers(res.data);
  };

  const createTask = async ()=>{
    await axios.post("http://localhost:5000/tasks",{
      title,
      assignedTo,
      dueDate
    });

    alert("Task Created");
    setTitle("");
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-6">

      <h2 className="text-xl font-bold mb-4">Create Task</h2>

      {/* Title */}
      <input
        className="border p-2 mr-2"
        placeholder="Task title"
        value={title}
        onChange={e=>setTitle(e.target.value)}
      />

      {/* Assign user */}
      <select
        className="border p-2 mr-2"
        onChange={e=>setAssignedTo(e.target.value)}
      >
        <option value="">Assign User</option>
        {users.map(u=>(
          <option key={u._id} value={u._id}>
            {u.name}
          </option>
        ))}
      </select>

      {/* ✅ 🔥 YAHAN DUE DATE ADD */}
      <input
        type="date"
        className="border p-2 mr-2"
        onChange={e=>setDueDate(e.target.value)}
      />

      <button
        onClick={createTask}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Create
      </button>

    </div>
  );
}