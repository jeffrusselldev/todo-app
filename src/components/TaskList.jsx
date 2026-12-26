import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, markComplete, editTask, column }){
      return(
        <>
            {tasks.length === 0
            ? 

        <p>{column === 'active'
        ? 'No active tasks. Add one above!'
        : 'No completed tasks yet.'}</p>
                
            :

            tasks.map((task) => (
                         <TaskItem
                            key={task.id}
                            task={task}
                            deleteTask={deleteTask}
                            markComplete={markComplete}
                            editTask={editTask}
                            column={column}
                         /> ))
            }

            </>
              );
}

export default TaskList;