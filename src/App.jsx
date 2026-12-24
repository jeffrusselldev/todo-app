import './App.css';
import { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

function App() {
  const [newTask, setNewTask] = useState('');
  const [tasks, setTasks] = useState([
    { text: 'Buy Groceries', complete: false },
    { text: 'Mow Lawn', complete: false },
    { text: 'Oil Change', complete: false }
    ]);

  const handleTask = (event) => {
      event.preventDefault();
      const trimmed = (newTask.trim()).toLowerCase();
      const duplicate = tasks.some((task) => 
          task.text.toLowerCase() === trimmed 
      );
      if (trimmed !== '' && !duplicate){
      setTasks((previousTasks) => [...previousTasks, { text: trimmed, complete: false }]);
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
     /> 
          </ul>
        </section>

    </>
  )
}

export default App
