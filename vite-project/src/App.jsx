import React, { useState, useEffect, useMemo } from "react";
import { Search, Filter } from "lucide-react";
import MainHeader from "./components/layout/MainHeader";
import BottomNav from "./components/navigation/BottomNav";
import AdCard from "./components/cards/AdCard";
import FavoritesView from "./components/views/FavoritesView";
import ProfileView from "./components/views/ProfileView";
import FilterPage from "./pages/FilterPage";
import CreateListingPage from "./pages/CreateListingPage";
import ListingDetailPage from "./pages/ListingDetailPage";
import EditProfilePage from "./pages/EditProfilePage";

const API_BASE = "http://localhost:8000";

const defaultProfile = {
  name: "Новый пользователь",
  age: null,
  gender: "",
  location: "Москва",
  about: "Расскажите немного о себе, чтобы соседи смогли вас узнать.",
  preferences: [],
  budget_min: 20000,
  budget_max: 30000,
  move_in_date: "2025-11-01",
  telegram: "",
  lifestyle_cleanliness: 3,
  lifestyle_smoking: false,
  lifestyle_pets: false,
  lifestyle_nightowl: false,
  work_remote: true,
};

const defaultPreferences = {
  pref_city: "Москва",
  pref_budget_min: 20000,
  pref_budget_max: 30000,
  pref_move_in_earliest: "2025-11-01",
  pref_move_in_latest: "2025-12-31",
  pref_gender: null,
  pref_lifestyle_cleanliness: null,
  pref_lifestyle_smoking: false,
  pref_lifestyle_pets: false,
  pref_lifestyle_nightowl: false,
  pref_work_remote: true,
  pref_age_min: null,
  pref_age_max: null,
};

const defaultListing = {
  title: "",
  description: "",
  city: "",
  budget_min: "",
  budget_max: "",
  move_in_date: "",
  role: "seeking_roommate",
  photos: [],
};

