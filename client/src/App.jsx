import { useState, useEffect } from "react";


//------------FRONTEND chatgpt yordamlashgan holda ishlandi-----------------


function App() {
  const [token, setToken] = useState(localStorage.getItem("tkk") || "");
  const [isAuth, setIsAuth] = useState(!!token);

  // Auth states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [isLogin, setIsLogin] = useState(true);

  // Todos states
  const [todos, setTodos] = useState([]);
  const [doneTodos, setDoneTodos] = useState([]);
  const [desc, setDesc] = useState("");
  const [check, setCheck] = useState("halfdone");
  const [editId, setEditId] = useState(null);

  // ---------- AUTH ----------
  const handleAuth = (e) => {
    e.preventDefault();
    fetch(`http://localhost:4001/${isLogin ? "login" : "register"}`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ username, email, password }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (isLogin && data.token) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          setIsAuth(true);
          getTodos();
          getDoneTodos();
        } else if (!isLogin) {
          alert(data.message);
        } else {
          alert(data.message);
        }
      })
      .catch((err) => console.log(err));
  };

  // ---------- TODOS ----------
  const getTodos = () => {
    fetch("http://localhost:4001/all_todo", {
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then((data) => setTodos(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.log(err);
        setTodos([]);
      });
  };

  const getDoneTodos = () => {
    fetch("http://localhost:4001/all_done_todo", {
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then((data) => setDoneTodos(Array.isArray(data) ? data : []))
      .catch((err) => {
        console.log(err);
        setDoneTodos([]);
      });
  };

  const saveTodo = (e) => {
    e.preventDefault();
    if (!desc) return alert("Description kiriting!");

    const url = editId
      ? `http://localhost:4001/update_todo/${editId}`
      : "http://localhost:4001/add_todo";
    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json", Authorization: token },
      body: JSON.stringify({ desc, check }),
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getTodos();
        setDesc("");
        setCheck("halfdone");
        setEditId(null);
      })
      .catch((err) => console.log(err));
  };

  const deleteTodo = (id) => {
    fetch(`http://localhost:4001/del_todo/${id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then((info) => {
        alert(info.message);
        getTodos();
      })
      .catch((err) => console.log(err));
  };

  const startEdit = (todo) => {
    setEditId(todo.id);
    setDesc(todo.desc);
    setCheck(todo.check);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setIsAuth(false);
  };

  useEffect(() => {
    if (token) {
      getTodos();
      getDoneTodos();
    }
  }, [token]);

  // ---------- RENDER ----------
  if (!isAuth)
    return (
      <div className="container mt-5">
        <h2>{isLogin ? "Login" : "Register"}</h2>
        {!isLogin && (
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="form-control mb-2"
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control mb-2"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="form-control mb-2"
        />
        <button className="btn btn-primary mb-2" onClick={handleAuth}>
          {isLogin ? "Login" : "Register"}
        </button>
        <p
          style={{ cursor: "pointer", color: "blue" }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Go to Register" : "Go to Login"}
        </p>
      </div>
    );

  return (
    <div className="container">
      <h1 className="mt-5 mb-3">Todo App</h1>
      <button className="btn btn-danger mb-3" onClick={logout}>
        Logout
      </button>

      {/* ADD/EDIT FORM */}
      <form className="mb-4" onSubmit={saveTodo}>
        <input
          type="text"
          placeholder="Todo description..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="form-control mb-2"
        />
        <select
          value={check}
          onChange={(e) => setCheck(e.target.value)}
          className="form-control mb-2"
        >
          <option value="halfdone">Half Done</option>
          <option value="done">Done</option>
          <option value="failed">Failed</option>
        </select>
        <button className="btn btn-primary" type="submit">
          {editId ? "Update Todo" : "Add Todo"}
        </button>
      </form>

      {/* TODOS */}
      <h2>Todos</h2>
      <table className="table mb-4">
        <thead>
          <tr>
            <th>#</th>
            <th>Description</th>
            <th>Status</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(todos) &&
            todos.map((item, index) => (
              <tr key={item.id}>
                <th>{index + 1}</th>
                <td>{item.desc}</td>
                <td>{item.check}</td>
                <td>
                  <button
                    className="btn btn-warning"
                    onClick={() => startEdit(item)}
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() => deleteTodo(item.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {/* DONE TODOS */}
      <h2>Done Todos</h2>
      <table className="table mb-5">
        <thead>
          <tr>
            <th>#</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(doneTodos) &&
            doneTodos.map((item, index) => (
              <tr key={item.id}>
                <th>{index + 1}</th>
                <td>{item.desc}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
