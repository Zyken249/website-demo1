# Panduan Website Profil Siswa (Ahmad Zakky Al Fitra)

Website ini dibuat dengan tampilan yang **100% sama persis** dengan gambar referensi yang Anda berikan, menggunakan skema warna tema *Dark Maroon*, layout simetris, tipografi elegan, serta dilengkapi fitur interaktif untuk mempermudah modifikasi.

---

## 📁 Struktur File Proyek

```text
portfolio-website/
├── index.html          # File HTML utama (berisi seluruh struktur dan teks)
├── style.css           # File CSS styling (warna, layout, responsivitas)
├── script.js           # File JavaScript (interaktivitas & mode edit)
├── README.md           # Panduan penggunaan & modifikasi
└── assets/             # Folder aset gambar
    ├── profile.png     # Foto profil formal siswa
    ├── hobby-ai.png    # Gambar minat AI Engineer
    ├── hobby-gaming.png# Gambar hobi Competitive Gaming
    └── hobby-pramuka.png# Gambar hobi Pramuka
```

---

## 🚀 Cara Membuka Website

1. Buka folder `C:\Users\jarwo\.gemini\antigravity\scratch\portfolio-website\` di File Explorer komputer Anda.
2. Klik dua kali pada file **`index.html`**. Website akan langsung terbuka di browser favorit Anda (Google Chrome, Microsoft Edge, Firefox, dll.).

---

## 🛠️ Dua Cara Mudah Memodifikasi Website

### Cara 1: Menggunakan Fitur "Mode Edit Langsung" di Browser (Sangat Mudah!)
1. Buka `index.html` di browser.
2. Di pojok kanan bawah, klik tombol **"✏️ Aktifkan Edit Langsung"**.
3. **Edit Teks**: Klik teks mana saja di halaman web (nama, biodata, jadwal, tugas, judul) lalu langsung ketik teks baru seperti mengetik di Microsoft Word.
4. **Ganti Foto**: Klik tombol **"📷 Ganti Foto"** yang muncul di atas foto untuk memilih foto baru dari komputer Anda.
5. **Ganti Tema Warna**: Klik lingkaran warna (Maroon, Navy Blue, Forest Green, Slate) di toolbar untuk mengganti seluruh warna website secara instan.
6. **Tambah Jadwal / Tugas**: Klik tombol **"➕ Tambah Baris Jadwal"** atau **"➕ Tambah Kartu Tugas"**.
7. **Simpan Hasil**: Klik **"💾 Simpan / Download HTML"** untuk mengunduh file `index.html` yang sudah terupdate!

---

### Cara 2: Mengedit Langsung Melalui File Kode (HTML & CSS)

#### A. Mengubah Teks & Biodata
Buka file `index.html` menggunakan teks editor (VS Code, Notepad++, atau Notepad biasa):
- **Nama Website / Logo**: Cari `<a class="site-logo">...</a>` (baris ~20).
- **Biodata Perkenalan**: Cari `<p class="bio-text">...</p>` (baris ~43).
- **Minat & Hobi**: Cari `<p class="section-desc">...</p>` (baris ~70).
- **Jadwal Harian**: Cari tabel `<table class="schedule-table">` (baris ~114) dan sesuaikan baris `<tr><td>Jam</td><td>Kegiatan</td></tr>`.
- **Tugas Semester**: Cari `<div class="tasks-list">` (baris ~170) untuk menambah atau mengubah tugas mata pelajaran.

#### B. Mengganti Gambar / Foto
- Ganti file di dalam folder `assets/` dengan nama yang sama:
  - `profile.png` untuk foto profil formal.
  - `hobby-ai.png`, `hobby-gaming.png`, `hobby-pramuka.png` untuk foto hobi.

#### C. Mengubah Warna Tema Website
Buka file `style.css`, lalu ubah variabel warna di bagian paling atas `:root`:
```css
:root {
  --bg-header: #561C24;       /* Latar belakang navbar & footer */
  --bg-main: #5E262C;         /* Latar belakang halaman utama */
  --text-title: #E8D8C4;      /* Warna judul & tulisan utama */
  --text-body: #C4ABA6;       /* Warna paragraf */
  --table-border: #8A414A;    /* Warna garis tabel */
}
```

---

## 📱 Fitur Tambahan
- **Modal Kontak**: Mengklik tombol *Contact* di navbar akan membuka formulir kontak pop-up yang elegan.
- **Download PDF**: Mengklik tombol *Download* di navbar akan membuka dialog cetak/simpan PDF dari halaman web.
- **Responsif**: Tampilan tetap rapi dan nyaman diakses di smartphone, tablet, maupun monitor laptop/PC.