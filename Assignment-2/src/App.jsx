import React, { useState, useEffect, useRef } from "react";


import Navbar from "./components/Navbar";


import MainPage from "./pages/MainPage";
import LoginForm from "./pages/LoginForm";
import SignupForm from "./pages/SignupForm";
import UserFoodDashboard from "./pages/UserFoodDashboard";
import KitchenAdminPage from "./pages/KitchenAdminPage";
import AdminPage from "./pages/AdminPage";


import { getStatus } from "./utils/foodUtils";


const initialFoodItems = [
  {
    id: 1,
    name: "Idly & Chutney",
    mealType: "Breakfast",
    quantityTotal: 50,
    quantityLeft: 5,
    status: "available",
  },
  {
    id: 2,
    name: "Veg Biryani",
    mealType: "Lunch",
    quantityTotal: 40,
    quantityLeft: 10,
    status: "available",
  },
  {
    id: 3,
    name: "Chapati & Curry",
    mealType: "Dinner",
    quantityTotal: 45,
    quantityLeft: 45,
    status: "available",
  },
  {
    id: 4,
    name: "Samosa",
    mealType: "Snacks",
    quantityTotal: 30,
    quantityLeft: 0,
    status: "available",
  },
];

export default function App() {
  
  const [page, setPage] = useState("home"); 
  const [authUsers, setAuthUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null); 
  const [foodItems, setFoodItems] = useState(initialFoodItems);
  const [alerts, setAlerts] = useState([]);

  
  const prevFoodRef = useRef(initialFoodItems);

  
  useEffect(() => {
    const prevFood = prevFoodRef.current;
    const newAlerts = [];

    foodItems.forEach((item) => {
      const prev = prevFood.find((p) => p.id === item.id);
      if (!prev) return;

      if (prev.status !== item.status) {
        if (item.status === "low") {
          newAlerts.push({
            id: Date.now(),
            type: "warning",
            message: `${item.name} is about to get over!`,
          });
        }
        if (item.status === "over") {
          newAlerts.push({
            id: Date.now(),
            type: "danger",
            message: `${item.name} is finished.`,
          });
        }
      }
    });

    if (newAlerts.length) setAlerts((prev) => [...newAlerts, ...prev]);
    prevFoodRef.current = foodItems;
  }, [foodItems]);

  
  const handleUpdateFood = (id, changes) => {
    setFoodItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updated = { ...item, ...changes };
        return { ...updated, status: getStatus(updated) };
      })
    );
  };

  
  const handleSignup = ({ name, email, password }) => {
    if (!email || !password) {
      alert("Email and password are required");
      return;
    }

    const role = email.includes("kitchen") ? "kitchen" : "user";
    const exists = authUsers.find((u) => u.email === email);
    if (exists) {
      alert("User already exists! Please login.");
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role,
    };

    setAuthUsers([...authUsers, newUser]);
    setCurrentUser(newUser);
    setPage(role === "kitchen" ? "kitchen" : "food");
  };

  
  const handleLogin = ({ email, password }) => {
    const user = authUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      alert("Invalid email or password");
      return;
    }

    setCurrentUser(user);
    setPage(user.role === "kitchen" ? "kitchen" : "food");
  };

  
  const handleExploreClick = () => {
    if (currentUser) {
      setPage(currentUser.role === "kitchen" ? "kitchen" : "food");
    } else {
      setPage("login");
    }
  };

  
  return (
    <div className="app-root">
      <Navbar currentUser={currentUser} onNavigate={setPage} />

      <main className="main-content">
        {/* MAIN LANDING PAGE */}
        {page === "home" && <MainPage onExplore={handleExploreClick} />}

        {/* LOGIN PAGE */}
        {page === "login" && (
          <LoginForm
            onLogin={handleLogin}
            onSwitchToSignup={() => setPage("signup")}
          />
        )}

        {/* SIGNUP PAGE */}
        {page === "signup" && (
          <SignupForm
            onSignup={handleSignup}
            onSwitchToLogin={() => setPage("login")}
          />
        )}

        {/* USER DASHBOARD (READ-ONLY) */}
        {page === "food" && (
          <UserFoodDashboard
            foodItems={foodItems}
            alerts={alerts}
            onClearAlerts={() => setAlerts([])}
          />
        )}

        {/* KITCHEN ADMIN PAGE (EDITABLE) */}
        {page === "kitchen" && (
          <KitchenAdminPage
            foodItems={foodItems}
            onUpdateFood={handleUpdateFood}
          />
        )}

        {/* ADMIN PAGE (JSONPlaceholder API) */}
        {page === "admin" && <AdminPage />}
      </main>
    </div>
  );
}
