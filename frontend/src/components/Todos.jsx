export function Todos({ todos }) {
  //todos is an array of objects
 
  // if the argument is props
  // then
  // we have to do it like this
  // const todos = props.todos
  return (
    <div>
      {todos.map(function (todo) {
        return (
         // <div key={todo._id}>
         <div>
            <h1>{todo.title}</h1>
            <h2>{todo.description}</h2>
            <button>{todo.completed == true ? "completed" : "Mark as complete"}</button>
          </div>
        );
      })}
    </div>
  );
}
