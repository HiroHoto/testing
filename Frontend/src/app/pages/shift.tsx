import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Send,
  Inbox,
  RotateCcw,
  Clock,
  TruckIcon,
} from "lucide-react";

export function Shift() {
  const navigate = useNavigate();

  // Массив уникальных номеров ячеек от 100 до 149
  const cellNumbers = Array.from({ length: 50 }, (_, i) => 100 + i);

  // Генерируем 50 примеров заказов с уникальными ячейками
  const orders = Array.from({ length: 50 }, (_, i) => {
    const id = i + 1;
    const phones = [
      "+7 (999) 123-45-67",
      "+7 (999) 234-56-78",
      "+7 (999) 345-67-89",
      "+7 (999) 456-78-90",
      "+7 (999) 567-89-01",
      "+7 (999) 678-90-12",
      "+7 (999) 789-01-23",
      "+7 (999) 890-12-34",
      "+7 (999) 901-23-45",
      "+7 (999) 012-34-56",
    ];
    
    const products = [
      "Смартфон Samsung A54",
      "Наушники JBL Tune",
      "Чехол для iPhone",
      "Зарядное устройство",
      "Планшет Samsung Tab",
      "Клавиатура Logitech",
      "Мышь беспроводная",
      "Монитор 24\"",
      "Внешний диск 1TB",
      "Флешка 64GB",
      "Ноутбук Lenovo",
      "Рюкзак для ноутбука",
      "Подставка для ноутбука",
      "Веб-камера Logitech",
      "Микрофон для ПК",
      "Колонки портативные",
      "Умная колонка",
      "Фитнес-браслет",
      "Смарт-часы",
      "Планшет iPad",
      "Стилус для iPad",
      "Защитное стекло",
      "Книга в твёрдом переплёте",
      "Настольная лампа",
      "Повербанк 20000mAh",
      "Кабель USB-C",
      "Переходник HDMI",
      "Карта памяти 128GB",
      "Внешний SSD 500GB",
      "Игровая мышь",
      "Коврик для мыши",
      "Геймпад",
      "Игровая клавиатура",
      "Наушники с микрофоном",
      "Сетевой фильтр",
      "Wi-Fi роутер",
      "Bluetooth адаптер",
      "Термокружка",
      "Зонт автоматический",
      "Сумка для ноутбука",
      "Органайзер для кабелей",
      "Док-станция",
      "Монитор 27\"",
      "Графический планшет",
      "Внешняя звуковая карта",
      "Студийные наушники",
      "Миди-клавиатура",
      "Поп-фильтр",
      "Стойка для микрофона",
      "Акустическая система",
    ];

    const day = Math.floor(Math.random() * 28) + 1;
    const month = Math.floor(Math.random() * 3) + 4; // апрель-июнь
    const year = 2026;

    return {
      id: `T-${1000 + id}`,
      phone: phones[Math.floor(Math.random() * phones.length)],
      name: products[Math.floor(Math.random() * products.length)],
      expiry: `${day.toString().padStart(2, '0')}.${month.toString().padStart(2, '0')}.${year}`,
      cell: cellNumbers[i],
    };
  });

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col overflow-hidden">
      {/* Шапка - фиксированная */}
      <div className="bg-white shadow-sm border-b border-gray-100 flex-shrink-0">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <button
            onClick={() => navigate("/home")}
            className="flex items-center gap-2 mb-4 text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад
          </button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl text-gray-900 mb-1">
                Рабочая смена
              </h1>
              <p className="text-gray-600">
                Выберите операцию для продолжения
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
              <Clock className="w-5 h-5 text-green-600" />
              <span className="text-green-800">
                Смена активна
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Кнопки - фиксированные */}
      <div className="max-w-6xl mx-auto px-8 py-6 flex-shrink-0">
        <div className="flex flex-row gap-6 justify-center items-stretch">
          {/* Принять */}
          <button
            onClick={() => navigate("/receive")}
            className="group relative overflow-hidden bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-green-200 hover:border-green-400 flex-1 min-w-[200px]"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-200 transition-colors mx-auto">
                <Inbox className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2 text-center">
                Принять
              </h3>
              <p className="text-gray-600 text-sm text-center">
                Регистрация новых товаров
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>

          {/* Выдать */}
          <button
            onClick={() => navigate("/issue")}
            className="group relative overflow-hidden bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-blue-200 hover:border-blue-400 flex-1 min-w-[200px]"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-200 transition-colors mx-auto">
                <Send className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2 text-center">
                Выдать
              </h3>
              <p className="text-gray-600 text-sm text-center">
                Выдача товара клиенту
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>

          {/* Возврат */}
          <button
            onClick={() => navigate("/return")}
            className="group relative overflow-hidden bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-orange-200 hover:border-orange-400 flex-1 min-w-[200px]"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-orange-200 transition-colors mx-auto">
                <RotateCcw className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2 text-center">
                Возврат
              </h3>
              <p className="text-gray-600 text-sm text-center">
                Оформление возврата товара
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>

          {/* Вернуть товар МП */}
          <button
            onClick={() => navigate("/return")}
            className="group relative overflow-hidden bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border-2 border-red-200 hover:border-red-400 flex-1 min-w-[200px]"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-200 transition-colors mx-auto">
                <TruckIcon className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl text-gray-900 mb-2 text-center">
                Вернуть товар МП
              </h3>
              <p className="text-gray-600 text-sm text-center">
                Возврат товара маркетплейсу
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </button>
        </div>
      </div>

      {/* Таблица с прокруткой - занимает всё оставшееся место */}
      <div className="max-w-6xl mx-auto px-8 pb-8 flex-1 min-h-0 w-full overflow-hidden">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 h-full flex flex-col">
          {/* Заголовок таблицы - фиксированный */}
          <div className="grid grid-cols-5 gap-4 bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b border-gray-200 text-sm font-semibold text-gray-700 uppercase tracking-wider flex-shrink-0">
            <div>ID товара</div>
            <div>Номер телефона</div>
            <div>Название товара</div>
            <div>Срок хранения</div>
            <div>Ячейка на ПВЗ</div>
          </div>

          {/* Скроллируемые строки - 50 штук */}
          <div className="overflow-y-auto flex-1">
            {orders.map((order) => (
              <div
                key={order.id}
                className="grid grid-cols-5 gap-4 px-6 py-4 border-b border-gray-100 hover:bg-blue-50 transition-colors text-gray-700"
              >
                <div className="font-mono text-sm font-medium text-blue-600">{order.id}</div>
                <div className="text-sm">{order.phone}</div>
                <div className="text-sm truncate" title={order.name}>
                  {order.name}
                </div>
                <div className="text-sm">
                  <span className="px-2 py-1 bg-orange-50 text-orange-700 rounded-md border border-orange-200">
                    {order.expiry}
                  </span>
                </div>
                <div className="text-sm font-mono bg-gray-100 px-2 py-1 rounded-md inline-block w-fit">
                  #{order.cell}
                </div>
              </div>
            ))}
          </div>
          
          {/* Счётчик записей */}
          <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 text-sm text-gray-600 flex-shrink-0">
            Всего товаров на складе: <span className="font-semibold">{orders.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}