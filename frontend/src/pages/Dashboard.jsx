 import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaListUl,
  FaPlus,
  FaTasks,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import API from "../services/api";
import TaskList from "../components/TaskList";
import AddTask from "../components/AddTask";

import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(
        response.data?.tasks ||
          response.data ||
          []
      );
    } catch (error) {
      console.error("Fetch Tasks Error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // =========================
  // UPDATE TASK
  // =========================

  const updateTask = async (updatedTask) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/tasks/${updatedTask._id}`,
        {
          title: updatedTask.title,
          description: updatedTask.description,
          dueDate: updatedTask.dueDate,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setEditTask(null);
      await fetchTasks();

      toast.success("Task updated successfully");
    } catch (error) {
      console.error("Update Task Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Task update failed"
      );
    }
  };

  // =========================
  // DELETE TASK
  // =========================

  const deleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/tasks/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      await fetchTasks();

      toast.success("Task deleted successfully");
    } catch (error) {
      console.error("Delete Task Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Task deletion failed"
      );
    }
  };

  // =========================
  // TOGGLE TASK STATUS
  // =========================

  const toggleStatus = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const selectedTask = tasks.find(
        (task) => task._id === id
      );

      if (!selectedTask) return;

      const newStatus =
        selectedTask.status === "Completed"
          ? "Pending"
          : "Completed";

      await API.put(
        `/tasks/${id}`,
        {
          status: newStatus,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await fetchTasks();

      toast.success(
        newStatus === "Completed"
          ? "Task completed 🎉"
          : "Task moved to pending"
      );
    } catch (error) {
      console.error(
        "Toggle Status Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Unable to update task"
      );
    }
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.success("Logged out successfully");

    navigate("/");
  };

  // =========================
  // STATISTICS
  // =========================

  const completedTasks = tasks.filter(
    (task) =>
      task.status === "Completed" ||
      task.completed === true
  ).length;

  const pendingTasks =
    tasks.length - completedTasks;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round(
          (completedTasks / tasks.length) * 100
        );

  const userName =
    user?.name || "Abhijeet";

  return (
    <div className="dashboard2026">

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside className="dashboard-sidebar">

        <div className="sidebar-brand">
          <div className="sidebar-logo">
            T
          </div>

          <div>
            <strong>Taskly</strong>
            <span>WORKSPACE</span>
          </div>
        </div>

        <div className="sidebar-menu">

          <p className="menu-label">
            WORKSPACE
          </p>

          <div className="menu-item active">
            <FaTasks />
            <span>Overview</span>
          </div>

          <div className="menu-item">
            <FaListUl />
            <span>My Tasks</span>

            <b>{tasks.length}</b>
          </div>

          <div className="menu-item">
            <FaCheckCircle />
            <span>Completed</span>

            <b>{completedTasks}</b>
          </div>

        </div>

        <div className="sidebar-bottom">

          <div className="sidebar-user">
            <div className="user-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{userName}</strong>

              <span>
                {user?.email || "Personal account"}
              </span>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </aside>

      {/* =========================
          MAIN AREA
      ========================= */}

      <main className="dashboard-content">

        {/* TOP BAR */}

        <header className="dashboard-topbar">

          <div>
            <span className="topbar-label">
              PERSONAL WORKSPACE
            </span>

            <h2>Overview</h2>
          </div>

          <div className="topbar-user">
            <FaUserCircle />

            <div>
              <strong>{userName}</strong>
              <span>Online</span>
            </div>
          </div>

        </header>

        {/* =========================
            WELCOME HERO
        ========================= */}

        <section className="welcome-section">

          <div>

            <div className="welcome-status">
              <span></span>
              YOUR PRODUCTIVITY HUB
            </div>

            <h1>
              Good morning,{" "}
              <strong>{userName}</strong> 👋
            </h1>

            <p>
              Here's your productivity overview.
              Stay focused and keep moving forward.
            </p>

          </div>

          <div className="progress-card">

            <div className="progress-info">

              <span>Daily progress</span>

              <strong>
                {progress}%
              </strong>

            </div>

            <div className="progress-bar">
              <div
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <small>
              {completedTasks} of {tasks.length}{" "}
              tasks completed
            </small>

          </div>

        </section>

        {/* =========================
            STAT CARDS
        ========================= */}

        <section className="stats-grid">

          <div className="premium-stat">

            <div className="stat-top">
              <span>Total tasks</span>

              <div className="stat-icon purple">
                <FaListUl />
              </div>
            </div>

            <strong>{tasks.length}</strong>

            <small>
              All your tasks
            </small>

          </div>

          <div className="premium-stat">

            <div className="stat-top">
              <span>Completed</span>

              <div className="stat-icon green">
                <FaCheckCircle />
              </div>
            </div>

            <strong>{completedTasks}</strong>

            <small>
              Successfully finished
            </small>

          </div>

          <div className="premium-stat">

            <div className="stat-top">
              <span>Pending</span>

              <div className="stat-icon orange">
                <FaClock />
              </div>
            </div>

            <strong>{pendingTasks}</strong>

            <small>
              Need your attention
            </small>

          </div>

        </section>

        {/* =========================
            ADD TASK
        ========================= */}

        <section className="workspace-card">

          <div className="workspace-header">

            <div>

              <span className="section-kicker">
                CREATE
              </span>

              <h2>
                {editTask
                  ? "Update your task"
                  : "Create a new task"}
              </h2>

              <p>
                Turn your next goal into an
                actionable task.
              </p>

            </div>

            <div className="header-action-icon">
              <FaPlus />
            </div>

          </div>

          <AddTask
            editTask={editTask}
            updateTask={updateTask}
            fetchTasks={fetchTasks}
          />

        </section>

        {/* =========================
            TASK LIST
        ========================= */}

        <section className="workspace-card task-workspace">

          <div className="workspace-header">

            <div>

              <span className="section-kicker">
                WORK MANAGEMENT
              </span>

              <h2>
                Your tasks
              </h2>

              <p>
                Stay on top of everything that
                needs to get done.
              </p>

            </div>

            <div className="task-total">
              {tasks.length}
              <span>
                {tasks.length === 1
                  ? "task"
                  : "tasks"}
              </span>
            </div>

          </div>

          <TaskList
            tasks={tasks}
            deleteTask={deleteTask}
            setEditTask={setEditTask}
            toggleStatus={toggleStatus}
          />

        </section>

      </main>

    </div>
  );
}

export default Dashboard;