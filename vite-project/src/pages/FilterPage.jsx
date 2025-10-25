import React from "react";
import { ArrowLeft } from "lucide-react";

const FilterPage = ({ filters, onFilterChange, onClearFilters, onClose }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900">Фильтры</h1>
        <div className="w-16" />
      </div>
    </header>
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="bg-white w-full rounded-3xl p-6 shadow-lg border border-gray-100">
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Пол</h4>
            <div className="grid grid-cols-3 gap-3">
              {["Мужчина", "Женщина", "Не важно"].map((gender) => (
                <button
                  key={gender}
                  type="button"
                  onClick={() =>
                    onFilterChange("gender", gender === "Не важно" ? "" : gender)
                  }
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    filters.gender === (gender === "Не важно" ? "" : gender)
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Возраст</h4>
            <div className="grid grid-cols-3 gap-3">
              {["20", "25", "30", "35", "40", "Не важно"].map((age) => (
                <button
                  key={age}
                  type="button"
                  onClick={() => onFilterChange("age", age === "Не важно" ? "" : age)}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    filters.age === (age === "Не важно" ? "" : age)
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Привычки</h4>
            <div className="flex flex-wrap gap-3">
              {[
                "Не курю",
                "С животными",
                "Спорт",
                "Чистота",
                "Интроверт",
              ].map((habit) => (
                <button
                  key={habit}
                  type="button"
                  onClick={() => onFilterChange("habits", habit)}
                  className={`px-4 py-3 rounded-2xl border-2 transition-all ${
                    filters.habits.includes(habit)
                      ? "border-blue-500 bg-blue-50 text-blue-600"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {habit}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Локация</h4>
            <input
              type="text"
              placeholder="Введите район или станцию..."
              value={filters.location}
              onChange={(e) => onFilterChange("location", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClearFilters}
              className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
            >
              Сбросить
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
            >
              Применить
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default FilterPage;
