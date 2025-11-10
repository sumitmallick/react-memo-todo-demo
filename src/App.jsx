import React from "react";
import Todo from "./components/Todo";

export default function App() {
    const [todos, setTodos] = React.useState([
        { id: 1, text: "Task 1", isCompleted: false },
        { id: 2, text: "Task 2", isCompleted: false },
        { id: 3, text: "Task 3", isCompleted: false }
    ]);

    const toggleTodo = React.useCallback((id) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
            )
        );
    }, []);

    const addTodo = () => {
        setTodos((prev) => [
            ...prev,
            {id: prev.length + 1, text: `Task ${prev.length + 1}`, isCompleted: false}
        ])
    };

    return (
        <div className="app">
            <h1>Todo List</h1>
            <button onClick={addTodo}>Add Todo</button>
            <div className="todo-list">
                {todos.map((todo) => (
                    <Todo 
                        key={todo.id} 
                        id={todo.id}
                        task={todo.text}
                        status={todo.isCompleted}
                        onToggle={toggleTodo} 
                    />
                ))}
            </div>
        </div>
    );
}