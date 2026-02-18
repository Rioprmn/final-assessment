import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('fungsi sum harus mengembalikan hasil penjumlahan dua angka', () => {
  // Arrange
  const a = 5;
  const b = 10;
  const expectedValue = 15;

  // Act
  const result = sum(a, b);

  // Assert
  assert.strictEqual(result, expectedValue);
});

test('fungsi sum harus mengembalikan hasil yang benar untuk angka negatif', () => {
  const a = -2;
  const b = -3;
  const expectedValue = -5;

  const result = sum(a, b);

  assert.strictEqual(result, expectedValue);
});


/**
 * Import: Mengambil test dan assert dari module bawaan Node.js sesuai aturan.

Pola AAA: Menggunakan struktur Arrange (siapkan data), Act (jalankan fungsi), dan Assert (cek hasil).

Strict Equal: Memastikan hasil dari fungsi sum di index.js benar-benar sama dengan nilai yang diharapkan.
 */