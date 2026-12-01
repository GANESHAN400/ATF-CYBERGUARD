import { useEffect, useState } from "react";
import NetworkGraph from "../components/NetworkGraph";
import { useApp } from "../context/AppContext";
import "../styles/network.css";

function Network() {
  const { nodes } = useApp(); // Check if Ubuntu is sending anything
  const [isLive, setIsLive] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  useEffect(() => {
    if (nodes && nodes.length > 0) {
      setIsLive(true);
      setLastUpdate(Date.now());
    }
  }, [nodes]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() - lastUpdate > 3000) {
        setIsLive(false);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [lastUpdate]);

  return (
    <div className="network-page-wrapper">
      <div className="network-grid-bg"></div>
      <header className="network-hud-header">
        <div className="hud-left">
          <span className={`blink-dot-blue ${!isLive ? "red-dot" : ""}`}></span>
          <h1>Network Visualization</h1>
        </div>
        <div className="hud-right">
          <span className="hud-label">UPLINK: </span>
          <span className={`hud-value ${isLive ? "green" : "red"}`}>
            {isLive ? "CONNECTED" : "TERMINATED"}
          </span>
        </div>
      </header>

      <main className="graph-container-pro">
        <NetworkGraph isLive={isLive} />
        {!isLive && (
          <div className="freeze-overlay">
            <p>CRITICAL: CONNECTION TO SERVER LOST</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default Network;