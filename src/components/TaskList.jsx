function TaskList({ tasks, deleteTask, markComplete }){
    return(
        <>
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
        </>
              );
}

export default TaskList;