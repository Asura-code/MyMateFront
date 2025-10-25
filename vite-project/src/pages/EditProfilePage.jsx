import React from "react";
import { ArrowLeft, Camera } from "lucide-react";

const preferencesList = [
  "Общительный",
  "Спокойный",
  "Не курит",
  "Чистоплотный",
  "С животными",
  "Ночная активность",
];

const EditProfilePage = ({ profileData, onDataChange, onSave, onClose }) => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Назад</span>
        </button>
        <h1 className="text-lg font-bold text-gray-900">Редактирование профиля</h1>
        <div className="w-16" />
      </div>
    </header>
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="bg-white w-full rounded-3xl shadow-lg border border-gray-100 p-6 space-y-6">
        <div className="flex items-center space-x-6">
          <div className="relative">
            <img
              src="https://placehold.co/100x100/CCCCCC/000000?text=U"
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <button className="absolute bottom-0 right-0 p-2 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{profileData.name}</h4>
            <p className="text-gray-600 text-sm">{profileData.telegram || "Telegram не указан"}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Имя</label>
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => onDataChange("profile", "name", e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Возраст</label>
            <input
              type="number"
              value={profileData.age || ""}
              onChange={(e) =>
                onDataChange(
                  "profile",
                  "age",
                  e.target.value ? parseInt(e.target.value, 10) : null
                )
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">О себе</label>
          <textarea
            value={profileData.about}
            onChange={(e) => onDataChange("profile", "about", e.target.value)}
            rows="3"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Предпочтения</label>
          <div className="flex flex-wrap gap-2">
            {preferencesList.map((pref) => (
              <button
                key={pref}
                type="button"
                onClick={() => {
                  const newPrefs = profileData.preferences.includes(pref)
                    ? profileData.preferences.filter((p) => p !== pref)
                    : [...profileData.preferences, pref];
                  onDataChange("profile", "preferences", newPrefs);
                }}
                className={`px-4 py-2 rounded-2xl border-2 transition-all ${
                  profileData.preferences.includes(pref)
                    ? "border-blue-500 bg-blue-50 text-blue-600"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                {pref}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Бюджет от</label>
            <input
              type="number"
              value={profileData.budget_min}
              onChange={(e) =>
                onDataChange("profile", "budget_min", parseInt(e.target.value, 10))
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Бюджет до</label>
            <input
              type="number"
              value={profileData.budget_max}
              onChange={(e) =>
                onDataChange("profile", "budget_max", parseInt(e.target.value, 10))
              }
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-2xl font-semibold hover:bg-gray-200 transition-colors"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={onSave}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-all"
          >
            Сохранить
          </button>
        </div>
      </div>
    </div>
  </div>
);

export default EditProfilePage;
