const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Tugas 2 Cloud Computing</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <style>
            body {
                background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
                min-height: 100vh;
                display: flex;
                align-items: center;
                color: #ffffff;
            }
            .card {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.2);
                border-radius: 15px;
            }
            .badge-custom {
                background-color: #00d2ff;
                color: #001f3f;
                font-weight: bold;
            }
        </style>
    </head>
    <body>

        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-8 col-lg-6 text-center">
                    
                    <div class="card shadow-lg p-5 mb-4">
                        <div class="mb-4">
                            <span style="font-size: 4rem;">☁️</span>
                        </div>
                        
                        <h1 class="fw-bold mb-3 text-white">Tugas 2 Cloud Computing</h1>
                        <p class="lead text-light mb-4">Aplikasi Web Berhasil Dijalankan di Dalam Kontainer Docker Compose!</p>
                        
                        <div class="bg-dark bg-opacity-20 rounded p-3 text-start mb-4 border border-secondary">
                            <div class="row">
                                <div class="col-4 fw-bold">Nama:</div>
                                <div class="col-8 text-info">M. Ibnu</div>
                            </div>
                            <div class="row mt-2">
                                <div class="col-4 fw-bold">NPM:</div>
                                <div class="col-8 text-info">2410010254</div>
                            </div>
                            <div class="row mt-2">
                                <div class="col-4 fw-bold">Status:</div>
                                <div class="col-8"><span class="badge badge-custom">Docker Container Active</span></div>
                            </div>
                        </div>

                        <div class="text-muted small">
                            UNISKA MAB - Semester 4
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    </body>
    </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Aplikasi berjalan di http://localhost:${PORT}`);
});