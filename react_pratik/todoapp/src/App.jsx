import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";

import "./App.css";
function App() {
  const todoList = [{
    name: "BUY MILK",
    date: "2026-05-17"
  }, {
    name: "BUY BREAD",
    date: "2026-05-18"
  }]
    

  return( <center className="todo-container">
    <AppName />
    <AddTodo />
    <TodoItems todoList={todoList} />


  </center>)
}

export default App
