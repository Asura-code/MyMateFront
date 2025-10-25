import React from "react";
import { Heart, MapPin, Check, Star, MessageCircle } from "lucide-react";

const AdCard = ({ listing, isFavorite, onToggleFavorite, onSelect }) => {
  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    onToggleFavorite(listing.id);
  };

  const handleContactClick = (event) => {
    event.stopPropagation();
    if (listing.contact?.telegram) {
      window.open(
        `https://t.me/${listing.contact.telegram.replace(/^@/, "")}`,
        "_blank"
      );
    }
  };

  return (
    <div
      className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden mb-6 transform transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
      onClick={() => onSelect(listing)}
    >
      <div className="relative">
        <img
          src={listing.image}
          alt={listing.name}
          className="w-full h-52 object-cover"
        />
        <button
          onClick={handleFavoriteClick}
          className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </button>
        {listing.verified && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-xs flex items-center font-medium">
            <Check className="w-3 h-3 mr-1" />
            Проверено
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="font-bold text-xl text-gray-900">
              {listing.name}
              {listing.age ? `, ${listing.age}` : ""}
            </h3>
            <div className="flex items-center text-gray-600 mt-1">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{listing.location}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">
              {listing.price} ₽
            </div>
            <div className="flex items-center text-yellow-500 text-sm mt-1">
              <Star className="w-4 h-4 mr-1 fill-current" />
              {listing.rating}
            </div>
          </div>
        </div>
        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{listing.about}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {listing.preferences.slice(0, 3).map((pref, index) => (
            <span
              key={index}
              className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
            >
              {pref}
            </span>
          ))}
          {listing.preferences.length > 3 && (
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
              +{listing.preferences.length - 3}
            </span>
          )}
        </div>
        <div className="flex gap-3">
          <button
            onClick={handleContactClick}
            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center hover:shadow-lg transition-all"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Написать
          </button>
          <button className="flex-1 border-2 border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:border-blue-300 hover:text-blue-600 transition-all">
            Подробнее
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdCard;
