import React from "react";
import { Home, Heart, User } from "lucide-react";

const tabs = [
  { id: "ads", icon: Home, label: "Объявления" },
  { id: "favorites", icon: Heart, label: "Избранное" },
  { id: "profile", icon: User, label: "Профиль" },
];

const BottomNav = ({ activeTab, onChange }) => (
  <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-3 px-8">
    <div className="flex justify-around items-center max-w-md mx-auto">
      {tabs.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className={`flex flex-col items-center px-6 py-2 rounded-2xl transition-all ${
            activeTab === id ? "text-blue-500 bg-blue-50" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <Icon className="w-6 h-6" />
          <span className="text-xs mt-1 font-medium">{label}</span>
        </button>
      ))}
    </div>
  </nav>
);

export default BottomNav;
