import React from "react";
import "./FoodItemCard.css";

export default function FoodItemCard({ item, onServeOne, isReadOnly }) {
  const percentage = (item.quantityLeft / item.quantityTotal) * 100 || 0;

  return (
    <div className={`food-card status-${item.status}`}>
      <h3>{item.name}</h3>
      <p>Meal: {item.mealType}</p>
      <p>
        Left: {item.quantityLeft} / {item.quantityTotal}
      </p>
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${percentage}%` }} />
      </div>
      <p className={`status-badge status-${item.status}`}>
        {item.status === "available" && "Available"}
        {item.status === "low" && "About to get over!"}
        {item.status === "over" && "Finished"}
      </p>

      {!isReadOnly && (
        <button
          className="take-btn"
          onClick={() => onServeOne(item.id)}
          disabled={item.status === "over"}
        >
          Take 1 plate
        </button>
      )}
    </div>
  );
}
