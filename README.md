# UTS Project: DompetKu (Aplikasi Pencatat Keuangan Sederhana)

Aplikasi pencatatan transaksi keuangan pribadi (Expense Tracker) berbasis mobile yang dikembangkan menggunakan **React Native** dan **Expo**. Proyek ini dibuat untuk memenuhi syarat nilai Ujian Tengah Semester (UTS) pada mata kuliah Mobile Programming.

## 👤 Identitas Mahasiswa
* **Nama:** Risken Sitorus
* **NIM:** 243303621292
* **Program Studi:** Sistem Informasi (Sistem Informasi)
* **Kampus:** Universitas Prima Indonesia (UNPRI)

---

## 📜 Deskripsi & Fitur Utama
Aplikasi **DompetKu** dirancang dengan antarmuka *Muted Light Pastel Mode* yang modern, bersih, dan ergonomis bagi mata. Fitur yang berhasil diimplementasikan:
1. **Header Saldo Otomatis:** Menghitung sisa saldo secara dinamis (*real-time*) memanfaatkan metode array `.reduce()`.
2. **Form Input Transaksi Efektif:** Menggabungkan deskripsi (`ket`) dan `nominal` transaksi langsung di panel atas navigasi utama.
3. **Logika Dua Tombol Aksi:** Menggunakan opsi tombol "Pemasukan" dan "Pengeluaran" untuk identifikasi tipe data.
4. **List History Komponen:** Memakai komponen `FlatList` untuk memuat data history transaksi secara efisien.
5. **Conditional Styling (Penting):** Teks nominal otomatis berwarna **HIJAU** untuk pemasukan (`masuk`) dan berwarna **MERAH** untuk pengeluaran (`keluar`).

---

## 📸 Bukti Aplikasi Berjalan (Screenshots)

Berikut adalah bukti tangkapan layar saat aplikasi berhasil dijalankan melalui emulator/device fisik:

> **Catatan untuk Mahasiswa:** 
> 1. Ambil screenshot aplikasi kamu saat berjalan di HP/Emulator.
> 2. Simpan gambar tersebut di dalam folder project kamu (misal buat folder baru bernama `assets-screenshot` lalu simpan gambarnya di sana dengan nama `app-running.png`).
> 3. Hapus baris teks catatan ini, dan pastikan kode pemanggilan gambar di bawah ini jalurnya sudah benar.

![Bukti Aplikasi Berjalan](./image.png)

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

1. Clone repository ini ke komputer Anda:
   
```bash
   git clone <https://github.com/riskensitorus/uts>