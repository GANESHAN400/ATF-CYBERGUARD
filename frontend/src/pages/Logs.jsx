import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import "../styles/logs.css";

function Logs() {
  const { nodes } = useApp();
  const [logs, setLogs] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [isBackendLive, setIsBackendLive] = useState(true);

  // 🔥 PERSISTENT LOGGING LOGIC
  useEffect(() => {
    if (!nodes || nodes.length === 0) return;

    const latest = nodes[nodes.length - 1];
    const time = new Date().toLocaleTimeString();

    const decision =
      latest.status === "ATTACK"
        ? "BLOCKED"
        : latest.status === "SUSPICIOUS"
        ? "MONITOR"
        : "ALLOWED";

    const newLog = {
      time,
      ip: latest.node || "192.168.1.XX",
      status: latest.status,
      decision
    };

    // Functional update ensures we keep the last 25 logs regardless of connection
    setLogs((prev) => {
      // Avoid pushing the exact same data point multiple times during the same heartbeat
      if (prev.length > 0 && prev[0].ip === newLog.ip && prev[0].status === newLog.status) {
        return prev;
      }
      return [newLog, ...prev.slice(0, 24)]; 
    });

    setLastUpdate(Date.now());
    setIsBackendLive(true);

  }, [nodes]);

  // 🔴 DETECT BACKEND STOP
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastUpdate > 3000) {
        setIsBackendLive(false);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [lastUpdate]);

  return (
    <div className="logs-page">
      <div className="logs-header-section">
        <h1 className="logs-title">📊 Network Activity Logs</h1>
        <div className={`backend-status ${isBackendLive ? "live" : "paused"}`}>
          <span className="pulse-dot"></span>
          {isBackendLive ? "SYSTEM LIVE - INTERCEPTING" : "CONNECTION LOST - LOGS PERSISTED"}
        </div>
      </div>

      <div className="logs-container cyber-panel">
        {/* Table Header Labels */}
        <div className="log-row header-row">
          <span>TIMESTAMP</span>
          <span>SOURCE IP</span>
          <span>THREAT LEVEL</span>
          <span>ACTION</span>
          <span>DECISION</span>
        </div>

        {/* If server is dead and no logs ever arrived */}
        {logs.length === 0 && (
          <div className="no-logs-container">
            <p className="no-logs">
              {isBackendLive ? "Initializing Neural Interceptor..." : "Uplink Terminated. No data captured."}
            </p>
            {isBackendLive && <div className="loading-bar"></div>}
          </div>
        )}

        {/* This map will now correctly show your last 25 logs after the server stops */}
        {logs.map((log, i) => (
          <div key={i} className={`log-row entry ${log.status.toLowerCase()}`}>
            <span className="time">{log.time}</span>
            <span className="ip">{log.ip}</span>
            <span className={`status ${log.status.toLowerCase()}`}>
              <span className="status-icon"></span> {log.status}
            </span>
            <span className="arrow">──▶</span>
            <span className={`decision ${log.decision.toLowerCase()}`}>
              {log.decision}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Logs;