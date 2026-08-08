import { useState, useEffect } from "react";
import API from "../api/api";
import TaskList from "../components/TaskList";
import AddTask from "../components/AddTask";
import Navbar from "../components/Navbar";
import "../styles/Dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  // Tasks State
  const [tasks, setTasks] = useState([]);

  // Search State
  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  // Edit State
  const [editTask, setEditTask] = useState(null);

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTasks(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

   // Delete Task
const deleteTask = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await API.delete(`/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // UI se task remove
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task._id !== id)
    );

    alert("Task Deleted Successfully ✅");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
        "Task Delete Failed"
    );
  }
};

 // Toggle Status
const toggleStatus = async (id) => {
  try {
    const token = localStorage.getItem("token");

    const task = tasks.find(
      (task) => task._id === id
    );

    if (!task) return;

    const newStatus =
      task.status === "Pending"
        ? "Completed"
        : "Pending";

    const response = await API.put(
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

    // Backend se updated task lekar UI update
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task._id === id
          ? response.data
          : task
      )
    );

  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
        "Status Update Failed"
    );
  }
};  

// Update Task
const updateTask = async (updatedTask) => {
  try {
    const token = localStorage.getItem("token");

    const response = await API.put(
      `/tasks/${updatedTask._id}`,
      {
        title: updatedTask.title,
        description: updatedTask.description,
        dueDate: updatedTask.dueDate,
        status: updatedTask.status,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task._id === updatedTask._id
          ? response.data
          : task
      )
    );

    setEditTask(null);

    alert("Task Updated Successfully ✅");
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
        "Task Update Failed"
    );
  }
};  

  return (
    <>
      <Navbar />

      <div className="dashboard">
        <h1>Dashboard</h1>

        <h2>Welcome, {user?.name} 👋</h2>

        <p>Email: {user?.email}</p>

        {/* Add / Update Task */}
        <AddTask
          addTask={addTask}
          editTask={editTask}
          updateTask={updateTask}
          fetchTasks={fetchTasks}
        />

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search Tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

       <div className="filter-buttons">
          <button onClick={() => setFilter("All")}>
           All
      </button>

       <button onClick={() => setFilter("Pending")}>
           Pending
        </button>

       <button onClick={() => setFilter("Completed")}>
           Completed
        </button>
        </div> 

        {/* Task List */}
      <TaskList
  tasks={tasks
    .filter((task) =>
      task.title
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .filter((task) =>
      filter === "All"
        ? true
        : task.status === filter
    )
  }
  deleteTask={deleteTask}
  setEditTask={setEditTask}
  toggleStatus={toggleStatus}
/>   
      </div>
    </>
  );
}

export default Dashboard;