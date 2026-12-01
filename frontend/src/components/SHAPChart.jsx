import React from "react";

export default function SHAPChart({ shap = {} }) {
  const entries = Object.entries(shap || {});

  return (
    <div style={{ padding: "16px", background: "#111827", borderRadius: "10px", border: "1px solid #1f2937" }}>
      <h3 style={{ margin: "0 0 12px 0", color: "#f9fafb" }}>SHAP Feature Impact</h3>
      {entries.length === 0 ? (
        <p style={{ color: "#9ca3af", fontSize: "0.9rem" }}>Waiting for AI telemetry...</p>
      ) : (
        entries.map(([feature, value]) => {
          const num = Number(value) || 0;
          const width = Math.min(Math.abs(num) * 100, 100);
          const color = num >= 0 ? "#ef4444" : "#3b82f6";
          return (
            <div key={feature} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "#d1d5db" }}>
                <span>{feature}</span>
                <span>{num.toFixed(3)}</span>
              </div>
              <div style={{ background: "#1f2937", height: "8px", borderRadius: "4px", marginTop: "4px" }}>
                <div style={{ width: `${width}%`, height: "100%", background: color, borderRadius: "4px" }} />
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}