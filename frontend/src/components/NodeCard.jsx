import "../styles/nodecard.css";

function NodeCard({ node }) {
  const status = node.status.toLowerCase();
  const isAttack = status === "attack";

  return (
    <div className={`cyber-node ${status}`}>
      <div className="node-header">
        <div className="node-title-group">
          <span className="terminal-icon"></span>
          <h3 className="node-label">NODE_DATA</h3>
        </div>
        {/* 🔥 THE BLINKING DOT IS BACK */}
        <div className={`status-dot ${status} ${isAttack ? "blink" : ""}`}></div>
      </div>

      <div className="node-body">
        <div className="info-bit">
          <span className="bit-label">IP_ADDRESS</span>
          <span className="bit-val">{node.node}</span>
        </div>
        <div className="info-bit">
          <span className="bit-label">SYSTEM_STATE</span>
          <span className={`bit-val status-text ${status}`}>{node.status}</span>
        </div>
      </div>

      <div className="node-footer">
        <div className="mini-progress-track">
          <div 
            className={`mini-fill ${status}`} 
            style={{ width: `${node.trust * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default NodeCard;