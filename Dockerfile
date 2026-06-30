# Menggunakan image dasar Node.js versi 18
FROM node:18-alpine

# Menentukan direktori kerja di dalam kontainer
WORKDIR /app

# Menyalin package.json dan menginstall dependencies
COPY package.json ./
RUN npm install

# Menyalin seluruh kode aplikasi ke dalam kontainer
COPY . .

# Membuka port 3000
EXPOSE 3000

# Perintah untuk menjalankan aplikasi
CMD ["node", "app.js"]