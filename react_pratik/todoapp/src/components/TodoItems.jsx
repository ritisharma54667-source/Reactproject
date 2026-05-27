import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";

const TodoItems = ({ todoList, onDeleteClick }) => {
  return (
    <div className={styles.itemsContainer}>
      {todoList.map((item) => (
        <TodoItem
          key={item.id}
          todoname={item.name}
          tododate={item.date}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </div>
  );
};

export default TodoItems;