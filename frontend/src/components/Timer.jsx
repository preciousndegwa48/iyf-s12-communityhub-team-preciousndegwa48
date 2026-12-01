import { useState, useEffect } from 'react';
export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  return <div style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}><h3>Day 1 Timer: {seconds}s</h3><button onClick={() => setRunning(true)}>Start</button> <button onClick={() => setRunning(false)}>Stop</button> <button onClick={() => { setSeconds(0); setRunning(false); }}>Reset</button></div>;
                      }
