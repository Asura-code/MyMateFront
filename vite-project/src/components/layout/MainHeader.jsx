import React from "react";
import { Home, Plus } from "lucide-react";

const MainHeader = ({ onCreateListing }) => (
  <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center">
          <Home className="w-8 h-8 text-blue-500 mr-3" />
          <h1 className="text-xl font-bold text-gray-900">MyMate</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={onCreateListing}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Добавить объявление
          </button>
        </div>
      </div>
    </div>
  </header>
);

export default MainHeader;
