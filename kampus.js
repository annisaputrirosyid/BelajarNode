
const http = require("http");

const server = http.createServer(function(req, res) {

    console.log("URL yang diakses:", req.url);

    res.setHeader("Content-Type", "text/html");

    if (req.url == "/") {
        res.statusCode = 200;
        res.end("<h1>SERVER INFORMASI KAMPUS</h1><p>Selamat Datang di Website Informasi Kampus</p>");
    }

    else if (req.url == "/profil") {
        res.statusCode = 200;
        res.end("<h1>Profil Kampus</h1><p>Universitas Insan Pembangunan Indonesia</p>");
    }

    else if (req.url == "/akademik") {
        res.statusCode = 200;
        res.end("<h1>Informasi Akademik</h1><p>Informasi kegiatan akademik mahasiswa</p>");
    }

    else if (req.url == "/mahasiswa") {
        res.statusCode = 200;
        res.end("<h1>Informasi Mahasiswa</h1><p>Halaman informasi mahasiswa</p>");
    }

    else if (req.url == "/kontak") {
        res.statusCode = 200;
        res.end("<h1>Kontak Kampus</h1><p>Universitas Insan Pembangunan Indonesia</p>");
    }

    else {
        res.statusCode = 404;
        res.end("<h1>404 - Halaman Tidak Ditemukan</h1>");
    }

});

server.listen(3000, function() {
    console.log("Server Informasi Kampus berjalan di port 3000...");
});
