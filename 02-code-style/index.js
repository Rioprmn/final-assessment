const books = {};

function getBooks() {
  return books;
}

function getBookById(id) {
  const book = books[id];

  if (!book) {
    return null;
  }

  return book.id;
}

function saveBook(book) {
  books[book.id] = book;
}

saveBook({ id: 'book-1', name: 'Book 1' });
const myBooks = getBooks();
const myBook = getBookById('book-1');

console.log(myBooks);
console.log(myBook);


/**
 * Semicolon (;): Menambahkan titik koma di setiap akhir statement yang sebelumnya tidak ada.

Indentasi: Menyeragamkan semua indentasi menjadi 2 spasi (sebelumnya ada yang menggunakan 4 spasi atau tidak konsisten).

Variabel const: Mengubah let book dan let myBooks menjadi const karena nilainya tidak pernah diubah (reassign).

Spasi { }: Menambahkan spasi di dalam kurung kurawal pada objek books yang kosong dan saat memanggil saveBook({ id: ... }).
 */