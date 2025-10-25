import React from "react";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Star,
  Heart,
  MessageCircle,
  UserCheck,
  HomeIcon,
} from "lucide-react";

const ListingDetailPage = ({ listing, onClose, onToggleFavorite, isFavorite }) => {
  if (!listing) return null;

  return (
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
          <h1 className="text-lg font-bold text-gray-900">Подробности</h1>
          <div className="w-16" />
        </div>
      </header>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white w-full rounded-3xl max-h-[90vh] overflow-y-auto shadow-lg border border-gray-100">
          <div className="relative">
            <img src={listing.image} alt={listing.name} className="w-full h-64 object-cover" />
            <button
              onClick={onClose}
              className="absolute top-4 left-4 inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white"
            >
              <ArrowLeft className="w-4 h-4" />
              Назад
            </button>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {listing.name}
                  {listing.age ? `, ${listing.age}` : ""}
                </h2>
                <div className="flex items-center text-gray-600 mt-1">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>{listing.location}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-green-600">{listing.price} ₽</div>
                <div className="flex items-center text-yellow-500 mt-1">
                  <Star className="w-5 h-5 mr-1 fill-current" />
                  {listing.rating}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {listing.preferences.map((pref, index) => (
                <span
                  key={index}
                  className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {pref}
                </span>
              ))}
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">О жилье</h3>
                <p className="text-gray-700 leading-relaxed">{listing.about}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center text-gray-700">
                  <Calendar className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{listing.availability}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{listing.schedule}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <UserCheck className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{listing.gender}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <HomeIcon className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{listing.work_remote ? "Работаю удалённо" : "Офисный график"}</span>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Привычки</h3>
                <div className="flex flex-wrap gap-2">
                  {listing.habits.map((habit, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                      {habit}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Контакты</h3>
                <div className="flex items-center text-gray-700">
                  <MessageCircle className="w-5 h-5 mr-3 text-blue-500" />
                  <span>{listing.contact.telegram}</span>
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    if (listing.contact.telegram) {
                      window.open(
                        `https://t.me/${listing.contact.telegram.replace(/^@/, "")}`,
                        "_blank"
                      );
                    }
                  }}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-2xl font-semibold hover:shadow-lg transition-all flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Написать в Telegram
                </button>
                <button
                  onClick={() => onToggleFavorite(listing.id)}
                  className="flex-1 border-2 border-gray-200 text-gray-700 py-4 rounded-2xl font-semibold hover:border-blue-300 hover:text-blue-600 transition-all flex items-center justify-center"
                >
                  <Heart className={`w-5 h-5 mr-2 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                  {isFavorite ? "В избранном" : "В избранное"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailPage;
