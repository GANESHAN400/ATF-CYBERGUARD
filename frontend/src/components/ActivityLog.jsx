import React from "react";

export default function ActivityLog({ logs = [] }) {
  return (
    <div style={{ padding: "16px", background: "#111827", borderRadius: "10px", border: "1px solid #1f2937" }}>
      <h3 style={{ margin: "0 0 12px 0", color: "#f9fafb" }}>Live Activity Log</h3>
      <div style={{ maxHeight: "260px", overflowY: "auto", fontSize: "0.85rem" }}>
        {logs.length === 0 ? (
          <p style={{ color: "#9ca3af" }}>No packets captured yet.</p>
        ) : (
          logs.slice(0, 30).map((log, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "6px 0",
                borderBottom: "1px solid #1f2937",
                color: "#d1d5db",
              }}
            >
              <span>{log.node} → {log.target}</span>
              <span
                style={{
                  color:
                    log.status === "ATTACK" ? "#ef4444" : log.status === "SUSPICIOUS" ? "#f59e0b" : "#10b981",
                  fontWeight: 600,
                }}
              >
                {log.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}