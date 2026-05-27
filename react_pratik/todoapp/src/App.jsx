import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import "./App.css";
import { useState } from "react";
import Welcomemessage from "./components/Welcomemessage";

function App() {


  const [todoitems, setTodoItems] = useState([]);

  const handleNewItem = (itemname, itemDueDate) => {
    const newTodoItems = [
      ...todoitems,
      { id: Date.now(), name: itemname, date: itemDueDate },  // ✅ id + date
    ];
    setTodoItems(newTodoItems);
  };
  const handleDeleteitem = (todoItemName) =>{
    const newTodoItems =todoitems.filter (item => item.name !== todoItemName);
    setTodoItems(newTodoItems);
    
  }

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      {todoitems.length === 0 && <Welcomemessage ></Welcomemessage>}
      <TodoItems todoList={todoitems}  onDeleteClick={handleDeleteitem}/>
    </center>
  );
}

export default App;
