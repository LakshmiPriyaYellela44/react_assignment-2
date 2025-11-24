import React from "react";
import "./AlertList.css";

export default function AlertList({ alerts, onClear }) {
  if (!alerts.length) return null;
  return (
    <div className="alerts">
      <div className="alerts-header">
        <strong>Kitchen Alerts</strong>
        <button onClick={onClear}>Clear</button>
      </div>
      {alerts.map((a) => (
        <div key={a.id} className={`alert alert-${a.type}`}>
          {a.message}
        </div>
      ))}
    </div>
  );
}
