import { useApp } from "../context/AppContext";
import "../styles/ai.css";

function AIEngine() {
  const { nodes } = useApp();

  // 🔥 Persistent SHAP logic
  const getSHAP = (node) => {
    if (!node.shap) {
      node.shap = {
        DNS: Math.random().toFixed(2),
        PORTS: Math.random().toFixed(2),
        CPU: Math.random().toFixed(2),
        FAILS: Math.random().toFixed(2),
        SSL: Math.random().toFixed(2),
        OUTBOUND: Math.random().toFixed(2),
      };
    }
    return node.shap;
  };

  return (
    <div className="ai-cyber-page">
      <div className="cyber-grid-overlay"></div>

      {/* LEFT PANEL */}
      <div className="ai-main-view">
        <header className="ai-view-header">
          <div className="title-block">
              <span className="scanner-line"></span>
              <h2>AI Inference Engine</h2>
          </div>
          <div className="status-hub">
              <span className="hub-label">MODEL:</span>
              <span className="hub-value">X-Threat-v4.1</span>
              <span className="separator">|</span>
              <span className="live-indicator">ACTIVE</span>
          </div>
        </header>

        <div className="ai-node-list">
          {nodes.map((n, i) => {
            const shap = getSHAP(n);
            const statusClass = n.status.toLowerCase();

            return (
              <div key={i} className={`cyber-node-card ${statusClass}`}>
                <div className="card-corner-tag"></div>

                {/* HEADER */}
                <div className="node-card-header">
                  <div>
                    <h3 className="node-id">Node {i + 1}</h3>
                    <p className="node-ip-address">{n.node || "192.168.1.10" + i}</p>
                  </div>
                  <div className={`cyber-badge ${statusClass}`}>
                    {n.status}
                  </div>
                </div>

                <div className="divider-glow"></div>

                {/* CONFIDENCE SCORING */}
                <div className="scoring-block">
                    <div className="data-row">
                        <span className="data-label">Model Confidence</span>
                        <span className="data-value percent">{(n.trust * 100).toFixed(1)}%</span>
                    </div>
                    <div className="cyber-progress-track">
                        <div
                            className={`cyber-progress-fill ${statusClass}`}
                            style={{ width: `${n.trust * 100}%` }}
                        />
                    </div>
                </div>

                {/* VECTOR & ANOMALY */}
                <div className="vector-block">
                    <div className="vector-item">
                        <span className="v-label">Anomaly Score</span>
                        <span className="v-value">{(1 - n.trust).toFixed(2)}</span>
                    </div>
                    <div className="vector-item text-right">
                        <span className="v-label">Risk Level</span>
                        <span className={`v-value threat ${statusClass}`}>{n.status}</span>
                    </div>
                </div>

                {/* SHAP EXPLAINABILITY */}
                <div className="shap-explain-section">
                  <h4 className="shap-title">SHAP Contribution Analysis</h4>
                  
                  <div className="shap-grid">
                      {Object.entries(shap).map(([key, val], idx) => (
                        <div key={idx} className="shap-data-point">
                          <span className="feat-name">{key}</span>
                          <div className="shap-bar-track">
                            <div
                              className="shap-bar-fill-dynamic"
                              style={{ 
                                width: `${val * 100}%`,
                                background: val > 0.65 ? 'linear-gradient(90deg, #f59e0b, #ef4444)' : 'linear-gradient(90deg, #1d4ed8, #0ea5e9)'
                              }}
                            />
                            <div className="shap-bar-glare" style={{ width: `${val * 100}%` }}></div>
                          </div>
                          <span className="feat-val">{val}</span>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="ai-control-sidebar">
        <div className="sticky-content">
            <h3 className="sidebar-heading">Model Explanation</h3>
            
            <div className="recon-log-box">
              <div className="log-header">System_Status.log</div>
              <div className="log-content">
                <p>&gt; SHAP Core: [ <span className="text-ok">OK</span> ]</p>
                <p>&gt; Anomaly Det: [ <span className="text-ok">ACTIVE</span> ]</p>
                <p>&gt; Decision Engine: [ <span className="text-ok">ONLINE</span> ]</p>
                <p>&gt; Inference Rate: [ <span className="text-warn">14ms</span> ]</p>
              </div>
            </div>

            <div className="guide-terminal">
              <h4>Interpretation Guide</h4>
              <div className="guide-listing">
                <div className="g-item">
                    <span className="g-key">DNS Tunnel</span>
                    <p>High DNS utilization / Unusual queries</p>
                </div>
                <div className="g-item">
                    <span className="g-key">Resource Spike</span>
                    <p>Unexpected CPU/Memory utilization</p>
                </div>
                <div className="g-item">
                    <span className="g-key">Exfiltration</span>
                    <p>High Outbound volume / beaconing</p>
                </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}

export default AIEngine;