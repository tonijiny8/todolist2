import { useState } from "react";
import "./InputComponent.css";
function InputComponent () {

    const [task, setTask] = useState("");
    const [taskList, setTaskList] = useState([]);
    function storeTasks (e) { 
        e.preventDefault();
        setTaskList([...taskList, task]);
        setTask("");
       
        

    }

    function deleteTask(indexToDelete) {
        const updatedList = taskList.filter((_, index) => index !== indexToDelete);
        setTaskList(updatedList);
    }
    return (
        <>
        <div className="taskContainer">
        <form onSubmit = {storeTasks}>
            <input
             className="taskEntry"
            type="text" 
            placeholder="tarea pendiente" 
            value = {task} 
            onChange= {(e) => setTask(e.target.value)}
            />
        </form>
        
        <ul className= "pendingTasks"> 
            {taskList.map((item, index) => (
                <li key= {index}>
                    {item} 
                    <button className="delete-btn" onClick={() => deleteTask(index)}>
                        x
                    </button>
                </li>

            ))}

        </ul>
        </div>
        

        <div className="tasksLeft">
            {taskList.length} {taskList.length === 1 ? "item" : "items"} left
        </div>

        
        
        </>

    )
        
    
}












export default InputComponent;