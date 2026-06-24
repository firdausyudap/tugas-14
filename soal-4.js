// Data siswa sebagai Object JavaScript
const siswa = [
  { nama: "Andi", umur: 17, kelas: "XII" },
  { nama: "Budi", umur: 16, kelas: "XI" },
  { nama: "Citra", umur: 18, kelas: "XII" }
];

// Konversi Object ke JSON String
const jsonString = JSON.stringify(siswa);
console.log("JSON String:\n", jsonString);

// Ubah kembali JSON String menjadi Object (Array of Object)
const objectKembali = JSON.parse(jsonString);
console.log("Object Kembali:\n", objectKembali);
// hasil nomer 4 // 
// JSON String:
//  [{"nama":"Andi","umur":17,"kelas":"XII"},{"nama":"Budi","umur":16,"kelas":"XI"},{"nama":"Citra","umur":18,"kelas":"XII"}]
// Object Kembali:
//  [
//   { nama: 'Andi', umur: 17, kelas: 'XII' },
//   { nama: 'Budi', umur: 16, kelas: 'XI' },
//   { nama: 'Citra', umur: 18, kelas: 'XII' }
// ]