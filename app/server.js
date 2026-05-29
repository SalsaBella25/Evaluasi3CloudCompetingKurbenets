const express = require('express');
const path = require('path');
const app = express();

// Mengambil Port dari environment variable (default: 3000)
// Ini berguna saat di-deploy ke Kubernetes agar port-nya dinamis
const port = process.env.PORT || 3000;

// Menyediakan file statis (HTML, CSS, JS) dari folder yang sama
app.use(express.static(path.join(__dirname)));

// Endpoint Health Check untuk Liveness & Readiness Probe di Kubernetes
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'UP',
        message: 'EduAkses Platform is running smoothly',
        timestamp: new Date()
    });
});

// Jalankan server
app.listen(port, () => {
    console.log(`=========================================`);
    console.log(`🚀 EduAkses App Berhasil Berjalan!`);
    console.log(`🌐 Menggunakan Port: ${port}`);
    console.log(`=========================================`);
});