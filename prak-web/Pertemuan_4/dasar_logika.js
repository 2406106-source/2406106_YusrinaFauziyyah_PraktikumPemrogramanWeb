
// Praktik Dasar Sintaks, Tipe Data, dan Arrow Function

const namaProgrammer = "Yusrina Fauziyyah";
const tahunMulai = 2022;
const tahunSekarang = new Date().getFullYear();

// Arrow Function menghitung pengalaman
const hitungPengalaman = (mulai, sekarang) => sekarang - mulai;
const masaKerja = hitungPengalaman(tahunMulai, tahunSekarang);

// Evaluasi kondisi menggunakan Ternary Operator
const statusSenioritas = masaKerja >= 2
    ? "Mid-Level Developer"
    : "Junior Developer";

console.log("=== INFORMASI PENGEMBANG ===");
console.log(`Nama       : ${namaProgrammer}`);
console.log(`Pengalaman : ${masaKerja} tahun`);
console.log(`Kategori   : ${statusSenioritas}`);

// Menguji Strict Equality dan Loose Equality
console.log("\n=== UJI PERBANDINGAN TIPE DATA ===");
console.log("10 == '10'  :", 10 == '10');
console.log("10 === '10' :", 10 === '10');
console.log("Tipe 10     :", typeof 10);
console.log("Tipe '10'   :", typeof '10');
