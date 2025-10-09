const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors()); // allow all origins
// OR restrict to your frontend only
// app.use(cors({ origin: "http://localhost:5173" }));
// When the browser sees a request going to a different origin (different port, protocol, or domain), it blocks it unless the backend explicitly allows it.
// This is what the CORS (Cross-Origin Resource Sharing) error means.

const { todoZod, updateTodoZod } = require("./types");
const { Todo } = require("./bd");

app.use(express.json());

app.post("/todo", async (req, res) => {
  const parsedPayload = todoZod.safeParse(req.body);
  if (!parsedPayload.success) {
    res.status(400).json({
      //400 for bad request
      msg: "you sent the wrong input",
    });
    return;
  } else {
    // await Todo.create({
    //   title: parsedPayload.data.title,
    //   description: parsedPayload.data.description,
    //  completed : false
    // });

    // res.json({
    //   msg: "todo created successfully",
    // });

    try {
      const newTodo = await Todo.create(parsedPayload.data);
      //    const newTodo = await Todo.create({
      //     title: parsedPayload.data.title,
      //     description: parsedPayload.data.description,
      //     completed: false,
      //   });
      res.status(201).json({ msg: "Todo created successfully", todo: newTodo });
    } catch (err) {
      res.status(500).json({ msg: "Server error", error: err.message });
    }
  }
});

app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json({todos});
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

app.post("/completed", async (req, res) => {
  const parsedPayload = updateTodoZod.safeParse(req.body);
  if (!parsedPayload.success) {
    res
      .status(400)
      .json({ msg: "Invalid input", errors: parsedPayload.error.errors });
  }

  const { id } = parsedPayload.data;
  //   const updatedTodo = await Todo.updateOne(
  //     {
  //       _id: id,
  //     },
  //     {
  //       complete: true,
  //     }
  //   );

  const updatedTodo = await Todo.findByIdAndUpdate(
    id,
    { complete: true },
    { new: true } // without this this asynch function will return the value before update
  );

  if (!updatedTodo) return res.status(404).json({ msg: "Todo not found" });

  res.json({ msg: "Todo marked as completed", todo: updatedTodo });
});



// ✅ Mark a todo as complete (RESTful version)
app.patch("/todos/:id/complete", async (req, res) => {
  const { id } = req.params;

  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      { complete: true }, // ✅ matches schema field
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ msg: "Todo not found" });
    }

    res.json({ msg: "Todo marked as complete", todo: updatedTodo });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});

// DELETE a todo
app.delete("/todos/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({ msg: "Todo not found" });
    }

    res.json({ msg: "Todo deleted successfully", todo: deletedTodo });
  } catch (err) {
    res.status(500).json({ msg: "Server error", error: err.message });
  }
});


app.listen(3000);
