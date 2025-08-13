import "./ScoreIncrementButton.css";

function ScoreIncrementButton(props){
  const {incrementScore}=props;
    // onClick={incrementCounter}
    // function incrementByOne(){
    //   incrementScore(1);
    // }
    return(
    <div className="flex-center">
      <button className="btn" onClick={()=>{
        incrementScore(1);
      }}>Increment By 1</button>
      <button className="btn" onClick={()=>{
        incrementScore(5)
      }}>Increment By 5</button>
      <button className="btn" onClick={()=>{
        incrementScore(-5)
      }}>Decrement By 5</button>
    </div>
    );
};

export default ScoreIncrementButton;