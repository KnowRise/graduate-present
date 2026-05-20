# One Page Graduate Web App

---

## 1. Alur Interaksi (User Journey)

* **Fase 1: The Booting Screen (CLI Mode)**
* Saat URL dibuka, layar hitam pekat. Muncul teks hijau/putih ala terminal Linux/DOS yang mengetik sendiri (*auto-typing effect*).
* Teksnya bisa sengaja dibuat personal atau lucu, misalnya:
```bash
[OK] Loading graduation_vibes.sys...
[OK] Initializing memory_drive_0.bin...
[OK] Detecting core_affection_level: OVERFLOW
[WARN] Low photo count detected, compensating with high effort...

Enter password to access [Nama Adik Kelas]'s Desktop: _

```


* Kamu bisa kasih *input password* sederhana (misal: tanggal kelulusannya, atau nama panggilannya). Begitu enter ditekan dan benar, layar langsung *glitch transition* masuk ke Desktop.


* **Fase 2: The Retro Desktop (GUI Mode)**
* Layar berubah jadi warna hijau teal khas Windows 95/98 (Hex code: `#008080`).
* Di pojok kiri atas, ada 3 atau 4 ikon *pixelated* yang bisa di-*double-click* (atau di-tap kalau dia buka lewat HP).



---

## 2. Detail Ikon Desktop & Isinya

Kunci dari konsep ini adalah memecah foto yang sedikit dan ucapan kamu ke dalam ikon-ikon terpisah agar terasa seperti mengeksplorasi isi komputer.

### Ikon 1: `baca_ini_dulu.txt` (Ikon Notepad)

* **Tampilan:** Jendela *pop-up* ala Notepad Windows jadul (ada tombol minimize, maximize, close di pojok kanan atas, tapi fungsionalitasnya sederhana).
* **Isi:** Ini tempat ucapan kelulusan utama dari kamu. Tulis surat yang personal, sebutkan analogi terima kasih karena dia pernah ngasih gambar wajah dulu, dan berikan petuah/selamat buat kelulusannya sekarang.

### Ikon 2: `galeri_memori.exe` atau `galeri_foto/` (Ikon Folder)

* **Tampilan:** Jendela *pop-up* explorer yang menampilkan file-file gambar di dalamnya (misal: `foto1.jpg`, `foto2.jpg`).
* **Isi:** Karena foto kamu sedikit, tampilkan dalam bentuk *grid list* kecil. Ketika salah satu file gambar diklik, akan terbuka jendela *pop-up* baru lagi yang menampilkan foto tersebut dalam ukuran penuh, lengkap dengan deskripsi singkat (caption) di bawah fotonya ala aplikasi pencitraan jadul.

### Ikon 3: `surprise.mp3` atau `media_player.exe` (Ikon Winamp/Pemutar Musik)

* **Tampilan:** Replikasi mini dari Winamp jadul atau Windows Media Player 9.
* **Isi:** Pasang lagu kelulusan atau lagu yang punya *vibes* nostalgia. Begitu musik dimainkan, buat animasi *audio visualizer* bar (bisa pakai CSS animation sederhana) biar desktop-nya terasa "hidup".

### Ikon 4: `trash_bin` (Recycle Bin)

* **Isi:** Taruh file rusak atau coretan lucu di dalamnya sebagai *easter egg*. Misal teks bertuliskan: *"Isi pikiran saat mikirin ide kado ini yang sempat mau bikin foto hujan tapi gak jadi karena dinasihati Chat-GPT."* Ini bakal jadi *joke* internal yang seru.

---

## 3. Komponen Teknologinya (Stack & Styling)

Kamu tidak perlu membuat CSS jadul ini dari nol karena itu bakal memakan waktu lama. Manfaatkan library yang sudah ada untuk mempercepat *styling*, lalu modifikasi sesuai kebutuhan kamu:

* **UI Framework/CSS:**
* Gunakan **98.css** atau **XP.css** (ini CSS library open-source yang didesain khusus untuk bikin tampilan persis Windows 98/XP hanya dengan kelas-kelas HTML standar). Sangat menghemat waktu.


* **Framework:** Next.js atau React biasa.
* **State Management (Penting):**
* Kamu butuh `useState` di React untuk mengatur jendela mana yang sedang terbuka (`isOpen`), jendela mana yang sedang aktif di depan (`zIndex`), dan posisi koordinat jendela kalau kamu mau fiturnya bisa di-*drag* di layar (bisa pakai library `react-draggable`).


* **Penyimpanan Foto:**
* Ubah foto kamu ke `.webp`, masukkan ke folder `/public/assets/`. Beres, panggil langsung lewat *tag* `<img src="/assets/foto1.webp" />`.



---

## 4. Kenapa Ini Jauh Lebih Bagus dari Ide Awal Kamu?

1. **Aset Minim Jadi Kekuatan:** Di komputer jadul, isi folder yang cuma berisi 3 foto itu terasa wajar dan *natural*, bukan terasa "kosong".
2. **Interaktif & Eksploratif:** Si penerima kado tidak cuma melihat, tapi dia harus *booting*, mengetik *password*, melakukan *double-click*, dan membuka *file*. Rasanya seperti sedang memecahkan teka-teki kecil.
3. **Sangat Personal:** Sebagai kakak tingkat di jurusan Informatika, kado berupa "sistem operasi mini buatan sendiri" itu adalah bentuk *effort* tertinggi yang menunjukkan identitas kamu tanpa terkesan pamer berlebihan.

Sudah kebayang bentuk visualnya? Mau langsung kita bahas struktur *folder* proyeknya atau logika cara membuat jendela *pop-up* jadul itu bisa dibuka-tutup di React?

```

## 5. Teknis

1. Gunakan .env.local untuk password nya

```