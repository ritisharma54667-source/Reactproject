import TodoItem from "./TodoItem";
import styles from "./TodoItems.modules.css";
const TodoItems = ({ todoList }) => {
return (
    <div className={styles.itemsContainer}>
        {todoList.map((item )=> <TodoItem todoname={item.name}
         tododate={item.date}></TodoItem>)}
      
    </div>
);


};
export default TodoItems;