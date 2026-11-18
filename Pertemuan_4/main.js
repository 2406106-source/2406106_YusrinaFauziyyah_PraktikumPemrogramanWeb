
// Data awal diambil dari olah_data.js
let daftarProyek = JSON.parse(localStorage.getItem("portfolioProjects")) || 
    projects.map(proyek => ({ ...proyek }));

let kategoriAktif = "Semua";

// Mengambil elemen HTML
const formProyek = document.getElementById("project-form");
const daftarContainer = document.getElementById("project-list");
const inputPencarian = document.getElementById("search-input");

// Format angka menjadi Rupiah
function rupiah(angka) {
    return formatRupiah(angka);
}

// Menyimpan data ke LocalStorage
function simpanData() {
    localStorage.setItem("portfolioProjects", JSON.stringify(daftarProyek));
}

// Mengamankan teks sebelum ditampilkan ke HTML
function escapeHTML(teks) {
    return String(teks).replace(/[&<>"']/g, karakter => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[karakter]);
}

// Memperbarui statistik proyek
function tampilkanStatistik() {
    const totalProyek = daftarProyek.length;

    const totalAnggaran = daftarProyek.reduce(
        (total, proyek) => total + Number(proyek.budget), 0
    );

    const proyekSelesai = daftarProyek.filter(
        proyek => proyek.completed
    ).length;

    document.getElementById("stat-total-projects").textContent =
        totalProyek;

    document.getElementById("stat-total-budget").textContent =
        rupiah(totalAnggaran);

    document.getElementById("stat-completed-projects").textContent =
        proyekSelesai;
}

// Menampilkan daftar proyek
function tampilkanProyek() {
    const kataKunci = inputPencarian.value.toLowerCase();

    const hasil = daftarProyek.filter(proyek => {
        const cocokNama = proyek.title.toLowerCase().includes(kataKunci);
        const cocokKategori = kategoriAktif === "Semua" ||
            proyek.category === kategoriAktif;

        return cocokNama && cocokKategori;
    });

    if (hasil.length === 0) {
        daftarContainer.innerHTML =
            "<p class='empty-message'>Proyek tidak ditemukan.</p>";
        return;
    }

    daftarContainer.innerHTML = hasil.map(proyek => `
        <article class="project-card">
            <div class="project-info">
                <h3>${escapeHTML(proyek.title)}</h3>
                <span class="category">${escapeHTML(proyek.category)}</span>
                <p>Anggaran: ${rupiah(proyek.budget)}</p>
                <p class="${proyek.completed ? "completed" : "progress"}">
                    ${proyek.completed ? "Selesai" : "Dalam Proses"}
                </p>
            </div>

            <div class="project-actions">
                <button class="btn-edit" data-action="edit"
                    data-id="${proyek.id}">Edit</button>
                <button class="btn-delete" data-action="delete"
                    data-id="${proyek.id}">Hapus</button>
            </div>
        </article>
    `).join("");
}

// Memperbarui tampilan
function renderAplikasi() {
    tampilkanStatistik();
    tampilkanProyek();
}

// Menambahkan proyek baru
formProyek.addEventListener("submit", function(event) {
    event.preventDefault();

    const proyekBaru = {
        id: Date.now(),
        title: document.getElementById("project-title").value.trim(),
        category: document.getElementById("project-category").value,
        budget: Number(document.getElementById("project-budget").value),
        completed: document.getElementById("project-completed").checked
    };

    daftarProyek.push(proyekBaru);

    simpanData();
    formProyek.reset();
    renderAplikasi();

    alert("Proyek berhasil ditambahkan!");
});

// Pencarian proyek
inputPencarian.addEventListener("input", tampilkanProyek);

// Filter kategori
document.querySelectorAll(".btn-filter").forEach(button => {
    button.addEventListener("click", function() {
        kategoriAktif = this.dataset.category;

        document.querySelectorAll(".btn-filter").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");
        tampilkanProyek();
    });
});

// Edit dan hapus proyek
daftarContainer.addEventListener("click", function(event) {
    const tombol = event.target.closest("button[data-action]");

    if (!tombol) return;

    const id = Number(tombol.dataset.id);
    const proyek = daftarProyek.find(item => item.id === id);

    if (!proyek) return;

    if (tombol.dataset.action === "delete") {
        if (confirm("Apakah kamu yakin ingin menghapus proyek ini?")) {
            daftarProyek = daftarProyek.filter(item => item.id !== id);
            simpanData();
            renderAplikasi();
        }
    }

    if (tombol.dataset.action === "edit") {
        const judul = prompt("Masukkan judul proyek:", proyek.title);

        if (judul === null) return;
        if (!judul.trim()) {
            alert("Judul proyek tidak boleh kosong!");
            return;
        }

        const anggaran = prompt(
            "Masukkan estimasi anggaran:",
            proyek.budget
        );

        if (anggaran === null) return;

        if (anggaran.trim() === "" || !Number.isFinite(Number(anggaran)) ||
            Number(anggaran) <= 0) {
            alert("Anggaran harus berupa angka lebih dari 0!");
            return;
        }

        proyek.title = judul.trim();
        proyek.budget = Number(anggaran);

        simpanData();
        renderAplikasi();

        alert("Proyek berhasil diperbarui!");
    }
});

// Menampilkan data pertama kali
renderAplikasi();
