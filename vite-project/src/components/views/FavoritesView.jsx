import React from "react";
import { Heart } from "lucide-react";
import AdCard from "../cards/AdCard";

const FavoritesView = ({ favoriteListings, favorites, onToggleFavorite, onSelectListing }) => (
  <div>
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-900">Избранные объявления</h2>
      <p className="text-gray-600 mt-2">
        {favoriteListings.length > 0
          ? `Вы сохранили ${favoriteListings.length} объявл${
              favoriteListings.length === 1 ? "ение" : "ения"
            } для быстрого доступа.`
          : "Добавляйте понравившихся соседей в избранное, чтобы не потерять их."}
      </p>
    </div>

    {favoriteListings.length === 0 ? (
      <div className="bg-white rounded-3xl border border-dashed border-gray-200 p-10 text-center">
        <Heart className="w-10 h-10 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Пока пусто</h3>
        <p className="text-gray-600">
          Перейдите во вкладку «Объявления» и нажмите на сердце, чтобы добавить жильё или соседа в избранное.
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteListings.map((listing) => (
          <AdCard
            key={listing.id}
            listing={listing}
            isFavorite={favorites.has(listing.id)}
            onToggleFavorite={onToggleFavorite}
            onSelect={onSelectListing}
          />
        ))}
      </div>
    )}
  </div>
);

export default FavoritesView;
