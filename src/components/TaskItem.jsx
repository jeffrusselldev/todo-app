function TaskItem({ task, deleteTask, markComplete }){
    return(
        <li ><span className="task-text" style={{ textDecoration: task.complete ? 'line-through' : 'none', color: task.complete ? '#749ac4' : 'black' }}>{task.text}</span>
              <button className="my-button" onClick={() => deleteTask(task.id)}>
                Delete
              </button>
              <button className="my-button" onClick={() => markComplete(task.id)}>
                {task.complete ? 'Mark as Incomplete' : 'Mark as Completed'}
              </button>
              </li>
    )
}

export default TaskItem;