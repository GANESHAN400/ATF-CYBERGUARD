import NodeCard from "../components/NodeCard";
import "../styles/dashboard.css";
import { useApp } from "../context/AppContext";

function Dashboard() {
  // ✅ SINGLE HOOK CALL - Keeping your logic untouched
  const { nodes, simulateAttack } = useApp();

  return (
    <div className="page">
      {/* Dynamic Background Glows */}
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      <header className="dashboard-header">
        <h1>Network Monitor</h1>
        
        {/* 🔥 CENTER BUTTON */}
        <div className="button-container">
          <button
          className="simulate-btn"
            onClick={() => window.location.reload()} 
            >
          <span className="btn-icon">📡</span> Launch Network Scan
          </button>
        </div>
      </header>

      {/* 📊 STATS PANEL */}
      <div className="stats">
        <div className="stat total">
          <label>Total Nodes</label>
          <div className="value">{nodes.length}</div>
        </div>

        <div className="stat safe">
          <label>Secured</label>
          <div className="value">{nodes.filter(n => n.status === "SAFE").length}</div>
        </div>

        <div className="stat suspicious">
          <label>Suspicious</label>
          <div className="value">{nodes.filter(n => n.status === "SUSPICIOUS").length}</div>
        </div>

        <div className="stat attack">
          <label>Active Attacks</label>
          <div className="value">{nodes.filter(n => n.status === "ATTACK").length}</div>
        </div>
      </div>

      {/* 🌐 GRID SYSTEM */}
      <section className="grid-container">
        <div className="grid">
          {nodes.map((n, i) => (
            <NodeCard key={i} node={n} />
          ))}
        </div>
      </section>

    </div>
  );
}

export default Dashboard;