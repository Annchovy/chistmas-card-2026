import "./App.css";
import Game from "./Game.tsx";
import { gameData } from "./gameData.ts";
import Snowfall from 'react-snowfall'

function App() {
  return (
    <div>
        <Snowfall />
      <h1 className="cursive-heading">Christmas Connections with VisGroup</h1>
      <div>
        <Game gameData={gameData} />
      </div>
      <br />
      <br />
      <p className="foot-disclaimer">
        Original game here:{" "}
        <a href="https://www.nytimes.com/games/connections">
          NY Times Connections
        </a>
      </p>
    </div>
  );
}

export default App;
