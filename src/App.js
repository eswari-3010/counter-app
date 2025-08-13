import { useState } from "react";
import "./App.css";
import ScoreCard from "./components/ScoreCard";
import ScoreIncrementButton from "./components/ScoreIncrementButton";

function App() {


  let [score,scoreFun] = useState(0)
  // let counter=0;
  // function incrementCounter() {
  //   scoreFun(score+=1);
  //   // counter+=1;
  // };
  
    function incrementCounter(value) {
    scoreFun(score+=value);
    // counter+=1;
  };
  // function incrementBy5Counter() {
  //   scoreFun(score+=5);
  // };
  return(
  <div>
    <ScoreCard score={score}/>
    <ScoreIncrementButton 
    incrementScore={incrementCounter} 
    />

  </div>
  );
};

export default App;
