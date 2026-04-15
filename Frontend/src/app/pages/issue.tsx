import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, CheckCircle } from "lucide-react";

export function Issue() {
  const navigate = useNavigate();
  const [productId, setProductId] = useState("");

  const handleIssue = () => {
    if (productId) {
      alert("Товар успешно выдан!");
      navigate("/shift");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate("/shift")}
          className="flex items-center gap-2 mb-6 text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft className="w-5 h-5" />
          Назад
        </button>

        <h1 className="text-3xl mb-8 text-gray-900">Выдача товара</h1>

        <div className="space-y-6">
          {/* Ввод ID товара */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="productId" className="block text-sm text-gray-700 mb-2">
                  ID товара
                </label>
                <input
                  id="productId"
                  type="text"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  placeholder="Введите ID товара"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Кнопка выдачи */}
          <button
            onClick={handleIssue}
            disabled={!productId}
            className="w-full py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            Выдать товар
          </button>
        </div>
      </div>
    </div>
  );
}