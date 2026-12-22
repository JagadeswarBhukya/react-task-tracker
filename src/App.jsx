
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete React project", priority: "High", status: "In Progress" },
    { id: 2, title: "Learn Docker basics", priority: "Medium", status: "To Do" },
    { id: 3, title: "Create GitHub repository", priority: "High", status: "Completed" },
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [editingId, setEditingId] = useState(null);

  const addTask = () => {
    if (!title.trim()) return;

    if (editingId !== null) {
      setTasks(tasks.map(task =>
        task.id === editingId
          ? { ...task, title, priority }
          : task
      ));
      setEditingId(null);
    } else {
      setTasks([...tasks, {
        id: Date.now(),
        title,
        priority,
        status: "To Do"
      }]);
    }

    setTitle("");
    setPriority("Medium");
  };

  const editTask = (task) => {
    setTitle(task.title);
    setPriority(task.priority);
    setEditingId(task.id);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const changeStatus = (id, status) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const completed = tasks.filter(t => t.status === "Completed").length;
  const pending = tasks.filter(t => t.status === "To Do").length;
  const progress = tasks.filter(t => t.status === "In Progress").length;

  return (
    <div className="app">
      <header>
        <h1>My Task Tracker - Version 2</h1>
        <p>Manage your daily work efficiently</p>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>
        <div className="stat-card">
          <h3>To Do</h3>
          <h2>{pending}</h2>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>{progress}</h2>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <h2>{completed}</h2>
        </div>
      </section>

      <section className="task-form">
        <h2>{editingId !== null ? "Edit Task" : "Add New Task"}</h2>

        <input
          type="text"
          placeholder="Enter task name"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <select
          value={priority}
          onChange={e => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button onClick={addTask}>
          {editingId !== null ? "Update Task" : "Add Task"}
        </button>
      </section>

      <section className="task-list">
        <h2>My Tasks</h2>

        {tasks.length === 0 && <p>No tasks available.</p>}

        {tasks.map(task => (
          <div className="task-card" key={task.id}>
            <div>
              <h3>{task.title}</h3>
              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority} Priority
              </span>
            </div>

            <select
              value={task.status}
              onChange={e => changeStatus(task.id, e.target.value)}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <div className="actions">
              <button onClick={() => editTask(task)}>Edit</button>
              <button className="delete" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
