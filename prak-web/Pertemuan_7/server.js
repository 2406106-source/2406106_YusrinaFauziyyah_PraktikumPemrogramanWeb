
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Koneksi database
const dbConfig = {
    host: "localhost",
    user: "root",
    password: "",
    database: "db_kampus"
};

let db;

async function connectDatabase() {
    try {
        db = await mysql.createConnection(dbConfig);
        console.log("Database MySQL berhasil terhubung!");
    } catch (error) {
        console.error("Koneksi database gagal:", error.message);
        process.exit(1);
    }
}

// GET: Menampilkan seluruh mahasiswa
app.get("/api/mahasiswa", async (req, res) => {
    try {
        const [rows] = await db.execute(
            "SELECT * FROM mahasiswa ORDER BY id DESC"
        );
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Menambahkan mahasiswa
app.post("/api/mahasiswa", async (req, res) => {
    try {
        const { nim, nama, jurusan, email } = req.body;

        if (!nim || !nama || !jurusan || !email) {
            return res.status(400).json({
                message: "Semua data wajib diisi!"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM mahasiswa WHERE nim = ?",
            [nim]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                message: "NIM sudah terdaftar!"
            });
        }

        await db.execute(
            "INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES (?, ?, ?, ?)",
            [nim, nama, jurusan, email]
        );

        res.status(201).json({
            message: "Data mahasiswa berhasil ditambahkan!"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// PUT: Mengubah data mahasiswa
app.put("/api/mahasiswa/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nim, nama, jurusan, email } = req.body;

        if (!nim || !nama || !jurusan || !email) {
            return res.status(400).json({
                message: "Semua data wajib diisi!"
            });
        }

        const [existing] = await db.execute(
            "SELECT id FROM mahasiswa WHERE nim = ? AND id != ?",
            [nim, id]
        );

        if (existing.length > 0) {
            return res.status(409).json({
                message: "NIM sudah digunakan mahasiswa lain!"
            });
        }

        const [result] = await db.execute(
            "UPDATE mahasiswa SET nim=?, nama=?, jurusan=?, email=? WHERE id=?",
            [nim, nama, jurusan, email, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Data mahasiswa tidak ditemukan!"
            });
        }

        res.json({ message: "Data berhasil diperbarui!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE: Menghapus mahasiswa
app.delete("/api/mahasiswa/:id", async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.execute(
            "DELETE FROM mahasiswa WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Data mahasiswa tidak ditemukan!"
            });
        }

        res.json({ message: "Data berhasil dihapus!" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Menjalankan server
async function startServer() {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server berjalan di http://localhost:${PORT}`);
    });
}

startServer();
