// Data siswa dalam format JSON
const dataJSON = `
[
    {
        "nama": "Yuda",
        "nilai": 90
    },
    {
        "nama": "Budi",
        "nilai": 75
    },
    {
        "nama": "Andi",
        "nilai": 85
    },
    {
        "nama": "Siti",
        "nilai": 95
    }
]
`;

// Mengubah JSON menjadi Array of Object
const siswa = JSON.parse(dataJSON);

// Menentukan nilai tertinggi dan terendah
let tertinggi = siswa[0];
let terendah = siswa[0];

let totalNilai = 0;

for (const data of siswa) {
    totalNilai += data.nilai;

    if (data.nilai > tertinggi.nilai) {
        tertinggi = data;
    }

    if (data.nilai < terendah.nilai) {
        terendah = data;
    }
}

// Menghitung rata-rata
const rataRata = totalNilai / siswa.length;

// Menampilkan hasil
console.log("Siswa dengan nilai tertinggi:");
console.log(tertinggi);

console.log("Siswa dengan nilai terendah:");
console.log(terendah);

console.log("Rata-rata nilai:");
console.log(rataRata);

// Mengubah kembali ke format JSON
const hasilJSON = JSON.stringify(siswa, null, 2);

console.log("Data dalam format JSON:");
console.log(hasilJSON);
// hasil nomer 2 //
// Siswa dengan nilai tertinggi:
// { nama: 'Siti', nilai: 95 }
// Siswa dengan nilai terendah:
// { nama: 'Budi', nilai: 75 }
// Rata-rata nilai:
// 86.25
// Data dalam format JSON:
// [
//   {
//     "nama": "Yuda",
//     "nilai": 90
//   },
//   {
//     "nama": "Budi",
//     "nilai": 75
//   },
//   {
//     "nama": "Andi",
//     "nilai": 85
//   },
//   {
//     "nama": "Siti",
//     "nilai": 95
//   }
// ]