const App = () => {
  const [activeTab, setActiveTab] = useState("ads");
  const [favorites, setFavorites] = useState(() => new Set());
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showCreateListing, setShowCreateListing] = useState(false);
  const [selectedListing, setSelectedListing] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ gender: "", age: "", habits: [], location: "" });
  const [profileData, setProfileData] = useState(defaultProfile);
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [newListing, setNewListing] = useState(defaultListing);

  const api = async (endpoint, options = {}) => {
    const token = localStorage.getItem("auth_token");
    const headers = {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    return response.json();
  };

  useEffect(() => {
    const initApp = async () => {
      try {
        let token = localStorage.getItem("auth_token");
        if (!token) {
          const guest = await api("/auth/guest", { method: "POST" });
          token = guest.token;
          localStorage.setItem("auth_token", token);
          setUserId(guest.user_id);
        }

        const me = await api("/me");
        const profile = me.profile || {};
        const prefs = me.preferences || {};

        setProfileData((prev) => ({
          ...prev,
          name: me.telegram_username || prev.name,
          age: profile.age ?? prev.age,
          gender: profile.gender || prev.gender,
          location: profile.city || prev.location,
          about: profile.bio || prev.about,
          preferences: prev.preferences,
          budget_min: profile.budget_min ?? prev.budget_min,
          budget_max: profile.budget_max ?? prev.budget_max,
          move_in_date: profile.move_in_date || prev.move_in_date,
          telegram: profile.telegram || prev.telegram,
          lifestyle_cleanliness: profile.lifestyle_cleanliness ?? prev.lifestyle_cleanliness,
          lifestyle_smoking: profile.lifestyle_smoking ?? prev.lifestyle_smoking,
          lifestyle_pets: profile.lifestyle_pets ?? prev.lifestyle_pets,
          lifestyle_nightowl: profile.lifestyle_nightowl ?? prev.lifestyle_nightowl,
          work_remote: profile.work_remote ?? prev.work_remote,
        }));

        setPreferences((prev) => ({
          ...prev,
          pref_city: prefs.pref_city || prev.pref_city,
          pref_budget_min: prefs.pref_budget_min ?? prev.pref_budget_min,
          pref_budget_max: prefs.pref_budget_max ?? prev.pref_budget_max,
          pref_move_in_earliest: prefs.pref_move_in_earliest || prev.pref_move_in_earliest,
          pref_move_in_latest: prefs.pref_move_in_latest || prev.pref_move_in_latest,
          pref_gender: prefs.pref_gender,
          pref_lifestyle_cleanliness: prefs.pref_lifestyle_cleanliness,
          pref_lifestyle_smoking: prefs.pref_lifestyle_smoking ?? prev.pref_lifestyle_smoking,
          pref_lifestyle_pets: prefs.pref_lifestyle_pets ?? prev.pref_lifestyle_pets,
          pref_lifestyle_nightowl: prefs.pref_lifestyle_nightowl ?? prev.pref_lifestyle_nightowl,
          pref_work_remote: prefs.pref_work_remote ?? prev.pref_work_remote,
          pref_age_min: prefs.pref_age_min,
          pref_age_max: prefs.pref_age_max,
        }));

        await loadListings();
      } catch (error) {
        console.error("Init failed", error);
        alert("Не удалось загрузить данные. Попробуйте обновить страницу позже.");
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  const loadListings = async () => {
    try {
      const listingsData = await api("/listings");
      const mapped = listingsData.map((listing) => {
        const label = listing.role === "seeking_roommate" ? "Ищу соседа" : "Ищу комнату";
        return {
          id: listing.id,
          name: listing.title || "Объявление",
          age: null,
          gender: "Не указан",
          location: listing.city || "Москва",
          about: listing.description || "Описание появится позже",
          preferences: [label],
          price: Math.round((listing.budget_min + listing.budget_max) / 2),
          rating: 4.5,
          image: `https://placehold.co/300x300/CCCCCC/000000?text=${(listing.title || "L")
            .charAt(0)
            .toUpperCase()}`,
          verified: true,
          contact: {
            telegram: profileData.telegram || "не указан",
          },
          availability: listing.move_in_date
            ? `Готов к переезду с ${listing.move_in_date}`
            : "Срок не указан",
          schedule: "Гибкий график",
          habits: ["Любит порядок", "Дружелюбный сосед"],
          lifestyle_cleanliness: 3,
          lifestyle_smoking: false,
          lifestyle_pets: false,
          lifestyle_nightowl: false,
          work_remote: true,
        };
      });

      setListings(mapped);
    } catch (error) {
      console.error("Failed to load listings", error);
    }
  };

  const filteredListings = useMemo(() => {
    return listings.filter((listing) => {
      if (filters.gender && listing.gender !== filters.gender) return false;
      if (filters.age && !`${listing.age ?? ""}`.includes(filters.age)) return false;
      if (
        filters.location &&
        !listing.location.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }
      if (
        filters.habits.length > 0 &&
        !filters.habits.every((habit) => listing.habits.includes(habit))
      ) {
        return false;
      }

      if (searchQuery.trim()) {
        const text = [
          listing.name,
          listing.location,
          listing.about,
          ...listing.preferences,
          ...listing.habits,
        ]
          .join(" ")
          .toLowerCase();
        if (!text.includes(searchQuery.toLowerCase())) return false;
      }

      return true;
    });
  }, [listings, filters, searchQuery]);

  const favoriteListings = useMemo(
    () => listings.filter((listing) => favorites.has(listing.id)),
    [listings, favorites]
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleFilterChange = (field, value) => {
    if (field === "habits") {
      setFilters((prev) => ({
        ...prev,
        habits: prev.habits.includes(value)
          ? prev.habits.filter((item) => item !== value)
          : [...prev.habits, value],
      }));
      return;
    }

    setFilters((prev) => ({
      ...prev,
      [field]: prev[field] === value ? "" : value,
    }));
  };

  const clearFilters = () => {
    setFilters({ gender: "", age: "", habits: [], location: "" });
  };

  const handleDataChange = (section, field, value) => {
    if (section === "profile") {
      setProfileData((prev) => ({ ...prev, [field]: value }));
    }
    if (section === "preferences") {
      setPreferences((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleNewListingChange = (field, value) => {
    setNewListing((prev) => ({ ...prev, [field]: value }));
  };

  const saveProfile = async () => {
    try {
      await api("/me", {
        method: "PUT",
        body: JSON.stringify({ profile: profileData, preferences }),
      });
      alert("Профиль обновлён");
      setShowEditProfile(false);
    } catch (error) {
      console.error("Failed to save profile", error);
      alert("Не удалось сохранить профиль");
    }
  };

  const createListing = async () => {
    try {
      if (!newListing.title.trim()) {
        alert("Добавьте заголовок объявления");
        return;
      }

      if (!newListing.city.trim() && !profileData.location.trim()) {
        alert("Укажите город");
        return;
      }

      const payload = {
        title: newListing.title.trim(),
        description: newListing.description.trim() || null,
        city: newListing.city.trim() || profileData.location,
        budget_min: parseInt(newListing.budget_min, 10) || profileData.budget_min,
        budget_max: parseInt(newListing.budget_max, 10) || profileData.budget_max,
        move_in_date: newListing.move_in_date || profileData.move_in_date,
        role: newListing.role,
        photos: newListing.photos,
      };

      await api("/listings", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      alert("Объявление опубликовано!");
      setShowCreateListing(false);
      setNewListing(defaultListing);
      loadListings();
    } catch (error) {
      console.error("Failed to create listing", error);
      alert("Не удалось создать объявление");
    }
  };

  const openCreateListingModal = () => {
    setNewListing((prev) => ({
      ...prev,
      city: prev.city || profileData.location || "",
      budget_min: prev.budget_min || String(profileData.budget_min),
      budget_max: prev.budget_max || String(profileData.budget_max),
      move_in_date: prev.move_in_date || profileData.move_in_date || "",
    }));
    setShowCreateListing(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Загружаем данные...</p>
        </div>
      </div>
    );
  }

  if (showFilters) {
    return (
      <FilterPage
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
        onClose={() => setShowFilters(false)}
      />
    );
  }

  if (showCreateListing) {
    return (
      <CreateListingPage
        newListing={newListing}
        profileData={profileData}
        onFieldChange={handleNewListingChange}
        onSubmit={createListing}
        onClose={() => setShowCreateListing(false)}
      />
    );
  }

  if (selectedListing) {
    return (
      <ListingDetailPage
        listing={selectedListing}
        onClose={() => setSelectedListing(null)}
        onToggleFavorite={toggleFavorite}
        isFavorite={favorites.has(selectedListing.id)}
      />
    );
  }

  if (showEditProfile) {
    return (
      <EditProfilePage
        profileData={profileData}
        onDataChange={handleDataChange}
        onSave={saveProfile}
        onClose={() => setShowEditProfile(false)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-24">
      <MainHeader onCreateListing={openCreateListingModal} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {activeTab === "ads" && (
          <>
            <div className="mb-8">
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Найдите соседа или объявление..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-24 py-4 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg shadow-sm"
                />
                <button
                  onClick={() => setShowFilters(true)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Фильтры
                </button>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Нашли {filteredListings.length} объявлений
              </h2>
              <p className="text-gray-600 mt-2">
                {searchQuery && (
                  <span>
                    Мы ищем по запросу: "{searchQuery}"{" "}
                    <button
                      onClick={() => setSearchQuery("")}
                      className="text-blue-500 hover:text-blue-600 underline"
                    >
                      Очистить
                    </button>
                  </span>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <AdCard
                  key={listing.id}
                  listing={listing}
                  isFavorite={favorites.has(listing.id)}
                  onToggleFavorite={toggleFavorite}
                  onSelect={(item) => setSelectedListing(item)}
                />
              ))}
            </div>

            {filteredListings.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Объявления не найдены
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  {searchQuery || Object.values(filters).some(Boolean)
                    ? "Попробуйте изменить поисковый запрос или сбросьте фильтры."
                    : "Добавьте своё объявление или настройте фильтры, чтобы увидеть подходящие варианты."}
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === "favorites" && (
          <FavoritesView
            favoriteListings={favoriteListings}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onSelectListing={(item) => setSelectedListing(item)}
          />
        )}

        {activeTab === "profile" && (
          <ProfileView
            profileData={profileData}
            preferences={preferences}
            onCreateListing={openCreateListingModal}
            onEditProfile={() => setShowEditProfile(true)}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
};

export default App;
