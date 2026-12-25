import './App.css';
import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  
  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
});

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}, [tasks]);

  const handleTask = (event) => {
      event.preventDefault();
      const trimmed = (newTask.trim()).toLowerCase();
      const duplicate = tasks.some((task) => 
          task.text.toLowerCase() === trimmed 
      );
      if (trimmed !== '' && !duplicate){
        const nextID = tasks.length > 0
    ? Math.max(...tasks.map(task => task.id)) + 1
    : 1;
      setTasks((previousTasks) => [...previousTasks, { id: nextID, text: trimmed, complete: false }]);
      setNewTask('');
       }
       
      };

  const deleteTask = (id) => {
     setTasks ((previousTasks) => 
      previousTasks.filter((task) => task.id !== id)
  )};

  const markComplete = (id) => {
  setTasks((previousTasks) =>
    previousTasks.map((task) => {
      if (task.id === id) {
        return { ...task, complete: !task.complete }
      } else {
        return task;
      }
    })
  );
};

  const editTask = (id, updatedText) => {
    setTasks((previousTasks) =>
    previousTasks.map((task) => {
      if (task.id === id) {
          return { ...task, text: updatedText };
      }
      return task;
    })
  );
  };

  return (
    <>
     <h1>My To-Do List</h1>
     <h3 id="vanityBanner">A little helper from JeffRusselldev</h3>
     <TaskForm 
        newTask={newTask}
        setNewTask={setNewTask}
        handleTask={handleTask}
     />
        <section>
          <h2>My Tasks</h2>
          <ul>
             <TaskList 
        tasks={tasks}
        deleteTask={deleteTask}
        markComplete={markComplete}
        editTask={editTask}
     /> 
          </ul>
        </section>

    </>
  )
}

export default App
