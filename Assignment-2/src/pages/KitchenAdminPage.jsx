import React from "react";
import "./KitchenAdminPage.css";
import { getStatus } from "../utils/foodUtils";

export default function KitchenAdminPage({ foodItems, onUpdateFood }) {
  const handleChange = (id, field, value) => {
    const num = parseInt(value, 10);
    if (isNaN(num)) return;
    onUpdateFood(id, { [field]: num });
  };

  return (
    <div className="kitchen-page">
      <h1>Kitchen Dashboard – Manage Food</h1>
      <div className="kitchen-grid">
        {foodItems.map((item) => (
          <div key={item.id} className={`food-card status-${item.status}`}>
            <h3>{item.name}</h3>
            <p>Meal: {item.mealType}</p>
            <label>
              Total:
              <input
                type="number"
                value={item.quantityTotal}
                onChange={(e) => handleChange(item.id, "quantityTotal", e.target.value)}
              />
            </label>
            <label>
              Left:
              <input
                type="number"
                value={item.quantityLeft}
                onChange={(e) => handleChange(item.id, "quantityLeft", e.target.value)}
              />
            </label>
            <p>Status: <strong>{getStatus(item)}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
}
