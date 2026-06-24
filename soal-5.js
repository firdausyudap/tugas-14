// 1. Data awal dalam format JSON (String)
const dataSiswaJSON = `[
    {"nama": "Ari", "nilai": 85},
    {"nama": "Bima", "nilai": 72},
    {"nama": "Citra", "nilai": 95},
    {"nama": "Dewi", "nilai": 68},
    {"nama": "Eko", "nilai": 90}
]`;

// 2. Mengubah format JSON (String) menjadi Array of Object menggunakan JSON.parse()
const daftarSiswa = JSON.parse(dataSiswaJSON);

// 3. Logika Pengurutan (Sorting)
// Mengurutkan dari nilai tertinggi ke terendah (descending)
daftarSiswa.sort((a, b) => {
    return b.nilai - a.nilai;
});

// 4. Menampilkan hasil ranking ke console
console.log("--- DAFTAR PERINGKAT SISWA ---");
daftarSiswa.forEach((siswa, index) => {
    // Peringkat dimulai dari index + 1
    console.log(`Peringkat ${index + 1} : ${siswa.nama} (${siswa.nilai})`);
});

// 5. Mengubah kembali Array of Object yang sudah terurut menjadi JSON string menggunakan JSON.stringify()
// (Opsional: Digunakan jika data ingin dikirim kembali ke server atau disimpan)
const dataTerurutJSON = JSON.stringify(daftarSiswa, null, 2);

/* 
Komentar Penting:
- JSON.parse(): Mengubah string teks menjadi objek agar bisa diolah secara programatik.
- .sort(): Fungsi built-in untuk mengurutkan elemen array.
- b.nilai - a.nilai: Logika untuk menentukan urutan dari besar ke kecil.
- JSON.stringify(): Mengonversi objek kembali menjadi format teks (JSON).
*/
// hasil nomer 5 //
// --- DAFTAR PERINGKAT SISWA ---
// Peringkat 1 : Citra (95)
// Peringkat 2 : Eko (90)
// Peringkat 3 : Ari (85)
// Peringkat 4 : Bima (72)
// Peringkat 5 : Dewi (68)