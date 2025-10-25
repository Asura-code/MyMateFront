import React from "react";
import { ArrowLeft } from "lucide-react";

const CreateListingPage = ({
  newListing,
  profileData,
  onFieldChange,
  onSubmit,
  onClose,
}) => (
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
        <h1 className="text-lg font-bold text-gray-900">Создание объявления</h1>
        <div className="w-16" />
      </div>
    </header>
    <div className="max-w-3xl mx-auto px-4 py-6">
      <div className="bg-white w-full rounded-3xl p-6 shadow-lg border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Роль объявления *
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onFieldChange("role", "seeking_roommate")}
              className={`p-4 rounded-2xl border-2 transition-all ${
                newListing.role === "seeking_roommate"
                  ? "border-blue-500 bg-blue-50 text-blue-600"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              Ищу соседа
            </button>
            <button
              type="button"
              onClick={() => onFieldChange("role", "seeking_room")}
              className={`p-4 rounded-2xl border-2 transition-all ${
                newListing.role === "seeking_room"
                  ? "border-blue-500 bg-blue-50 text-blue-600"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              Ищу комнату
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Заголовок *
          </label>
          <input
            type="text"
            placeholder="Например: ищу соседа в центре"
            value={newListing.title}
            onChange={(e) => onFieldChange("title", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Описание
          </label>
          <textarea
            placeholder="Расскажите подробнее о жилье и о себе..."
            value={newListing.description}
            onChange={(e) => onFieldChange("description", e.target.value)}
            rows="4"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Город *
          </label>
          <input
            type="text"
            placeholder={profileData.location || "Москва"}
            value={newListing.city}
            onChange={(e) => onFieldChange("city", e.target.value)}
            autoComplete="off"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Бюджет от *
            </label>
            <input
              type="number"
              placeholder={profileData.budget_min ? String(profileData.budget_min) : "20000"}
              value={newListing.budget_min}
              onChange={(e) => onFieldChange("budget_min", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Бюджет до *
            </label>
            <input
              type="number"
              placeholder={profileData.budget_max ? String(profileData.budget_max) : "30000"}
              value={newListing.budget_max}
              onChange={(e) => onFieldChange("budget_max", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Дата переезда
          </label>
          <input
            type="date"
            value={newListing.move_in_date}
            onChange={(e) => onFieldChange("move_in_date", e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
          >
            Отменить
          </button>
          <button
            type="button"
            onClick={onSubmit}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
          >
            Опубликовать
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default CreateListingPage;
