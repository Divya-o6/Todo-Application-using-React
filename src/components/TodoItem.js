import React from "react";

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  return (
    <li className={todo.completed ? "completed" : ""}>
      <span onClick={() => toggleTodo(todo.id)}>
        {todo.text}
      </span>
      <button onClick={() => deleteTodo(todo.id)}>X</button>
    </li>
  );
}

export default TodoItem;