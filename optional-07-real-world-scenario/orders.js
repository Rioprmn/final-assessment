// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
let orders = [];

// TODO: selesaikan fungsi addOrder
function addOrder(customerName, items) {
  const totalPrice = items.reduce((acc, item) => acc + item.price, 0);
  const newOrder = {
    id: generateUniqueId(),
    customerName: customerName,
    items: items,
    totalPrice: totalPrice,
    status: 'Menunggu',
  };
  orders.push(newOrder);
}

// TODO: selesaikan fungsi updateOrderStatus
function updateOrderStatus(orderId, status) {
  const order = orders.find((o) => o.id === orderId);
  if (order) {
    order.status = status;
  }
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
function calculateTotalRevenue() {
  return orders
    .filter((order) => order.status === 'Selesai')
    .reduce((total, order) => total + order.totalPrice, 0);
}

// TODO: selesaikan fungsi deleteOrder
function deleteOrder(id) {
  orders = orders.filter((order) => order.id !== id);
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };


/**
 * orders: Diinisialisasi sebagai array kosong [] untuk menampung objek pesanan.
addOrder:
Menggunakan reduce untuk menghitung totalPrice dari array items.
Membuat objek pesanan baru dengan status default 'Menunggu' dan ID unik.
updateOrderStatus: Menggunakan find untuk mencari objek pesanan berdasarkan ID, lalu mengubah nilai properti status-nya.

calculateTotalRevenue:
Pertama, melakukan filter untuk hanya mengambil pesanan yang berstatus 'Selesai'.
Kedua, melakukan reduce untuk menjumlahkan totalPrice dari pesanan-pesanan yang sudah difilter tersebut.
deleteOrder: Menggunakan filter untuk membuat array baru yang tidak berisi pesanan dengan ID yang ingin dihapus, lalu memperbarui variabel orders.
 */