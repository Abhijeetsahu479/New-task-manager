import "../styles/TaskList.css";

function TaskList({
  tasks,
  deleteTask,
  setEditTask,
  toggleStatus,
}) { 
  return (
    <div className="task-list">
      <h2>Your Tasks</h2>

      {tasks.length === 0 ? (
        <p>No Tasks Available</p>
      ) : (
        tasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

          <p className="due-date">
              📅 Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString("en-GB")
                : "No Due Date"}
            </p>   

            <span
              className={
                task.status === "Completed"
                  ? "completed"
                  : "pending"
              }
            >
              {task.status}
            </span>

            <div className="task-buttons">
              <button
                className="edit-btn"
                onClick={() => setEditTask(task)}
              >
                Edit
              </button>

            <button
               className="delete-btn"
               onClick={() => deleteTask(task._id)}
           >
                  Delete
             </button>

             <button
                  className="complete-btn"
                 onClick={() => toggleStatus(task._id)}
            >
                      {task.status === "Pending"
                     ? "Complete"
                     : "Undo"}
               
            </button>  
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;  