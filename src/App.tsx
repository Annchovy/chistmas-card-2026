import "./App.css";
import Game from "./Game.tsx";
import { gameData } from "./gameData.ts";
import Snowfall from 'react-snowfall'
import ThemeToggle from "./ThemeToggle.tsx";

function App() {
  return (
    <div className="app">
      <Snowfall />
      <ThemeToggle />
      <h1 className="cursive-heading">Christmas Connections with the Bergen VisGroup</h1>
      <main className="game-area">
        <Game gameData={gameData} />
      </main>
      <footer className="foot-disclaimer">
        Our homepage:{" "}
        <a href="https://vis.uib.no/">
            https://vis.uib.no/
        </a>
      </footer>
    </div>
  );
}

export default App;
