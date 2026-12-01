import React from "react";

export default function BlockedList({ blocked = [] }) {
  return (
    <div style={{ padding: "16px", background: "#111827", borderRadius: "10px", border: "1px solid #1f2937" }}>
      <h3 style={{ margin: "0 0 12px 0", color: "#f9fafb" }}>Blocked Nodes</h3>
      {blocked.length === 0 ? (
        <p style={{ color: "#9ca3af", fontSize: "0.9rem" }}>No blocked IPs.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {blocked.map((ip, idx) => (
            <li
              key={idx}
              style={{
                padding: "8px 10px",
                marginBottom: "6px",
                background: "rgba(239, 68, 68, 0.12)",
                border: "1px solid rgba(239, 68, 68, 0.35)",
                borderRadius: "6px",
                color: "#fca5a5",
                fontSize: "0.85rem",
              }}
            >
              {typeof ip === "string" ? ip : ip.node}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}