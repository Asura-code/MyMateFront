import React, { useMemo } from "react";

const ProfileView = ({ profileData, preferences, onCreateListing, onEditProfile }) => {
  const avatarLetter = profileData.name?.charAt(0)?.toUpperCase() || "U";

  const formatCurrency = (value) => {
    if (value === null || value === undefined || value === "") return "—";
    const numeric = Number(value);
    if (Number.isNaN(numeric)) return value;
    return `${new Intl.NumberFormat("ru-RU").format(numeric)} ₽`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;
    return date.toLocaleDateString("ru-RU");
  };

  const lifestyleBadges = useMemo(
    () =>
      [
        profileData.gender && { label: profileData.gender },
        profileData.lifestyle_cleanliness >= 4 && { label: "Люблю порядок" },
        profileData.lifestyle_smoking === false && { label: "Не курю" },
        profileData.lifestyle_pets && { label: "С животными" },
        profileData.lifestyle_nightowl && { label: "Ночная сова" },
        profileData.work_remote && { label: "Работаю удалённо" },
      ].filter(Boolean),
    [profileData]
  );

  const roommatePreferences = useMemo(
    () => [
      { label: "Город", value: preferences.pref_city || "Не выбран" },
      {
        label: "Бюджет",
        value:
          preferences.pref_budget_min || preferences.pref_budget_max
            ? `${formatCurrency(preferences.pref_budget_min)} – ${formatCurrency(
                preferences.pref_budget_max
              )}`
            : "Не указан",
      },
      {
        label: "Заселение",
        value:
          preferences.pref_move_in_earliest || preferences.pref_move_in_latest
            ? `${formatDate(preferences.pref_move_in_earliest)} – ${formatDate(
                preferences.pref_move_in_latest
              )}`
            : formatDate(profileData.move_in_date),
      },
      { label: "Пол", value: preferences.pref_gender || "Любой" },
      {
        label: "Возраст",
        value:
          preferences.pref_age_min || preferences.pref_age_max
            ? `${preferences.pref_age_min || "18"} – ${preferences.pref_age_max || "35"}`
            : "Не важен",
      },
      {
        label: "Образ жизни",
        value:
          [
            preferences.pref_lifestyle_cleanliness && "Чистоплотность",
            preferences.pref_lifestyle_smoking === false && "Без курения",
            preferences.pref_lifestyle_pets && "Любит животных",
            preferences.pref_lifestyle_nightowl && "Ночная активность",
            preferences.pref_work_remote && "Удалённая работа",
          ]
            .filter(Boolean)
            .join(" • ") || "Не важно",
      },
    ],
    [preferences, profileData.move_in_date]
  );

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white text-3xl font-semibold flex items-center justify-center shadow-lg">
            {avatarLetter}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{profileData.name}</h2>
            <p className="text-gray-600">
              {[profileData.age ? `${profileData.age} лет` : null, profileData.location]
                .filter(Boolean)
                .join(" • ")}
            </p>
            {profileData.telegram && (
              <p className="text-blue-600 mt-1">@{profileData.telegram.replace(/^@/, "")}</p>
            )}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCreateListing}
            className="px-5 py-2 rounded-2xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-blue-300 hover:text-blue-600 transition-all"
          >
            Создать объявление
          </button>
          <button
            type="button"
            onClick={onEditProfile}
            className="px-5 py-2 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:shadow-lg transition-all"
          >
            Редактировать
          </button>
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Обо мне</h3>
        <p className="text-gray-700 leading-relaxed">
          {profileData.about || "Расскажите немного о себе, чтобы подходящие соседи нашли вас быстрее."}
        </p>
        {lifestyleBadges.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {lifestyleBadges.map(({ label }) => (
              <span key={label} className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-sm font-medium">
                {label}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Финансы и заселение</h3>
          <dl className="space-y-3 text-gray-700">
            <div className="flex items-center justify-between">
              <dt>Бюджет от</dt>
              <dd className="font-semibold">{formatCurrency(profileData.budget_min)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Бюджет до</dt>
              <dd className="font-semibold">{formatCurrency(profileData.budget_max)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt>Переезд</dt>
              <dd className="font-semibold">{formatDate(profileData.move_in_date)}</dd>
            </div>
          </dl>
        </div>
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Что ценю в соседях</h3>
          {profileData.preferences.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profileData.preferences.map((pref) => (
                <span
                  key={pref}
                  className="px-4 py-1.5 rounded-full bg-purple-50 text-purple-600 text-sm font-medium"
                >
                  {pref}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              Добавьте несколько критериев — это поможет алгоритмам подобрать лучших соседей.
            </p>
          )}
        </div>
      </section>

      <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Кого я ищу</h3>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
          {roommatePreferences.map(({ label, value }) => (
            <div key={label} className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <dt className="text-sm text-gray-500">{label}</dt>
              <dd className="text-base font-semibold text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

export default ProfileView;
