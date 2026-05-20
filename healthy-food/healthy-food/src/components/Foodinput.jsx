import styles from "./Foodinput.module.css";
const Foodinput = ({handleKeyDown}) => {
 
  return (
   
    <input
      type="text"
      placeholder="Enter food item..."
      className={styles["food-input"]}
      onKeyDown={handleKeyDown}
    />
  );
};
export default Foodinput;
