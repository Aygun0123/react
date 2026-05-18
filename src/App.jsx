import { useState } from "react";
import Clock from "./components/Clock";
import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("clock");

  return (
    <div className="container">
      <h1>Zaman Tətbiqi</h1>

      <div className="tabs">
        <button onClick={() => setActiveTab("clock")}>Saat</button>
        <button onClick={() => setActiveTab("stopwatch")}>Saniyəölçən</button>
        <button onClick={() => setActiveTab("timer")}>Taymer</button>
      </div>

      <div className="content">
        {activeTab === "clock" && <Clock />}
        {activeTab === "stopwatch" && <Stopwatch />}
        {activeTab === "timer" && <Timer />}
      </div>
    </div>
  );
}

export default App;