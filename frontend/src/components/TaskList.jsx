 import {
  FaCalendarAlt,
  FaCheck,
  FaEdit,
  FaTrash,
  FaUndo,
} from "react-icons/fa";

import "../styles/TaskList.css";

function TaskList({
  tasks,
  deleteTask,
  setEditTask,
  toggleStatus,
}) {
  return (
    <div className="modern-task-list">

      {tasks.length === 0 ? (

        <div className="empty-task-state">

          <div className="empty-task-icon">
            ✓
          </div>

          <h3>No tasks yet</h3>

          <p>
            Create your first task above and
            start getting things done.
          </p>

        </div>

      ) : (

        <div className="task-items">

          {tasks.map((task) => {

            const completed =
              task.status === "Completed" ||
              task.completed === true;

            return (
              <article
                className={`modern-task-card ${
                  completed
                    ? "is-completed"
                    : ""
                }`}
                key={task._id}
              >

                <div className="task-check">

                  {completed ? (
                    <FaCheck />
                  ) : (
                    <span></span>
                  )}

                </div>

                <div className="task-main">

                  <div className="task-title-row">

                    <h3>
                      {task.title}
                    </h3>

                    <span
                      className={`task-status ${
                        completed
                          ? "status-completed"
                          : "status-pending"
                      }`}
                    >
                      {completed
                        ? "Completed"
                        : "Pending"}
                    </span>

                  </div>

                  <p className="task-description">
                    {task.description}
                  </p>

                  <div className="task-meta">

                    <span>
                      <FaCalendarAlt />

                      {task.dueDate
                        ? new Date(
                            task.dueDate
                          ).toLocaleDateString(
                            "en-GB"
                          )
                        : "No due date"}
                    </span>

                  </div>

                </div>

                <div className="task-actions">

                  <button
                    className="task-action edit"
                    onClick={() =>
                      setEditTask(task)
                    }
                    title="Edit task"
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="task-action delete"
                    onClick={() =>
                      deleteTask(task._id)
                    }
                    title="Delete task"
                  >
                    <FaTrash />
                  </button>

                  <button
                    className={`task-action ${
                      completed
                        ? "undo"
                        : "complete"
                    }`}
                    onClick={() =>
                      toggleStatus(task._id)
                    }
                    title={
                      completed
                        ? "Undo task"
                        : "Complete task"
                    }
                  >
                    {completed ? (
                      <FaUndo />
                    ) : (
                      <FaCheck />
                    )}
                  </button>

                </div>

              </article>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default TaskList;