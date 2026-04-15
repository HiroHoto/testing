import { useNavigate } from "react-router";
import { PlayCircle, User, Package, TrendingUp } from "lucide-react";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Шапка */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-gray-900 mb-1">Добро пожаловать!</h1>
              <p className="text-gray-600">Пункт выдачи заказов</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm text-gray-500">Сегодня</p>
                <p className="text-lg text-gray-900">25 марта 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Основной контент */}
      <div className="max-w-6xl mx-auto px-8 py-12">
        {/* Основные действия */}
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              onClick={() => navigate("/shift")}
              className="group relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-8 hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="relative z-10">
                <PlayCircle className="w-12 h-12 mb-4" />
                <h3 className="text-xl mb-2">Начать смену</h3>
                <p className="text-blue-100 text-sm">Перейти к операциям ПВЗ</p>
              </div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </button>

            <button
              onClick={() => navigate("/profile")}
              className="group relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-8 hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <div className="relative z-10">
                <User className="w-12 h-12 mb-4" />
                <h3 className="text-xl mb-2">Личный кабинет</h3>
                <p className="text-green-100 text-sm">Профиль и настройки</p>
              </div>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}