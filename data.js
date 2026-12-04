// Единственный файл, который нужно править: товары, цены, номер WhatsApp, адрес.
window.SHOP = {
  whatsapp: "77000000000", // без плюса и пробелов, пример: 77011234567
  pickup: {
    ru: "г. Город, ул. Улица, 1 (укажите реальный адрес)",
    kk: "Қала, Көше, 1 (нақты мекенжайды жазыңыз)",
  },
  brands: { bafuri: "Bafuri", yunitto: "Yunitto" },
  cats: {
    c1: { ru: "Категория 1", kk: "1-санат" },
    c2: { ru: "Категория 2", kk: "2-санат" },
    c3: { ru: "Категория 3", kk: "3-санат" },
  },
  // img: "img/имя.jpg" — положите фото в папку img; без img показывается заглушка
  products: [
    { id: 1, brand: "bafuri", cat: "c1", price: 4500, name: { ru: "Товар Bafuri 1", kk: "Bafuri тауары 1" } },
    { id: 2, brand: "bafuri", cat: "c1", price: 6200, name: { ru: "Товар Bafuri 2", kk: "Bafuri тауары 2" } },
    { id: 3, brand: "bafuri", cat: "c2", price: 8900, name: { ru: "Товар Bafuri 3", kk: "Bafuri тауары 3" } },
    { id: 4, brand: "bafuri", cat: "c3", price: 12500, name: { ru: "Товар Bafuri 4", kk: "Bafuri тауары 4" } },
    { id: 5, brand: "yunitto", cat: "c1", price: 3900, name: { ru: "Товар Yunitto 1", kk: "Yunitto тауары 1" } },
    { id: 6, brand: "yunitto", cat: "c2", price: 7400, name: { ru: "Товар Yunitto 2", kk: "Yunitto тауары 2" } },
    { id: 7, brand: "yunitto", cat: "c2", price: 9800, name: { ru: "Товар Yunitto 3", kk: "Yunitto тауары 3" } },
    { id: 8, brand: "yunitto", cat: "c3", price: 15000, name: { ru: "Товар Yunitto 4", kk: "Yunitto тауары 4" } },
  ],
};
