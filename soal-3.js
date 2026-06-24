// 1. Inisialisasi array of objects untuk data siswa
let siswa = [
    { id: 1, nama: "Andi", umur: 20, nilai: 85 },
    { id: 2, nama: "Budi", umur: 19, nilai: 88 },
    { id: 3, nama: "Cici", umur: 21, nilai: 92 },
    { id: 4, nama: "Dewi", umur: 20, nilai: 87 }
];

// 2. Menambahkan data siswa baru ke dalam array
siswa.push({
    id: 5,
    nama: "Eko",
    umur: 18,
    nilai: 90
});

// 3. Fungsi untuk mencari siswa berdasarkan nama
function cariSiswa(nama) {
    // Mencari siswa dengan nama yang sesuai
    const hasil = siswa.find(s => s.nama.toLowerCase() === nama.toLowerCase());
    
    // Mengembalikan hasil dalam format JSON
    return hasil ? JSON.stringify(hasil) : "Siswa tidak ditemukan";
}

// Contoh penggunaan fungsi cariSiswa
console.log(cariSiswa("Eko")); // Output: {"id":5,"nama":"Eko","umur":18,"nilai":90}
console.log(cariSiswa("Rina")); // Output: Siswa tidak ditemukan
// hasil dari nomer 3 //
// {"id":5,"nama":"Eko","umur":18,"nilai":90}
// Siswa tidak ditemukan