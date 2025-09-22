const mongoose = require("mongoose");
const { string, boolean } = require("zod");
mongoose.connect(
  "mongodb+srv://prajjwalrajput2507_db_user:xceZcMDNFBrc7Z3Q@cluster0.me8qadi.mongodb.net/Todo-app"
);

const todoSchema = new mongoose.Schema({
  title: String,
  description: String,
  //completed: Boolean,
  complete: {
    type: Boolean,
    default: false,
  },
});

const Todo = mongoose.model("Todo", todoSchema);

module.exports = { Todo };
