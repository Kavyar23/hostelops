import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
const [msg, setMsg] = useState("");
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("");
  const [myComplaints, setMyComplaints] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // REGISTER
  const register = async () => {
    await axios.post("/api/register", form);
    setMsg("Registered successfully");
  };

  // LOGIN (FIXED PERFECTLY)
  const login = async () => {
  try {
    const res = await axios.post("/api/login", {
      email: form.email,
      password: form.password,
    });

    console.log("LOGIN RESPONSE:", res.data);   // 👈 add this

    setMsg("Login successful");
    setUser(res.data);

    const role = res.data.role.toLowerCase().trim();
    console.log("ROLE DETECTED:", role);  // 👈 add this

    if (role === "student") {
      setPage("student");
    } else if (role === "admin") {
      setPage("admin");
    }

  } catch (err) {
    setMsg("Invalid login");
  }
};

  return (
    <div className="container">

      {/* LOGIN PAGE */}
      {page === "login" && (
        <div className="card">
          <h1 style={{fontSize:"40px"}}>🏨</h1>
          <h2>Hostel Complaint System</h2>
          {msg && <p style={{color:"green", fontWeight:"bold"}}>{msg}</p>}
          <p style={{color:"#666"}}>Smart Maintenance & Complaint Management</p>

          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" placeholder="Password" onChange={handleChange} />

          <select name="role" onChange={handleChange}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>

          <button onClick={register}>Register as New User</button>
          <button onClick={login}>Login to Dashboard</button>

          <p style={{marginTop:"15px", fontSize:"12px", color:"gray"}}>
            DevOps Deployment Project | Docker + Nginx
          </p>
        </div>
      )}

      {/* STUDENT DASHBOARD */}
      {page === "student" && (
        <div className="card">
          <h2>Student Dashboard</h2>
{msg && <p style={{color:"green", fontWeight:"bold"}}>{msg}</p>}
          <input placeholder="Category"
            onChange={(e)=>setForm({...form,category:e.target.value})} />

          <input placeholder="Description"
            onChange={(e)=>setForm({...form,description:e.target.value})} />

          <select
            onChange={(e)=>setForm({...form,priority:e.target.value})}>
            <option value="">Select Priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button onClick={async ()=>{
            await axios.post("/api/complaint",{
              userId:user.userId,
              category:form.category,
              description:form.description,
              priority:form.priority
            });
            setMsg("Complaint Submitted");
          }}>
            Submit Complaint
          </button>

          <button onClick={async ()=>{
  const res = await axios.get(`/api/my-complaints/${user.userId}`);
  setMyComplaints(res.data);
}}>
  View Complaint Status
</button>
<div style={{marginTop:"15px"}}>
  {myComplaints.map((c)=>(
    <div key={c._id} style={{
      border:"1px solid gray",
      padding:"10px",
      margin:"10px",
      borderRadius:"8px"
    }}>
      <p><b>Category:</b> {c.category}</p>
      <p><b>Description:</b> {c.description}</p>
      <p><b>Priority:</b> {c.priority}</p>
      <p><b>Status:</b> {c.status}</p>
    </div>
  ))}
</div>
          <br/><br/>
          <button onClick={()=>setPage("login")}>Logout</button>
        </div>
      )}

      {/* ADMIN DASHBOARD */}
      {page === "admin" && (
        <div className="card">
          <h2>Admin Dashboard</h2>
{msg && <p style={{color:"green", fontWeight:"bold"}}>{msg}</p>}
          <button onClick={async ()=>{
            const res = await axios.get("/api/all-complaints");
            setComplaints(res.data);
          }}>
            Load All Complaints
          </button>

          <br/><br/>

          <input 
            placeholder="Filter by category or status"
            onChange={(e)=>setFilter(e.target.value.toLowerCase())}
          />

          <div style={{marginTop:"15px"}}>
            {complaints
              .filter(c =>
                c.category?.toLowerCase().includes(filter) ||
                c.status?.toLowerCase().includes(filter)
              )
              .map((c)=>(
              <div key={c._id} style={{
                border:"1px solid gray",
                padding:"10px",
                margin:"10px",
                borderRadius:"8px"
              }}>
                <p><b>Category:</b> {c.category}</p>
                <p><b>Description:</b> {c.description}</p>
                <p><b>Priority:</b> {c.priority}</p>
                <p><b>Status:</b> {c.status}</p>

                <select onChange={async(e)=>{
                  await axios.put(`/api/update-status/${c._id}`,{
                    status:e.target.value
                  });
                  setMsg("Status updated");
                }}>
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>
            ))}
          </div>

          <br/>
          <button onClick={()=>setPage("login")}>Logout</button>
        </div>
      )}

    </div>
  );
}

export default App;