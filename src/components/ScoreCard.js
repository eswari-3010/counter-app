import "./ScoreCard.css";

function ScoreCard(props){
    const {score} = props;
    return(
    <div className="score-info flex-center">
      <h1 className="score">{score}</h1>
    </div>
    );
};

export default ScoreCard;