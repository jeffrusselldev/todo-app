import './App.css';
import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  
  const today = new Date();
  const getLocalDateString=() => { return today.getFullYear() + "-" + String((today.getMonth() + 1)).padStart(2, '0') + "-" 
    + String(today.getDate()).padStart(2, '0');  };
  const [selectedDate, setSelectedDate] = useState( getLocalDateString );
  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
});
  const activeTasks = tasks.filter((task) => !task.complete);
  const completedTasks = tasks.filter((task) => task.complete);
  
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
      setTasks((previousTasks) => [...previousTasks, { id: nextID, text: trimmed, complete: false, dueDate: selectedDate }]);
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

    <label>
    Due Date:
    <input type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} />
    </label>

     <TaskForm 
        newTask={newTask}
        setNewTask={setNewTask}
        handleTask={handleTask}
     />
        <section>
          <h2>My Tasks</h2>
          <div className="task-columns">

  <section className="task-column">
    <h3>To Do</h3>
    <ul>
      <TaskList
        tasks={activeTasks}
        deleteTask={deleteTask}
        markComplete={markComplete}
        editTask={editTask}
        column="active"
        
      />
    </ul>
  </section>

  <section className="task-column">
    <h3>Completed</h3>
    <ul>
      <TaskList
        tasks={completedTasks}
        deleteTask={deleteTask}
        markComplete={markComplete}
        editTask={editTask}
        column="completed"
      />
    </ul>
  </section>

</div>
        </section>

    </>
  )
}

export default App
