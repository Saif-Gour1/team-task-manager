import { useEffect, useState } from "react";
import axios from "axios";

export default function Home(){

  const [tasks,setTasks] = useState([]);
  const [users,setUsers] = useState([]);

  const [title,setTitle] = useState("");
  const [assignedTo,setAssignedTo] = useState("");
  const [dueDate,setDueDate] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(()=>{
    fetchTasks();
    fetchUsers();
  },[]);

  const fetchTasks = async ()=>{
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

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

    setTitle("");
    fetchTasks();
  };

  const completeTask = async (id)=>{
    await axios.put(`http://localhost:5000/tasks/${id}`,{
      status:"completed"
    });
    fetchTasks();
  };

  const overdue = tasks.filter(t =>
    t.dueDate && new Date(t.dueDate) < new Date() && t.status !== "completed"
  ).length;

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* ✅ Dashboard cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-500 text-white p-4 rounded">
          Total: {tasks.length}
        </div>

        <div className="bg-green-500 text-white p-4 rounded">
          Done: {tasks.filter(t=>t.status==="completed").length}
        </div>

        <div className="bg-yellow-500 text-white p-4 rounded">
          Pending: {tasks.filter(t=>t.status==="pending").length}
        </div>

        <div className="bg-red-500 text-white p-4 rounded">
          Overdue: {overdue}
        </div>
      </div>

      {user?.role === "admin" && (
        <div className="bg-white p-4 mb-6 rounded shadow">

          <h2 className="font-bold mb-3">Create Task</h2>

          <input
            className="border p-2 mr-2"
            placeholder="Task title"
            value={title}
            onChange={e=>setTitle(e.target.value)}
          />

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
      )}

      {tasks.map(t=>(
        <div key={t._id} className="bg-white p-4 mb-3 rounded shadow flex justify-between">
          
          <div>
            <h3 className="font-bold">{t.title}</h3>
            <p>Status: {t.status}</p>
            <p>User: {t.assignedTo?.name}</p>
            <p>Due: {t.dueDate?.slice(0,10)}</p>
          </div>

          {t.status !== "completed" && (
            <button
              onClick={()=>completeTask(t._id)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Done
            </button>
          )}
        </div>
      ))}

    </div>
  );
}