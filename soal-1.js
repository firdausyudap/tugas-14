const siswa = [
    {
        id: 1,
        nama: "Ari",
        umur: 17,
        nilai: 85
    },
    {
        id: 2,
        nama: "Bima",
        umur: 18,
        nilai: 72
    },
    {
        id: 3,
        nama: "Citra",
        umur: 17,
        nilai: 95
    },
    {
        id: 4,
        nama: "Dewi",
        umur: 16,
        nilai: 68
    }
];


console.log("=== DATA SELURUH SISWA ===");
siswa.forEach(orang => {
    console.log(`Nama  : ${orang.nama}`);
    console.log(`Umur  : ${orang.umur}`);
    console.log(`Nilai : ${orang.nilai}`);
    console.log("--------------------");
});




const dataJSON = JSON.stringify(siswa);
console.log("\n=== DATA DALAM BENTUK JSON ===");
console.log(dataJSON);


const dataDariJSON = JSON.parse(dataJSON);
console.log("\n=== DATA SETELAH DIUBAH KEMBALI DARI JSON ===");
console.log(dataDariJSON);


console.log("\n=== AKSES SATU OBJEK SISWA ===");
console.log("Siswa dengan ID 3:", siswa[2]);

// hasil nomer 01 //
// === DATA SELURUH SISWA ===
// Nama  : Ari
// Umur  : 17
// Nilai : 85
// --------------------
// Nama  : Bima
// Umur  : 18
// Nilai : 72
// --------------------
// Nama  : Citra
// Umur  : 17
// Nilai : 95
// --------------------
// Nama  : Dewi
// Umur  : 16
// Nilai : 68
// --------------------

// === DATA DALAM BENTUK JSON ===
// [{"id":1,"nama":"Ari","umur":17,"nilai":85},{"id":2,"nama":"Bima","umur":18,"nilai":72},{"id":3,"nama":"Citra","umur":17,"nilai":95},{"id":4,"nama":"Dewi","umur":16,"nilai":68}]

// === DATA SETELAH DIUBAH KEMBALI DARI JSON ===
// [
//   { id: 1, nama: 'Ari', umur: 17, nilai: 85 },
//   { id: 2, nama: 'Bima', umur: 18, nilai: 72 },
//   { id: 3, nama: 'Citra', umur: 17, nilai: 95 },
//   { id: 4, nama: 'Dewi', umur: 16, nilai: 68 }
// ]

// === AKSES SATU OBJEK SISWA ===
// Siswa dengan ID 3: { id: 3, nama: 'Citra', umur: 17, nilai: 95 }