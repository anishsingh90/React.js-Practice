import { useState } from "react";
import "./Home.css";
import TaskList from "./TaskList";

function Home() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  const handleAddTask = () => {
    const newTask = { title, description, priority, completed: false };
    setTasks([...tasks, newTask]);
    setTitle("");
    setDescription("");
    setPriority("Medium");
  };

  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const handleCompleteTask = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = true;

    // Move to completedTasks
    const completed = updatedTasks.splice(index, 1)[0];
    setTasks(updatedTasks);
    setCompletedTasks([...completedTasks, completed]);
  };

  return (
    <div className="home">
      <div className="home-content">
        <h1>TaskMaster</h1>
        <p>Organize your life, one task at a time</p>
        <h2>Add a New Task</h2>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button onClick={handleAddTask}>Add Task</button>

        {/* Active Tasks */}
        <TaskList
          tasks={tasks}
          onDelete={handleDeleteTask}
          onComplete={handleCompleteTask}
          title="To Do"
        />

        {/* Completed Tasks */}
        <TaskList
          tasks={completedTasks}
          onDelete={() => {}}
          onComplete={() => {}}
          title="Completed Tasks"
        />
      </div>
    </div>
  );
}

export default Home;
