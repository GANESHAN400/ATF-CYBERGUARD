import { useEffect, useState, useRef, useMemo, memo } from "react";
import ForceGraph2D from "react-force-graph-2d";

// 🛡️ MEMOIZED TO PREVENT FLICKER
const NetworkGraph = memo(({ isLive }) => {
  const fgRef = useRef();
  const serverIP = "192.168.56.101";
  const [activeNodes, setActiveNodes] = useState([]);
  const hasAnimated = useRef(false);

  // Ref to track live status inside intervals without re-triggering them
  const liveStatus = useRef(isLive);
  useEffect(() => { liveStatus.current = isLive; }, [isLive]);

  const basePool = ["192.168.56.200", "192.168.56.201", "192.168.56.202", "192.168.56.203", "192.168.56.204"];
  const attackerIP = "192.168.56.102";

  // 🟢 STEP 1: INITIAL ENTRY
  useEffect(() => {
    if (hasAnimated.current) return;
    let i = 0;
    const initial = [];
    const interval = setInterval(() => {
      if (!liveStatus.current) return; // Freeze if server stopped
      if (i < basePool.length) {
        initial.push({ id: basePool[i], role: "User" });
        setActiveNodes([...initial]);
        i++;
      } else {
        hasAnimated.current = true;
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  // 🔄 STEP 2: RANDOM JOIN/LEAVE (Users Only)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!liveStatus.current || !hasAnimated.current) return; // Freeze check

      setActiveNodes((prev) => {
        let updated = [...prev];
        // Remove only a USER node
        if (updated.length > 3 && Math.random() < 0.4) {
          const userIndices = updated.map((n, idx) => n.role === "User" ? idx : -1).filter(idx => idx !== -1);
          if (userIndices.length > 0) {
            updated.splice(userIndices[Math.floor(Math.random() * userIndices.length)], 1);
          }
        }
        // Add a User
        if (updated.length < 6 && Math.random() < 0.6) {
          const available = basePool.filter((ip) => !updated.find((n) => n.id === ip));
          if (available.length > 0) {
            updated.push({ id: available[Math.floor(Math.random() * available.length)], role: "User" });
          }
        }
        return updated;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // 🔴 STEP 3: ATTACKER (360 Degree Entry)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!liveStatus.current || !hasAnimated.current) return; // Freeze check

      setActiveNodes((prev) => {
        let updated = [...prev];
        const exists = updated.find((n) => n.id === attackerIP);
        if (!exists && Math.random() < 0.5) {
          const angle = Math.random() * Math.PI * 2;
          updated.push({ id: attackerIP, role: "Attacker", x: Math.cos(angle) * 300, y: Math.sin(angle) * 300 });
        } else if (exists && Math.random() < 0.5) {
          updated = updated.filter((n) => n.id !== attackerIP);
        }
        return updated;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 🔥 STABLE GRAPH DATA
  const graphData = useMemo(() => {
    const nodes = [{ id: serverIP, role: "Server", fx: 0, fy: 0 }];
    const links = [];
    activeNodes.forEach((n) => {
      nodes.push(n);
      links.push({ source: serverIP, target: n.id });
    });
    return { nodes, links };
  }, [activeNodes]);

  const getColor = (role) => {
    if (role === "Attacker") return "#ff4d4d";
    if (role === "Server") return "#00d2ff";
    return "#39ff14"; 
  };

  return (
    <div style={{ height: "90vh", width: "100%", marginTop: "-50px" }}>
      <ForceGraph2D
        ref={fgRef}
        graphData={graphData}
        d3AlphaDecay={isLive ? 0.02 : 1} // ❄️ PHYSICS FREEZE
        d3VelocityDecay={isLive ? 0.3 : 1}
        d3Force={(force) => {
          force.force("charge").strength(-1000); 
          force.force("link").distance(200);     
          force.force("center").strength(1);
        }}
        nodeCanvasObject={(node, ctx, globalScale) => {
          const label = node.role;
          const fontSize = 14 / globalScale; 
          const color = getColor(node.role);
          const size = node.role === "Server" ? 10 : 7; 

          ctx.beginPath();
          ctx.arc(node.x, node.y, size * 1.8, 0, 2 * Math.PI, false);
          ctx.shadowBlur = 15; ctx.shadowColor = color;
          ctx.fillStyle = "rgba(0, 0, 0, 0)"; ctx.fill();

          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
          ctx.fillStyle = color; ctx.fill();

          ctx.font = `bold ${fontSize}px Inter, sans-serif`;
          ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillStyle = color;
          ctx.fillText(label, node.x, node.y - size - 8);
          
          ctx.font = `${fontSize * 0.8}px monospace`;
          ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
          ctx.fillText(node.id, node.x, node.y + size + 10);
        }}
        linkColor={() => "rgba(255, 255, 255, 0.2)"}
        linkWidth={2}
        linkDirectionalParticles={isLive ? 2 : 0} 
        cooldownTicks={100}
        onEngineStop={() => fgRef.current.zoomToFit(400, 150)} 
        enableZoomInteraction={isLive}
        enablePanInteraction={isLive}
        enableNodeDrag={isLive}
      />
    </div>
  );
});

export default NetworkGraph;