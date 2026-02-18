function fibonacci(n) {
  if (n === 0) {
    return [0];
  }
  if (n === 1) {
    return [0, 1];
  }

  // Rekursi untuk mengambil deret sebelumnya
  const series = fibonacci(n - 1);
  
  // Tambahkan angka baru (hasil penjumlahan dua angka terakhir) ke dalam array
  series.push(series[series.length - 1] + series[series.length - 2]);
  
  return series;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;

/**
 * Fibonacci:
Jika n = 0, balikkan [0].
Jika n = 1, balikkan [0, 1].
Untuk n > 1, fungsi memanggil dirinya sendiri untuk mendapatkan array deret sebelumnya (series),
lalu menghitung angka Fibonacci berikutnya dengan menjumlahkan dua elemen terakhir dari array tersebut,
dan memasukkannya (push) ke dalam array.
 */