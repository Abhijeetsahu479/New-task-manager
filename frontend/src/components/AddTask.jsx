import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import API from "../api/api";
import "../styles/AddTask.css";

function AddTask({
  addTask,
  editTask,
  updateTask,
  fetchTasks,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Fill form when Edit button is clicked
  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
      setDueDate(editTask.dueDate || "");
    } else {
      setTitle("");
      setDescription("");
      setDueDate("");
    }
  }, [editTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      // Update Task
      if (editTask) {
        updateTask({
          ...editTask,
          title,
          description,
          dueDate,
        });

       toast.success("Task Updated Successfully");  
      } else {
        // Add Task
        const token = localStorage.getItem("token");

        await API.post(
          "/tasks",
          {
            title,
            description,
            dueDate,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        await fetchTasks();

        toast.success("Task Added Successfully"); 
      }

      // Reset Form
      setTitle("");
      setDescription("");
      setDueDate("");

    } catch (error) {
      console.error(error);

     toast.error(
  error.response?.data?.message ||
  "Task Not Added"
);  
    }
  };

  return (
    <div className="task-form">
      <h2>
        {editTask ? "Update Task" : "Add New Task"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Task Description"
          rows="4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        <button type="submit">
          {editTask ? "Update Task" : "Add Task"}
        </button>
      </form>
    </div>
  );
}

export default AddTask;