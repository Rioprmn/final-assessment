function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;


/**
 * Factorial: Menggunakan base case n === 0 atau 1 yang mengembalikan 1.
 *  Jika tidak, fungsi memanggil dirinya sendiri.
 */