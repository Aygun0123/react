import { useEffect, useState } from "react";

function Timer() {
  const [input, setInput] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (running && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    if (timeLeft === 0) {
      setRunning(false);
    }

    return () => clearInterval(interval);
  }, [running, timeLeft]);

  const startTimer = () => {
    setTimeLeft(Number(input));
    setRunning(true);
  };

  return (
    <div>
      <h2>Taymer</h2>

      <input
        type="number"
        placeholder="Saniyə daxil edin"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={startTimer}>Start</button>

      <h1>{timeLeft}</h1>
    </div>
  );
}

export default Timer;