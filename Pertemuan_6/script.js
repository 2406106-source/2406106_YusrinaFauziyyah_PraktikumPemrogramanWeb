
// File: script.js

document.addEventListener("DOMContentLoaded", () => {

    // 1. Mengambil elemen HTML
    const btnFetch = document.querySelector("#btnFetch");
    const statusMessage = document.querySelector("#statusMessage");
    const userList = document.querySelector("#userList");

    // 2. Fungsi untuk mengambil data pengguna
    const fetchUsers = async () => {

        // Menampilkan status loading
        btnFetch.disabled = true;
        statusMessage.textContent = "Sedang memuat data dari server...";
        statusMessage.className = "status-msg";
        userList.innerHTML = "";

        try {
            // Mengirim permintaan ke API
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );

            // Memeriksa respons server
            if (!response.ok) {
                throw new Error(
                    `Gagal mengambil data! Status HTTP: ${response.status}`
                );
            }

            // Mengubah respons menjadi JSON
            const users = await response.json();

            // Menampilkan pesan berhasil
            statusMessage.textContent =
                `Berhasil memuat ${users.length} data pengguna!`;

            // Menampilkan data pengguna
            renderUsers(users);

        } catch (error) {

            // Menangani kesalahan
            statusMessage.textContent =
                `Gagal memuat data: ${error.message}`;

            statusMessage.className = "status-msg error";

        } finally {

            // Mengaktifkan kembali tombol
            btnFetch.disabled = false;
        }
    };

    // 3. Fungsi menampilkan kartu pengguna
    const renderUsers = (users) => {

        userList.innerHTML = "";

        users.forEach(user => {

            const card = document.createElement("div");
            card.className = "user-card";

            card.innerHTML = `
                <div class="user-name">${user.name}</div>
                <div class="user-email">${user.email}</div>
                <div class="user-company">${user.company.name}</div>
            `;

            userList.appendChild(card);
        });
    };

    // 4. Menambahkan event klik pada tombol
    btnFetch.addEventListener("click", fetchUsers);

});
