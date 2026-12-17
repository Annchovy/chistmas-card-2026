import "./App.css";
import Game from "./Game.tsx";
import { gameData } from "./gameData.ts";
import Snowfall from 'react-snowfall'

function App() {
  return (
    <div>
        <Snowfall />
      <h1 className="cursive-heading">Holiday Connections with the Bergen VisGroup</h1>
      <div>
        <Game gameData={gameData} />
      </div>
      <br />
      <p className="foot-disclaimer">
        Our homepage:{" "}
        <a href="https://vis.uib.no/">
            https://vis.uib.no/
        </a>
      </p>
    </div>
  );
}

export default App;
