import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../AuthContext";
import { TaskContext } from "../TaskContext";
import { useNavigate } from "react-router-dom";
import "../styles/tasks.css";

export default function Tasks() {
  const { token, logout } = useContext(AuthContext); // ✅ FIX
  const { triggerRefresh } = useContext(TaskContext);
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");
  const [status, setStatus] = useState("todo");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPriority, setEditPriority] = useState("low");
  const [editStatus, setEditStatus] = useState("todo");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  /* 🔹 Fetch Tasks */
  const fetchTasks = () => {
    axios
      .get("http://localhost:5000/api/tasks", { headers })
      .then((res) => setTasks(res.data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  /* ➕ Add Task */
  const addTask = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://localhost:5000/api/tasks",
      { title, priority, status },
      { headers }
    );

    triggerRefresh();
    setTitle("");
    setPriority("low");
    setStatus("todo");
    fetchTasks();
  };

  /* ✏ Start Edit */
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditPriority(task.priority);
    setEditStatus(task.status);
  };

  /* 💾 Save Edit */
  const saveEdit = async (id) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${id}`,
      {
        title: editTitle,
        priority: editPriority,
        status: editStatus,
      },
      { headers }
    );

    triggerRefresh();
    setEditingId(null);
    fetchTasks();
  };

  /* ❌ Delete Task */
  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    await axios.delete(
      `http://localhost:5000/api/tasks/${id}`,
      { headers }
    );

    triggerRefresh();
    fetchTasks();
  };

  return (
    <div className="tasks-container">
      {/* 🔹 HEADER */}
      <div className="tasks-header">
        <h1 className="tasks-title">Tasks</h1>

        {/* ✅ BUTTON GROUP */}
        <div className="header-actions">
          <button
            className="dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

          <button
            className="logout-btn"
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔹 CARD */}
      <div className="tasks-card">
        {/* 🔹 ADD FORM */}
        <form className="task-form" onSubmit={addTask}>
          <input
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="todo">Todo</option>
            <option value="completed">Completed</option>
          </select>

          <button type="submit">Add Task</button>
        </form>

        {/* 🔹 TASK LIST */}
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task._id} className="task-item">
              {editingId === task._id ? (
                <>
                  <div className="task-edit">
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />

                    <select
                      value={editPriority}
                      onChange={(e) => setEditPriority(e.target.value)}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>

                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                    >
                      <option value="todo">Todo</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="task-actions">
                    <button onClick={() => saveEdit(task._id)}>Save</button>
                    <button
                      className="danger"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="task-info">
                    <h4>{task.title}</h4>
                    <span>Status: {task.status}</span>
                  </div>

                  <div className="task-actions">
                    <span className={`badge ${task.priority}`}>
                      {task.priority}
                    </span>
                    <button onClick={() => startEdit(task)}>Edit</button>
                    <button
                      className="danger"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
