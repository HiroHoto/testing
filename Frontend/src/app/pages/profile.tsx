import { useNavigate } from "react-router";
import { ArrowLeft, LogOut, UserPlus } from "lucide-react";

export function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  const handleAssignRole = () => {
    // Здесь будет логика назначения роли
    console.log("Назначить роль");
    // можно добавить navigate("/assign-role") или открыть модалку
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/home")}
          className="flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-5 h-5" />
          Назад
        </button>

        <h1 className="text-3xl mb-8 text-gray-900">Личный кабинет</h1>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <p className="text-sm text-gray-600 mb-1">Роль</p>
            <p className="text-lg text-gray-900">Операционный аналитик</p>
          </div>

          <div className="space-y-3">
            {/* Новая кнопка "Назначить роль" */}
            <button
              onClick={handleAssignRole}
              className="w-full py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              Назначить роль
            </button>

            {/* Кнопка выхода */}
            <button
              onClick={handleLogout}
              className="w-full py-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Выйти из аккаунта
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}