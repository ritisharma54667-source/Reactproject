import Fooditems from "./components/Fooditems";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Errormessage from "./components/Errormessage";
import Container from "./components/Container";
import Foodinput from "./components/Foodinput";
import { useState } from "react";

function App() {

  
  let [fooditems, setfooditem] = useState(["Salad", "Fruits", "Vegetables", "Nuts", "lassi"]);

 
 

const onKeyDown = (event) => {
  if (event.key === "Enter") {
    let newValue =event.target.value  ;
   
    let newfooditems1 = [...fooditems, newValue];
  
  setfooditem(newfooditems1);
 event.target.value = "";}
};
  return (
    <>
      <Container>
        <h1>Healthy Food   
          
        </h1>
         <Foodinput  handleKeyDown={onKeyDown}/>
        <Errormessage fooditems={fooditems} />
        <Fooditems fooditems={fooditems} />
      
      </Container>

      <Container>
        <p>
          ABOVE ARE SOME OF THE HEALTHY FOOD ITEMS THAT YOU CAN INCLUDE IN YOUR
          DIET. THEY ARE NOT ONLY DELICIOUS BUT ALSO PACKED WITH NUTRIENTS TO
          KEEP YOU FIT AND ENERGIZED. WHETHER YOU'RE LOOKING FOR A LIGHT SNACK
          OR A FULL MEAL, THESE OPTIONS ARE SURE TO SATISFY YOUR TASTE BUDS
          WHILE PROMOTING GOOD HEALTH. ENJOY EXPLORING THESE TASTY AND
          NUTRITIOUS CHOICES!
        </p>
      </Container>
    </>
  );
}

export default App;
