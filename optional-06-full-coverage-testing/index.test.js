import { test, describe } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

describe('Pengujian Fungsi sum', () => {
  
  test('harus mengembalikan hasil penjumlahan yang benar untuk dua angka positif', () => {
    // Jalur normal: a dan b adalah angka positif
    const result = sum(5, 10);
    assert.strictEqual(result, 15);
  });

  test('harus mengembalikan 0 jika salah satu argumen bukan tipe data number', () => {
    // Jalur validasi tipe data (typeof a/b !== 'number')
    assert.strictEqual(sum('5', 10), 0);
    assert.strictEqual(sum(5, null), 0);
    assert.strictEqual(sum(undefined, 10), 0);
    assert.strictEqual(sum(true, 5), 0);
  });

  test('harus mengembalikan 0 jika salah satu argumen adalah angka negatif', () => {
    // Jalur validasi angka negatif (a < 0 || b < 0)
    assert.strictEqual(sum(-1, 5), 0);
    assert.strictEqual(sum(5, -10), 0);
    assert.strictEqual(sum(-5, -5), 0);
  });

  test('harus mengembalikan hasil yang benar jika argumen bernilai 0', () => {
    // Jalur batas (edge case) angka nol
    assert.strictEqual(sum(0, 10), 10);
    assert.strictEqual(sum(10, 0), 10);
    assert.strictEqual(sum(0, 0), 0);
  });

});

/**
 * Positif (Success Path): Menguji a + b jika keduanya angka positif.
Tipe Data (Type Guard): Menguji kondisi if (typeof a !== 'number' || typeof b !== 'number'). Kita memberikan string, null, dan undefined untuk memastikan ia mengembalikan 0.
Angka Negatif: Menguji kondisi if (a < 0 || b < 0). Memastikan jika ada angka di bawah nol, hasilnya adalah 0.
Edge Case: Menguji angka 0 untuk memastikan logika perbandingan < 0 bekerja dengan benar (nol tidak dianggap negatif).
 */