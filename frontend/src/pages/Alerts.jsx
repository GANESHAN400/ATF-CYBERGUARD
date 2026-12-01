import "../styles/alerts.css";
import { useApp } from "../context/AppContext";

function Alerts() {
  const { alerts } = useApp();

  return (
    <div className="alert-terminal-page">
      {/* Background Decorative Layer */}
      <div className="terminal-grid"></div>

      <header className="terminal-header">
        <div className="header-left">
          <span className="live-status-pulse"></span>
          <h1>Security Incident Console</h1>
        </div>
        <div className="threat-summary-tag">
          Active_Threats: <span className="red-text">{alerts.length}</span>
        </div>
      </header>

      <div className="incident-feed">
        {alerts.length === 0 && (
          <div className="secure-perimeter-view">
            <div className="shield-icon-fade">🛡️</div>
            <p>Perimeter Status: <span className="green-text">NO_BREACH_DETECTED</span></p>
          </div>
        )}

        {alerts.map((a, i) => (
          <div key={i} className="incident-log-card">
            {/* Left status accent */}
            <div className="incident-accent-bar"></div>

            <div className="incident-content">
              <div className="incident-meta-top">
                <span className="log-index">LOG_ID: {String(i + 1).padStart(3, '0')}</span>
                <span className="timestamp">{new Date().toLocaleTimeString()}</span>
              </div>

              <div className="incident-main-data">
                <div className="alert-icon-wrap">⚠️</div>
                <div className="data-body">
                  <p className="threat-description">
                    Critical vector originating from <span className="ip-highlight">{a.node}</span> 
                    <span className="vector-arrow"> ➜ </span> 
                    targeting <span className="target-highlight">{a.target || "PRIMARY_DATA_CENTER"}</span>
                  </p>
                  
                  <div className="incident-badges">
                    <div className="pill status">
                      STATE: <span className="red-bold">{a.status}</span>
                    </div>
                    <div className="pill trust">
                      TRUST_INDEX: <span className="blue-bold">{a.trust}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="incident-action-box">
              <button className="isolate-node-btn">ISOLATE_SOURCE</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Alerts;