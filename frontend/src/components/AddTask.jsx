import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import {
  FaCalendarAlt,
  FaAlignLeft,
  FaHeading,
  FaArrowRight,
} from "react-icons/fa";

import API from "../services/api";
import "../styles/AddTask.css";

function AddTask({
  editTask,
  updateTask,
  fetchTasks,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] =
    useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title || "");
      setDescription(editTask.description || "");
      setDueDate(editTask.dueDate || "");
    } else {
      setTitle("");
      setDescription("");
      setDueDate("");
    }
  }, [editTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !title.trim() ||
      !description.trim() ||
      !dueDate
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      if (editTask) {

        await updateTask({
          ...editTask,
          title: title.trim(),
          description: description.trim(),
          dueDate,
        });

      } else {

        const token =
          localStorage.getItem("token");

        await API.post(
          "/tasks",
          {
            title: title.trim(),
            description: description.trim(),
            dueDate,
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

        await fetchTasks();

        toast.success(
          "Task created successfully"
        );
      }

      setTitle("");
      setDescription("");
      setDueDate("");

    } catch (error) {

      console.error(
        "Task Error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Task operation failed"
      );
    }
  };

  return (
    <div className="modern-task-form">

      <form onSubmit={handleSubmit}>

        <div className="form-grid">

          {/* TITLE */}

          <div className="modern-field full">

            <label>
              Task title
            </label>

            <div className="modern-field-input">

              <FaHeading />

              <input
                type="text"
                placeholder="e.g. Complete project presentation"
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
              />

            </div>

          </div>

          {/* DESCRIPTION */}

          <div className="modern-field description-field">

            <label>
              Description
            </label>

            <div className="modern-textarea">

              <FaAlignLeft />

              <textarea
                placeholder="Add some details about this task..."
                rows="4"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

            </div>

          </div>

          {/* DATE */}

          <div className="modern-field date-field">

            <label>
              Due date
            </label>

            <div className="modern-field-input">

              <FaCalendarAlt />

              <input
                type="date"
                value={dueDate}
                onChange={(e) =>
                  setDueDate(e.target.value)
                }
              />

            </div>

          </div>

        </div>

        <div className="form-footer">

          <span>
            {editTask
              ? "Editing an existing task"
              : "Keep your next action clear and specific."}
          </span>

          <button
            type="submit"
            className="create-task-btn"
          >
            {editTask
              ? "Save changes"
              : "Create task"}

            <FaArrowRight />
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddTask; 