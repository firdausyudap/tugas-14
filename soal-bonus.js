// 1. Data mentah dalam format JSON String
const jsonSiswa = '[{"nama":"Ari","nilai":85},{"nama":"Bima","nilai":72},{"nama":"Citra","nilai":95},{"nama":"Dewi","nilai":68},{"nama":"Eko","nilai":90}]';

function laporanKelas() {
    // 2. Menggunakan JSON.parse() untuk mengubah string menjadi Array of Object
    const siswa = JSON.parse(jsonSiswa);

    // --- LOGIKA PERHITUNGAN ---
    
    // Menghitung Jumlah Siswa
    const jumlahSiswa = siswa.length;

    // Menghitung Rata-rata Nilai
    const totalNilai = siswa.reduce((total, s) => total + s.nilai, 0);
    const rataRata = totalNilai / jumlahSiswa;

    // Mencari Nilai Tertinggi dan Terendah menggunakan Spread Operator
    const nilaiTertinggi = Math.max(...siswa.map(s => s.nilai));
    const nilaiTerendah = Math.min(...siswa.map(s => s.nilai));

    // Mencari daftar siswa yang nilainya di atas rata-rata (Filter)
    const siswaDiAtasRataRata = siswa.filter(s => s.nilai > rataRata);

    // --- MENAMPILKAN HASIL ---
    console.log("========== LAPORAN KELAS ==========");
    console.log(`Jumlah Siswa         : ${jumlahSiswa}`);
    console.log(`Rata-rata Nilai      : ${rataRata.toFixed(1)}`);
    console.log(`Nilai Tertinggi      : ${nilaiTertinggi}`);
    console.log(`Nilai Terendah       : ${nilaiTerendah}`);
    console.log("-----------------------------------");
    console.log("Siswa di atas rata-rata kelas:");
    
    siswaDiAtasRataRata.forEach((s, i) => {
        console.log(`${i + 1}. ${s.nama} (${s.nilai})`);
    });

    // 3. Menggunakan JSON.stringify()
    // Membuat object ringkasan laporan untuk dikonversi kembali ke JSON
    const ringkasanLaporan = {
        statistik: {
            total: jumlahSiswa,
            rataRata: rataRata,
            tertinggi: nilaiTertinggi,
            terendah: nilaiTerendah
        },
        unggulan: siswaDiAtasRataRata
    };

    console.log("-----------------------------------");
    console.log("Hasil Stringify Laporan (JSON):");
    console.log(JSON.stringify(ringkasanLaporan));
}

// Panggil Fungsi
laporanKelas();
