
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks") || "[]");
  });

  const [task, setTask] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task.trim()) return;

    if (editingId !== null) {
      setTasks(
        tasks.map((item) =>
          item.id === editingId
            ? { ...item, title: task.trim() }
            : item
        )
      );
      setEditingId(null);
    } else {
      const newTask = {
        id: Date.now(),
        title: task.trim(),
        completed: false
      };

      setTasks([...tasks, newTask]);
    }

    setTask("");
  };

  const handleEdit = (item) => {
    setTask(item.title);
    setEditingId(item.id);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));

    if (editingId === id) {
      setEditingId(null);
      setTask("");
    }
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app">
      <header className="header">
        <h1>To-Do List Application</h1>
        <p>Organize Your Daily Tasks Easily</p>
      </header>

      <main className="container">
        <div className="dashboard">
          <div>
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div>
            <h3>Pending</h3>
            <h2>{pendingCount}</h2>
          </div>

          <div>
            <h3>Completed</h3>
            <h2>{completedCount}</h2>
          </div>
        </div>

        <div className="card">
          <h2>{editingId !== null ? "Edit Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Enter your task..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              required
            />

            <button type="submit">
              {editingId !== null ? "Update Task" : "Add Task"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel"
                onClick={() => {
                  setEditingId(null);
                  setTask("");
                }}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>My Tasks</h2>

          {tasks.length === 0 ? (
            <p className="empty">No tasks added yet.</p>
          ) : (
            <div className="task-list">
              {tasks.map((item) => (
                <div className="task-item" key={item.id}>
                  <div className="task-info">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleComplete(item.id)}
                    />

                    <span className={item.completed ? "completed" : ""}>
                      {item.title}
                    </span>
                  </div>

                  <div>
                    <button
                      className="edit"
                      onClick={() => handleEdit(item)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
