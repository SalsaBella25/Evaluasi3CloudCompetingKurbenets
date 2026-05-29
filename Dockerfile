# Menggunakan base image Node.js versi ringan berlisensi resmi alpine
FROM node:18-alpine

# Menentukan direktori kerja di dalam container nanti
WORKDIR /app

# Menyalin file konfigurasi package dependencies dahulu
COPY app/package.json ./

# Melakukan instalasi package express di dalam container
RUN npm install --production

# Menyalin seluruh kode sisa yang ada di dalam folder app lokal ke container
COPY app/ .

# Membuka jalur port ekspose internal container ke port 3000
EXPOSE 3000

# Perintah utama untuk menyalakan backend nodejs saat container di-running
CMD ["node", "server.js"]