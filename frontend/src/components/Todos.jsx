// export function Todos({ todos }) {
//   //todos is an array of objects

//   // if the argument is props
//   // then
//   // we have to do it like this
//   // const todos = props.todos
//   return (
//     <div>
//       {todos.map(function (todo) {
//         return (
//           <div key={todo._id}>
//             <h1>{todo.title}</h1>
//             <h2>{todo.description}</h2>
//             <button>{todo.completed ? "completed" : "Mark as complete"}</button>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

export function Todos({ todos, refreshTodos }) {
  const handleMarkComplete = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:3000/todos/${id}/complete`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.ok) {
        alert("Todo marked as completed!");
        refreshTodos();
      } else {
        alert("Failed to mark todo as complete!");
      }
    } catch (error) {
      console.error("Error updating todo:", error);
      alert("Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/todos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Todo deleted successfully!");
        refreshTodos(); // refresh the list after deletion
      } else {
        alert("Failed to delete todo");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="todos-container">
      {todos.map((todo) => (
        <div
          key={todo._id}
          className={`todo-card ${todo.complete ? "completed" : ""}`}
        >
          <h3>{todo.title}</h3>
          <p>{todo.description}</p>
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              disabled={todo.complete}
              onClick={() => handleMarkComplete(todo._id)}
            >
              {todo.complete ? "✅ Completed" : "Mark as Complete"}
            </button>

            <button
              onClick={() => handleDelete(todo._id)}
              style={{ background: "#ff4d4f" }}
            >
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
