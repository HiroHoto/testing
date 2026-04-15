import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Package, Plus } from "lucide-react";

export function Receive() {
  const navigate = useNavigate();
  const [productId, setProductId] = useState("");
  const [products, setProducts] = useState<string[]>([]);

  const handleAddProduct = () => {
    if (productId) {
      setProducts([...products, productId]);
      // Сброс формы
      setProductId("");
    }
  };

  const handleComplete = () => {
    if (products.length > 0) {
      alert(`Зарегистрировано товаров: ${products.length}`);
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

        <h1 className="text-3xl mb-8 text-gray-900">Приём товаров</h1>

        <div className="space-y-6">
          {/* Форма регистрации товара */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="space-y-4">
              {/* ID товара */}
              <div>
                <label htmlFor="productId" className="block text-sm text-gray-700 mb-2">
                  ID товара *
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

              <button
                onClick={handleAddProduct}
                disabled={!productId}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Добавить товар
              </button>
            </div>
          </div>

          {/* Список принятых товаров */}
          {products.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl mb-4 text-gray-900">
                Принятые товары ({products.length})
              </h2>
              <div className="space-y-3">
                {products.map((productId, index) => (
                  <div
                    key={index}
                    className="p-4 border border-gray-200 rounded-lg flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center flex-shrink-0">
                      <Package className="w-6 h-6 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">Товар #{index + 1}</h3>
                      <p className="text-sm text-gray-600">
                        ID товара: {productId}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleComplete}
                className="w-full mt-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Завершить приём ({products.length} товаров)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}