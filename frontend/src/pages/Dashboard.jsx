import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import SimulationControls from "../components/SimulationControls";
import TrustPanel from "../components/TrustPanel";
import NetworkGraph from "../components/NetworkGraph";
import SHAPChart from "../components/SHAPChart";
import ActivityLog from "../components/ActivityLog";
import BlockedList from "../components/BlockedList";
import "../styles/dashboard.css";

export default function Dashboard() {
  const context = useContext(AppContext) || {};
  const {
    logs = [],
    blocked = [],
    setBlocked,
    trustScore = 100,
    shapData = [],
    nodes = [],
    links = [],
    latestPacket = null,
  } = context;

  // Local fallback so unblocked IPs disappear immediately from the UI
  const [unblockedIps, setUnblockedIps] = useState(new Set());

  const visibleBlocked = blocked.filter((item) => {
    const ip = typeof item === "string" ? item : item.ip || item.src_ip;
    return !unblockedIps.has(ip);
  });

  const handleUnblock = (ip) => {
    setUnblockedIps((prev) => new Set(prev).add(ip));
    if (typeof setBlocked === "function") {
      setBlocked((prev) =>
        prev.filter((item) => {
          const itemIp = typeof item === "string" ? item : item.ip || item.src_ip;
          return itemIp !== ip;
        })
      );
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>ATF-CyberGuard Command Center</h1>
        <p className="dashboard-subtitle">
          Real-Time Zero-Trust AI Intrusion Detection &amp; Explainability
        </p>
      </div>

      {/* Live Attack Simulation Bar */}
      <SimulationControls />

      {/* Top Row: Trust Score & SHAP Explainability */}
      <div className="dashboard-grid top-row">
        <div className="dashboard-card">
          <TrustPanel trustScore={trustScore} latestPacket={latestPacket} />
        </div>
        <div className="dashboard-card">
          <SHAPChart data={shapData} shapData={shapData} />
        </div>
      </div>

      {/* Middle Row: Live Network Topology Graph */}
      <div className="dashboard-card full-width">
        <NetworkGraph nodes={nodes} links={links} logs={logs} />
      </div>

      {/* Bottom Row: Activity Log & Blocked Nodes */}
      <div className="dashboard-grid bottom-row">
        <div className="dashboard-card">
          <ActivityLog logs={logs} />
        </div>
        <div className="dashboard-card">
          <BlockedList blocked={visibleBlocked} onUnblock={handleUnblock} />
        </div>
      </div>
    </div>
  );
}