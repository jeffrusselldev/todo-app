import './App.css';
import { useState } from 'react';

function App() {
  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState([
    { text: 'Buy Groceries', complete: false },
    { text: 'Mow Lawn', complete: false },
    { text: 'Oil Change', complete: false }
    ]);

  const handleTask = () => {
      if (newTask.trim() !== ''){
      setTasks((previousTasks) => [...previousTasks, { text: newTask, complete: false }]);
      setNewTask('');
       }
      };

  const deleteTask = (index) => {
     setTasks ((previousTasks) => 
      previousTasks.filter((task, currentIndex) => currentIndex !== index)
  )};

  const markComplete = (index) => {
  setTasks((previousTasks) =>
    previousTasks.map((task, currentIndex) => {
      if (currentIndex === index) {
        return { ...task, complete: !task.complete }
      } else {
        return task;
      }
    })
  );
};
  return (
    <>
     <h1>My To-Do List</h1>
     <label htmlFor="new-task">New task:</label>
     <input id="new-task" type="text" value={newTask} onChange={(event) => setNewTask(event.target.value)} />
     <button className="my-button" onClick={handleTask}>Add Task</button>
        <section>
          <h2>My Tasks</h2>
          <ul>
              {tasks.map((task, index) => {
              return (
              <li key= {index}><span className="task-text" style={{ textDecoration: task.complete ? 'line-through' : 'none', color: task.complete ? '#749ac4' : 'black' }}>{task.text}</span>
              <button className="my-button" onClick={() => deleteTask(index)}>
                Delete
              </button>
              <button className="my-button" onClick={() => markComplete(index)}>
                {task.complete ? 'Mark as Incomplete' : 'Mark as Completed'}
              </button>
              </li>
              );
              })}
          </ul>
        </section>

    </>
  )
}

export default App
