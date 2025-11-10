import React from "react";

const Todo = React.memo(function Todo({ id, task, status, onToggle }) {
    console.log(`Rendering: ${task}`);
    return (
        <div className={`todo ${status ? "done" : ""}`}>
            <button onClick={() => onToggle(id)}>{status ? "Undo" : "Complete"}</button>
            <span>{task}</span>
            <input
                type="checkbox"
                checked={status}
                readOnly
            />
        </div>
    );
});

export default Todo;
