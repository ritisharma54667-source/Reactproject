import { useState } from "react";
import Item from "./Item.jsx";
const Fooditems = ({fooditems}) => {
    let [activeitem, setactiveitem] = useState([]);

    let onBuyButton = (item,event) => {
        let newaitems =[...activeitem, item]
        setactiveitem(newaitems);
    };
    return (
        <ul className="list-group">
            {fooditems.map((item)=>(
<Item key={item} fooditem={item}
bought={activeitem.includes(item)}

handle={(event) => onBuyButton(item,event)}
    />
            ))}
        </ul>
    );
};
export default Fooditems;