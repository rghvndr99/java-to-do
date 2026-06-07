import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8081/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTitle, setEditingTitle] = useState('');

  const fetchTasks = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    setTasks(data);
  };

  // 1. Fetch all tasks from Spring Boot when page loads
  useEffect(() => {
    let isActive = true;

    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => {
        if (isActive) {
          setTasks(data);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  // 2. Add a new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle, completed: false })
    });

    setNewTitle('');
    fetchTasks(); // Refresh the list
  };

  // 3. Delete a task
  const deleteTask = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    fetchTasks(); // Refresh the list
  };

  // 4. Edit a task
  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditingTitle(task.title);
  };

  const cancelEditing = () => {
    setEditingTaskId(null);
    setEditingTitle('');
  };

  const updateTask = async (task) => {
    if (!editingTitle.trim()) return;

    await fetch(`${API_URL}/${task.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: editingTitle,
        completed: task.completed
      })
    });

    cancelEditing();
    fetchTasks(); // Refresh the list
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Java + Mongo Task Manager</h2>
      
      {/* Form to Add Task */}
      <form onSubmit={addTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Enter new task..." 
          value={newTitle} 
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>Add</button>
      </form>

      {/* List of Tasks */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '10px', borderBottom: '1px solid #ddd' }}>
            {editingTaskId === task.id ? (
              <>
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  style={{ flex: 1, padding: '8px' }}
                />
                <button
                  onClick={() => updateTask(task)}
                  style={{ background: '#2e8b57', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  style={{ background: '#777', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>{task.title}</span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => startEditing(task)}
                    style={{ background: '#2478ff', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteTask(task.id)}
                    style={{ background: '#ff4d4d', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
