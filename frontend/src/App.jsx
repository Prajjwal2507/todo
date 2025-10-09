// import { useState, useEffect } from "react";
// import "./App.css";
// import { CreateTodo } from "./components/CreateTodo";
// import { Todos } from "./components/Todos";

// function App() {
//   const [todos, setTodos] = useState([]);

//   const fetchTodos = async () => {
//     try {
//       const res = await fetch("http://localhost:3000/todos");
//       const data = await res.json();
//       setTodos(data.todos);
//     } catch (err) {
//       console.error("Error fetching todos:", err);
//     }
//   };

//   useEffect(() => {
//     fetchTodos();
//   }, []);
//   // useEffect(() => {
//   //   fetch("http://localhost:3000/todos")
//   //     .then(async (res) => {
//   //       console.log(res);
//   //       const jsondata = await res.json();
//   //       console.log("Full response:", jsondata); // log full response
//   //       console.log(jsondata.todos)
//   //       setTodos(jsondata.todos);
//   //     })
//   //     .catch((err) => console.error("Error fetching todos:", err));
//   // }, []);

//   return (
//     <div>
//       <CreateTodo refreshTodos = {fetchTodos}></CreateTodo>

//       <Todos todos={todos}></Todos>
//     </div>
//   );
// }

// export default App;




import { useState, useEffect } from "react";
import "./App.css";
import { CreateTodo } from "./components/CreateTodo";
import { Todos } from "./components/Todos";

function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await fetch("http://localhost:3000/todos");
      const data = await res.json();
      setTodos(data.todos);
    } catch (err) {
      console.error("Error fetching todos:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">🌈 My Todo List</h1>
      <CreateTodo refreshTodos={fetchTodos} />
      <Todos todos={todos} refreshTodos={fetchTodos} />
    </div>
  );
}

export default App;
