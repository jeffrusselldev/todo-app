function TaskForm({ newTask, setNewTask, handleTask }){
    return(
        <form onSubmit={handleTask}>
            <label htmlFor="new-task">New task:</label>

            <input
                id="new-task"
                type="text"
                value={newTask}
                onChange={(event) => setNewTask(event.target.value)}
                />

            <button type="submit">
                Add Task
            </button>
        </form>
    );
}

export default TaskForm;