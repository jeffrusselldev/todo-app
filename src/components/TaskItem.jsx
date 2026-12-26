import { useState } from 'react';


function TaskItem({ task, deleteTask, markComplete, editTask, column}){
const [isEditing, setIsEditing] = useState(false);
const [editedText, setEditedText] = useState(task.text);

const saveEdit = () => {
    const trimmed = editedText.trim();

    if (trimmed !== ''){
        editTask(task.id, trimmed);
    }
    setIsEditing(false);
};

const cancelEdit = () =>{
    setEditedText(task.text);
    setIsEditing(false);
};

    return(
        <li>
            
            {isEditing ?
            <>
      <input
                
        type="text"
        autoFocus
        value={editedText}
        onChange={(event) => setEditedText(event.target.value)}
        onBlur={saveEdit}
        onKeyDown={(event) => {
            if (event.key ==='Enter') {
                saveEdit();
            } else if (event.key ==='Escape') {
                cancelEdit();
            }
        }}
      />
      <button className="cancel-button" onClick={cancelEdit} onMouseDown={(event) => event.preventDefault()}>
                Cancel Edit
              </button> 
              <button className="save-edit" onClick={saveEdit} onMouseDown={(event) => event.preventDefault()}>
                Save Edit
              </button> </>
              
    :      ( <>
            <span className="tooltip-container">
            <span className="task-text" 
            onClick={() => {if (column === "active") {setIsEditing(true)}}}
            style={{ cursor: column === 'active' ? 'pointer' : 'default', textDecoration: task.complete ? 'line-through' : 'none', 
        color: task.complete ? '#749ac4' : 'black' }}>{task.text}</span>
                 {column === "active" && (<span className="tooltip-text">Edit item</span>)}
        </span>
        
              <button className="my-button" onClick={() => markComplete(task.id)} onMouseDown={(event) => event.preventDefault()}>
                {task.complete ? 'Mark as Incomplete' : 'Mark as Completed'}
              </button>
              </>
            )}
              <button className="my-button" onClick={() => deleteTask(task.id)}
                     onMouseDown={(event) => event.preventDefault()}>
                Delete Task
              </button>
              
              </li>
    )
}

export default TaskItem;