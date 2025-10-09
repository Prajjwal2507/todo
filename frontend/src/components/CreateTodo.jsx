// import { useState } from "react";

// export function CreateTodo({ refreshTodos }) {
//   // Step 1: Manage form state
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");

//   // // Step 2: Handle form submission
//   const handleAddTodo = async () => {
//     // check for empty fields
//     if (!title || !description) {
//       alert("Please fill both fields!");
//       return;
//     }

//   //   // Step 3: Send POST request to backend
//     try {
//       const response = await fetch("http://localhost:3000/todo", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           title: title,
//           description: description,
//         }),
//       });

//       if (response.ok) {
//         alert("Todo added successfully!");
//         setTitle("");        // reset inputs
//         setDescription("");
//         // **Refresh the todos list**
//         refreshTodos();
//       } else {
//         alert("Failed to add todo!");
//       }
//     } catch (error) {
//       console.error("Error adding todo:", error);
//       alert("Something went wrong!");
//     }
//   };

//   // Step 4: Return form UI
//   return (
//     <div style={{ margin: "20px" }}>
//       <h2>Add a New Todo</h2>
//       <input
//         type="text"
//         placeholder="Enter title"
//         value={title}
//        onChange={(e) => setTitle(e.target.value)}
//       />
//       <br /><br />
//       <input
//         type="text"
//         placeholder="Enter description"
//         value={description}
//        onChange={(e) => setDescription(e.target.value)}
//       />
//       <br /><br />
//       <button onClick={handleAddTodo}>Add Todo</button>
//     </div>
//   );
// }


import { useState } from "react";

export function CreateTodo({ refreshTodos }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAddTodo = async () => {
    if (!title || !description) {
      alert("Please fill both fields!");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/todo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });

      if (response.ok) {
        alert("Todo added successfully!");
        setTitle("");
        setDescription("");
        refreshTodos();
      } else {
        alert("Failed to add todo!");
      }
    } catch (error) {
      console.error("Error adding todo:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="create-todo">
      <h2>Add a New Todo</h2>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button onClick={handleAddTodo}>Add Todo</button>
    </div>
  );
}
