import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../AuthContext";
import { TaskContext } from "../TaskContext";
import PriorityChart from "../components/PriorityChart";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { token, user, logout } = useContext(AuthContext);
  const { refreshTasks } = useContext(TaskContext);
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [priorityData, setPriorityData] = useState({
    low: 0,
    medium: 0,
    high: 0,
  });

  useEffect(() => {
    if (!token || !user?.id) return;

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    // 🔹 Fetch analytics
    axios
      .get(`http://127.0.0.1:8000/analytics/user/${user.id}`, { headers })
      .then((res) => setStats(res.data))
      .catch((err) => console.error("Analytics error:", err));

    // 🔹 Fetch tasks for chart
    axios
      .get("http://localhost:5000/api/tasks", { headers })
      .then((res) => {
        const counts = { low: 0, medium: 0, high: 0 };

        res.data.forEach((task) => {
          if (task.priority) {
            const p = task.priority.toLowerCase();
            if (counts[p] !== undefined) counts[p]++;
          }
        });

        setPriorityData(counts);
      })
      .catch((err) => console.error("Tasks error:", err));
  }, [token, user, refreshTasks]);

  if (!stats) {
    return <h2 style={{ padding: "2rem" }}>Loading dashboard...</h2>;
  }

  return (
    <div style={pageStyle}>
      {/* 🔹 HEADER */}
      <div style={headerStyle}>
        <h1>Dashboard</h1>

        <button
          style={logoutBtn}
          onClick={() => {
            logout();
            navigate("/login");
          }}
        >
          Logout
        </button>
      </div>

      {/* 🔹 STATS */}
      <div style={cardRow}>
        <StatCard title="Total Tasks" value={stats.total} />
        <StatCard title="Completed" value={stats.completed} />
        <StatCard
          title="Completion Rate"
          value={`${stats.completionRate}%`}
        />
      </div>

      {/* 🔹 VIEW TASKS */}
      <div style={{ marginTop: "2rem" }}>
        <button style={viewTasksBtn} onClick={() => navigate("/tasks")}>
          View Tasks →
        </button>
      </div>

      {/* 🔹 PRIORITY CHART */}
      <div style={{ marginTop: "3rem", maxWidth: "420px" }}>
        <PriorityChart data={priorityData} />
      </div>
    </div>
  );
}

/* ---------- COMPONENTS ---------- */

function StatCard({ title, value }) {
  return (
    <div style={cardStyle}>
      <h3>{title}</h3>
      <p style={valueStyle}>{value}</p>
    </div>
  );
}

/* ---------- STYLES ---------- */

const pageStyle = {
  padding: "2rem",
  minHeight: "100vh",
  background: "#f5f7fb",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "2rem",
};

const cardRow = {
  display: "flex",
  gap: "2rem",
  flexWrap: "wrap",
};

const cardStyle = {
  background: "#fff",
  padding: "1.6rem",
  borderRadius: "16px",
  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  minWidth: "220px",
};

const valueStyle = {
  fontSize: "1.9rem",
  fontWeight: "700",
  marginTop: "0.5rem",
};

const viewTasksBtn = {
  background: "linear-gradient(135deg, #4f46e5, #6366f1)",
  color: "#fff",
  padding: "12px 26px",
  border: "none",
  borderRadius: "12px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 10px 25px rgba(79,70,229,0.35)",
};

const logoutBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "10px 22px",
  borderRadius: "12px",
  fontSize: "15px",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 10px 25px rgba(239,68,68,0.35)",
};
