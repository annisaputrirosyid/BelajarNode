
console.log("=== BIODATA MAHASISWA ===");
console.log("Nama: Annisa Putri Rosyid");
console.log("Program Studi: Teknologi Informasi");
console.log("Universitas: Insan Pembangunan Indonesia");
console.log("NIM: 2026806005");

const http = require("http");

const server = http.createServer(function(req, res) {

    console.log("URL yang diakses:", req.url);

    const path = req.url.split("?")[0];

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (path == "/") {
        res.statusCode = 200;
        res.end("<h1>Selamat Datang di Praktikum Pemrograman Dasar</h1>");
    }

    else if (path == "/profil") {
        res.statusCode = 200;
        res.end("<h1>Profil Mahasiswa</h1><p>Nama: Annisa Putri Rosyid</p><p>Program Studi: Teknologi Informasi</p>");
    }

    else if (path == "/mata-kuliah") {
        res.statusCode = 200;
        res.end("<h1>Mata Kuliah</h1><p>Pemrograman Dasar</p><p>Basis Data</p>");
    }

    else if (path == "/kontak") {
        res.statusCode = 200;
        res.end("<h1>Kontak Mahasiswa</h1><p>Email: mahasiswa@example.com</p>");
    }

    else {
        res.statusCode = 404;
        res.end("<h1>404 - Halaman Tidak Ditemukan</h1>");
    }

});

server.listen(3001, function() {
    console.log("Server BAB 19 berjalan di port 3001...");
});
