import React, { useMemo } from "react";
import "./UserFoodDashboard.css";
import AlertList from "../components/AlertList";
import FoodItemCard from "../components/FoodItemCard";

export default function UserFoodDashboard({ foodItems, alerts, onClearAlerts }) {
  const groupedByMeal = useMemo(() => {
    const map = {};
    for (const item of foodItems) {
      if (!map[item.mealType]) map[item.mealType] = [];
      map[item.mealType].push(item);
    }
    return map;
  }, [foodItems]);

  return (
    <div className="user-page">
      <h1>Today's Food Availability</h1>
      <AlertList alerts={alerts} onClear={onClearAlerts} />

      {Object.keys(groupedByMeal).map((meal) => (
        <section key={meal}>
          <h2>{meal}</h2>
          <div className="food-grid">
            {groupedByMeal[meal].map((item) => (
              <FoodItemCard key={item.id} item={item} isReadOnly={true} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
