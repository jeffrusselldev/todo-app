import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, markComplete }){
    return(
        <>
            {tasks.length === 0
                ?  <p>No tasks yet. Add one above!</p> :
            tasks.map((task) => (
                         <TaskItem
                            key={task.id}
                            task={task}
                            deleteTask={deleteTask}
                            markComplete={markComplete}
                         /> ))
            }
            
        </>
              );
}

export default TaskList;