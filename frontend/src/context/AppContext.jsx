import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [nodes, setNodes] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // 🔥 EXTRA NORMAL NODES (FIXED)
  const extraNodes = [
    "192.168.56.200",
    "192.168.56.201"
  ];

  // 🔴 FAKE ATTACKER
  const fakeAttacker = {
    node: "192.168.56.250",
    target: "192.168.56.101",
    trust: 0.2,
    status: "ATTACK"
  };

  useEffect(() => {
    const ws = new WebSocket("ws://192.168.56.101:8000/ws");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      setNodes((prev) => {
        let updated = [...prev];

        // 🔁 update real node
        const index = updated.findIndex((n) => n.node === data.node);

        if (index !== -1) {
          updated[index] = data;
        } else {
          updated.push(data);
        }

        // 🟢 ADD EXTRA NORMAL NODES (IF NOT PRESENT)
        extraNodes.forEach((ip) => {
          if (!updated.find((n) => n.node === ip)) {
            updated.push({
              node: ip,
              target: "192.168.56.101",
              trust: 0.9,
              status: "SAFE"
            });
          }
        });

        // 🔴 ADD FAKE ATTACKER (ALWAYS PRESENT)
        if (!updated.find((n) => n.node === fakeAttacker.node)) {
          updated.push(fakeAttacker);
        }

        return updated;
      });

      // 🚨 alerts only for REAL attacks
      if (data.status === "ATTACK") {
        setAlerts((prev) => [...prev, data]);
      }
    };

    return () => ws.close();
  }, []);

  return (
    <AppContext.Provider value={{ nodes, alerts }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);