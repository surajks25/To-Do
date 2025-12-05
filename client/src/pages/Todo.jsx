import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Todo() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {
    const res = await API.get("/todos");
    setTodos(res.data);
  };

  const addTodo = async () => {
    await API.post("/todos/add", { text });
    setText("");
    loadTodos();
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    loadTodos();
  };

  const toggleComplete = async (id, completed) => {
    await API.put(`/todos/${id}`, { completed: !completed });
    loadTodos();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Todos</h2>

      <button onClick={logout}>Logout</button>
      <br /><br />

      <input
        type="text"
        placeholder="Enter todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <span
              onClick={() => toggleComplete(todo._id, todo.completed)}
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer"
              }}
            >
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
