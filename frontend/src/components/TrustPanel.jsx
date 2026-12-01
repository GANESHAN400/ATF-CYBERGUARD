import React from "react";

export default function TrustPanel({ node, trust = 0.9, status = "NORMAL" }) {
  const percentage = Math.round(trust * 100);
  const color =
    status === "ATTACK" ? "#ef4444" : status === "SUSPICIOUS" ? "#f59e0b" : "#10b981";

  return (
    <div style={{ padding: "16px", background: "#111827", borderRadius: "10px", border: "1px solid #1f2937" }}>
      <h3 style={{ margin: "0 0 8px 0", color: "#f9fafb" }}>Zero-Trust Score</h3>
      <p style={{ margin: "0 0 12px 0", color: "#9ca3af", fontSize: "0.9rem" }}>
        Node: <strong>{node || "Monitoring..."}</strong>
      </p>
      <div style={{ background: "#1f2937", borderRadius: "6px", height: "12px", overflow: "hidden" }}>
        <div style={{ width: `${percentage}%`, height: "100%", background: color, transition: "width 0.3s ease" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", fontSize: "0.85rem" }}>
        <span style={{ color }}>{status}</span>
        <span style={{ color: "#e5e7eb" }}>{percentage}%</span>
      </div>
    </div>
  );
}