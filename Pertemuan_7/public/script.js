
const form = document.getElementById("formMahasiswa");
const tbody = document.getElementById("dataMahasiswa");
const search = document.getElementById("search");

let daftarMahasiswa = [];

async function ambilData() {
    try {
        const response = await fetch("/api/mahasiswa");

        if (!response.ok) {
            throw new Error("Gagal mengambil data mahasiswa");
        }

        daftarMahasiswa = await response.json();
        tampilkanData();
    } catch (error) {
        tbody.innerHTML = `
            <tr><td colspan="6">${error.message}</td></tr>
        `;
    }
}

function tampilkanData(kataKunci = "") {
    const hasil = daftarMahasiswa.filter(m =>
        m.nama.toLowerCase().includes(kataKunci.toLowerCase()) ||
        m.nim.toLowerCase().includes(kataKunci.toLowerCase())
    );

    document.getElementById("totalMahasiswa").textContent =
        daftarMahasiswa.length;

    if (hasil.length === 0) {
        tbody.innerHTML = `
            <tr><td colspan="6">Data mahasiswa tidak ditemukan.</td></tr>
        `;
        return;
    }

    tbody.innerHTML = hasil.map((m, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHTML(m.nim)}</td>
            <td>${escapeHTML(m.nama)}</td>
            <td>${escapeHTML(m.jurusan)}</td>
            <td>${escapeHTML(m.email)}</td>
            <td>
                <button class="btn-edit" onclick="editData(${m.id})">
                    Edit
                </button>
                <button class="btn-delete" onclick="hapusData(${m.id})">
                    Hapus
                </button>
            </td>
        </tr>
    `).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = document.getElementById("id").value;

    const data = {
        nim: document.getElementById("nim").value.trim(),
        nama: document.getElementById("nama").value.trim(),
        jurusan: document.getElementById("jurusan").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    const url = id
        ? `/api/mahasiswa/${id}`
        : "/api/mahasiswa";

    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const hasil = await response.json();

        if (!response.ok) {
            alert(hasil.message);
            return;
        }

        alert(hasil.message);
        form.reset();
        resetForm();
        await ambilData();
    } catch (error) {
        alert("Terjadi kesalahan: " + error.message);
    }
});

function editData(id) {
    const mahasiswa = daftarMahasiswa.find(m => m.id === id);

    if (!mahasiswa) return;

    document.getElementById("id").value = mahasiswa.id;
    document.getElementById("nim").value = mahasiswa.nim;
    document.getElementById("nama").value = mahasiswa.nama;
    document.getElementById("jurusan").value = mahasiswa.jurusan;
    document.getElementById("email").value = mahasiswa.email;

    document.getElementById("judulForm").textContent = "Edit Mahasiswa";
    document.getElementById("btnSimpan").textContent = "Perbarui Data";
    document.getElementById("btnBatal").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function hapusData(id) {
    if (!confirm("Apakah kamu yakin ingin menghapus data ini?")) {
        return;
    }

    try {
        const response = await fetch(`/api/mahasiswa/${id}`, {
            method: "DELETE"
        });

        const hasil = await response.json();

        if (!response.ok) {
            alert(hasil.message);
            return;
        }

        alert(hasil.message);
        await ambilData();
    } catch (error) {
        alert("Terjadi kesalahan: " + error.message);
    }
}

function resetForm() {
    document.getElementById("id").value = "";
    document.getElementById("judulForm").textContent = "Tambah Mahasiswa";
    document.getElementById("btnSimpan").textContent = "Simpan Data";
    document.getElementById("btnBatal").hidden = true;
}

document.getElementById("btnBatal").addEventListener("click", () => {
    form.reset();
    resetForm();
});

search.addEventListener("input", () => {
    tampilkanData(search.value);
});

ambilData();
