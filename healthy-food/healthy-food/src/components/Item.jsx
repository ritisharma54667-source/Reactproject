 import styles from "./Item.module.css"
const Item = 
({ fooditem,bought,handle }) => {
    
    return (
                        <li  className={`${styles["kg-item"]} list-group-item ${bought && 'active'}`} >
                    <span className={styles["kg-span"]}>{fooditem}</span>
                    <button  className={`${styles.button} btn btn-warning`}
                    onClick={handle}
                    
                    >BUY</button>

                </li>
    );

};
export default Item;