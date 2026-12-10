# 03 · Pattern & Abstraction: Pola, Model Data, dan yang Diabaikan

**Minggu:** PTS−2 · **Dinilai di:** PTS, kriteria *Pattern & data lapangan* (bagian 5.1, bersama `01`) dan *Abstraction* (bagian 5.2 dan 5.3), masing-masing 15 poin

> [!TIP]
> **Pilar CT yang dilatih: Pattern Recognition dan Abstraction.** Pattern Recognition: menemukan apa yang berulang di data dan membuktikannya dengan hitungan. Abstraction: memutuskan data apa yang disimpan aplikasi, dan berani membuang sisanya dengan alasan.

## 1. Yang harus ada 

### 5.1 Pola

| Kode | Pola | Hitungan ("x dari y") | Bukti | Akibat untuk desain |
|---|---|---|---|---|
| P1 | Pencatatan stok barang masih dilakukan secara manual menggunakan buku tulis, nota supplier, dan ingatan. Barang keluar juga belum langsung mengurangi stok setiap item. | 2 dari 3 narasumber menyebut pencatatan stok masih manual atau tertunda. | N1 no. 1, N2 no. 1 | Sistem perlu menyediakan data barang dan harga modal (FW1), serta pencatatan barang masuk dan keluar (FW2). |
| P2 | Produk bibir serta mata dan alis lebih sulit diperiksa karena ukurannya kecil, memiliki banyak varian, dan mudah terselip atau berpindah tempat. | 2 dari 3 narasumber menyebut produk tersebut menjadi bagian yang paling bermasalah saat pemeriksaan stok. | N1 no. 4, N2 no. 3 | Sistem perlu menyimpan nama dan kategori setiap barang agar pemeriksaan stok dapat dilakukan berdasarkan produk (FW1, FW3). |
| P3 | Ketidaksesuaian stok diketahui saat pemeriksaan internal maupun ketika pelanggan mencari barang atau varian yang ternyata sudah habis. | 3 dari 3 narasumber melaporkan kejadian terkait ketidaksesuaian stok atau ketersediaan barang. | N1 no. 3, N2 no. 2, N3 no. 2 | Sistem perlu membandingkan stok sistem dengan stok fisik dan menghitung selisih dalam unit serta rupiah (FW3, FW4). |

### 5.2 Model Data

**ERD (Entity Relationship Diagram):**

```mermaid
erDiagram
    BARANG ||--o{ MUTASI_STOK : memiliki
    BARANG ||--o{ DETAIL_OPNAME : diperiksa
    OPNAME ||--o{ DETAIL_OPNAME : mencatat

    BARANG {
        string kodeBarang PK
        string namaBarang
        string kategori
        int hargaModal
    }

    MUTASI_STOK {
        string kodeMutasi PK
        string kodeBarang FK
        string jenisMutasi
        int jumlah
    }

    OPNAME {
        string kodeOpname PK
        date tanggalOpname
    }

    DETAIL_OPNAME {
        string kodeDetail PK
        string kodeOpname FK
        string kodeBarang FK
        int stokFisik
        int stokSistem
        int selisihUnit
        int selisihRupiah
    }
```

**Hubungan Antarentitas:**

1. BARANG dengan MUTASI_STOK: satu barang dapat memiliki banyak catatan stok masuk dan keluar.
2. BARANG dengan DETAIL_OPNAME: satu barang dapat diperiksa berkali-kali.
3. OPNAME dengan DETAIL_OPNAME: satu kegiatan opname dapat mencatat banyak barang.

**Daftar Atribut:**

| Entitas | Atribut | Tipe | Contoh Nilai | Digunakan oleh |
|---|---|---|---|---|
| BARANG | kodeBarang (PK) | String | BRG001 | FW1 |
| BARANG | namaBarang | String | Lipstik | FW1 |
| BARANG | kategori | String | Kosmetik | FW1 |
| BARANG | hargaModal | Integer | 25000 | FW1, FW4 |
| MUTASI_STOK | kodeMutasi (PK) | String | M001 | FW2 |
| MUTASI_STOK | kodeBarang (FK) | String | BRG001 | FW2 |
| MUTASI_STOK | jenisMutasi | String | Masuk | FW2 |
| MUTASI_STOK | jumlah | Integer | 10 | FW2 |
| OPNAME | kodeOpname (PK) | String | OP001 | FW3 |
| OPNAME | tanggalOpname | Date | 2026-08-05 | FW3 |
| DETAIL_OPNAME | kodeOpname (FK) | String | OP001 | FW3 |
| DETAIL_OPNAME | kodeBarang (FK) | String | BRG001 | FW3 |
| DETAIL_OPNAME | stokFisik | Integer | 8 | FW3 |
| DETAIL_OPNAME | stokSistem | Integer | 10 | FW4 |
| DETAIL_OPNAME | selisihUnit | Integer | -2 | FW4 |
| DETAIL_OPNAME | selisihRupiah | Integer | -50000 | FW4 |

### **5.3 Yang sengaja diabaikan**

| Hal | Alasan (tunjuk data, pola, atau FW) |
|---|---|
| Data pribadi pelanggan | Tidak dibutuhkan karena FW1 sampai FW4 berfokus pada pengelolaan barang, pencatatan mutasi stok, dan pemeriksaan stok. |
| Sistem pembayaran dan transaksi kasir | Tidak menjadi fokus karena P1 menunjukkan masalah utama terdapat pada pencatatan stok yang masih manual dan tertunda. |
| Promosi dan pemasaran produk | Tidak berhubungan langsung dengan kebutuhan sistem karena P2 dan P3 berfokus pada pemeriksaan barang serta ketidaksesuaian jumlah stok. |

## 2. Cara mengerjakan

### 2.1 Mencari pola

1. **Hitung per kategori.** Berapa transaksi per jenis barang, per hari, per kanal? Berapa narasumber yang menyebut kejadian yang sama?
2. **Bandingkan kelompok.** Kalau ada baris bermasalah, apa yang sama di antara baris-baris itu dan berbeda dari baris lain?
3. **Cari kata "selalu" dan "tidak pernah"** di datamu, lalu buktikan dengan hitungan.
4. **Tulis penyebutnya.** "5 janji meleset" tidak berarti apa-apa tanpa "dari berapa". Hitung sendiri, misalnya dengan `COUNTIF` di spreadsheet atau mencentang baris satu per satu.

AI sering salah menghitung dari tabel yang ditempel. Kalau kamu memakai AI untuk menghitung, cocokkan hasilnya dengan hitunganmu sendiri, lalu catat di `prompt-journal.md`.

### 2.2 Membuat model data

1. Tulis kata benda yang muncul di Fitur Wajib dan pola. Itu calon **entitas** (tiket, menu, kamar) dan **atribut** (nomor, harga, status).
2. Untuk setiap atribut, tanya: **FW mana yang membaca atau mengubahnya?** Tidak ada jawaban berarti atribut itu dibuang.
3. Pilih satu **kunci** per entitas: nilai yang tidak mungkin sama untuk dua data (nomor tiket, kode menu). Nama orang bukan kunci.
4. Pakai nama atribut yang sama persis di `04-algorithm.md` dan di kode. Format yang dianjurkan: `camelCase`, misalnya `janjiAmbil`.

### 2.3 Memilih yang diabaikan

Abstraksi yang baik terlihat dari apa yang dibuang. Calon yang biasa dibuang: data yang tidak dibaca FW, detail yang tidak mengubah keputusan, dan data pribadi yang tidak perlu.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**, memakai 20 transaksi contoh di `01-data-lapangan.md`. **Data fiktif untuk keperluan pembelajaran.** Hari ke-7 adalah Minggu, kios tutup; "hari kerja" berarti Senin sampai Sabtu.

### Pola

| Kode | Pola | Hitungan | Bukti | Akibat untuk desain |
|---|---|---|---|---|
| P1 | Ganti baterai dan ganti tali selesai di hari masuk dan tidak pernah tertukar. | 11 dari 20 tiket selesai di hari masuk (8 baterai, 3 tali); 0 dari 11 tertukar | T01, T03, T05, T07, T09, T10, T12, T14, T17, T18, T20 | Tiket bernomor (FW1) hanya untuk 9 jam yang menginap. |
| P2 | Janji ambil selalu "dua hari lagi" (Minggu digeser ke Senin), apa pun pekerjaannya. Pekerjaan mesin selalu meleset, kaca tidak pernah. | Janji "dua hari" pada 9 dari 9 jam menginap. Mesin meleset 5 dari 5, lama nyata 3 sampai 4 hari kerja. Kaca meleset 0 dari 4, lama nyata 1 hari kerja | Mesin: T02, T06, T11, T15, T19. Kaca: T04, T08, T13, T16 | Atribut `estimasiHari` per jenis pekerjaan, diambil dari lama terlama yang teramati: mesin 4, kaca 1. Dipakai FW2. |
| P3 | Semua jam yang tertukar atau hampir tertukar adalah jam menginap berciri analog hitam bertali kulit. | 4 dari 9 jam yang menginap berciri analog hitam bertali kulit, dan keempatnya terlibat dalam 2 kejadian tertukar atau hampir tertukar. 0 dari 11 jam yang selesai di tempat terlibat | Tertukar: T02 dan T06; T15 dan T16. Menginap lain: T04, T08, T11, T13, T19 | Ciri jam tidak bisa menjadi pengenal. Setiap jam menginap diberi `noTiket` unik (FW1). |

### Model data

```mermaid
erDiagram
    TIKET }o--|{ JENIS_PEKERJAAN : "memuat"
    TIKET {
        string noTiket PK "D-005, tidak pernah dipakai ulang"
        string panggilan
        string noWa
        string ciriJam
        string kodePekerjaan "daftar kode, satu atau lebih"
        date tglMasuk
        date janjiAmbil "hasil FW2"
        string status "menginap, siap, diambil"
    }
    JENIS_PEKERJAAN {
        string kode PK
        string nama
        int estimasiHari "hari kerja"
    }
```

Satu tiket memuat satu atau lebih jenis pekerjaan; satu jenis pekerjaan bisa muncul di banyak tiket.

| Entitas | Atribut | Tipe | Contoh nilai | Dipakai oleh |
|---|---|---|---|---|
| TIKET | `noTiket` (PK) | teks | `D-005` | FW1, FW3, P3 |
| TIKET | `panggilan` | teks | `Bu Sum` | FW1, FW3 |
| TIKET | `noWa` | teks | `628xxxxxxxxxx` (disamarkan di dokumen ini) | Bonus (pesan wa.me) |
| TIKET | `ciriJam` | teks | `analog perak, rantai` | FW1 (keterangan, bukan pengenal; P3) |
| TIKET | `kodePekerjaan` | daftar teks | `["MSN", "KCA"]` | FW2 |
| TIKET | `tglMasuk` | tanggal | Jumat, hari ke-5 | FW2 |
| TIKET | `janjiAmbil` | tanggal | Rabu, hari ke-10 (hasil FW2) | FW2, FW3 |
| TIKET | `status` | teks | `menginap` (pilihan: `menginap`, `siap`, `diambil`) | FW3 |
| JENIS_PEKERJAAN | `kode` (PK) | teks | `MSN` | FW2 |
| JENIS_PEKERJAAN | `nama` | teks | `Servis mesin` | FW1 |
| JENIS_PEKERJAAN | `estimasiHari` | angka | `4` | FW2, P2 |

Contoh nilai TIKET diambil dari satu tiket, T11 (tiket menginap kelima, jadi `D-005`). Di aplikasi, tanggal disimpan sebagai tanggal kalender; di dokumen ini ditulis sebagai "hari ke-" supaya cocok dengan data `01`.

Isi tabel `JENIS_PEKERJAAN`: `BAT` ganti baterai 0, `TLI` ganti tali 0, `KCA` ganti kaca 1, `MSN` servis mesin 4 (hari kerja). Pekerjaan baterai dan tali tetap ada di tabel karena jam yang menginap bisa juga minta ganti baterai.

### Yang sengaja diabaikan

| Hal | Alasan |
|---|---|
| Jam yang selesai di tempat (baterai, tali) tidak diberi tiket | P1: 11 dari 20 selesai di hari masuk dan 0 tertukar. Tiket untuk mereka hanya menambah antrean ketik. |
| Merek dan model jam | Tidak ada di nota dan tidak dibaca FW1 sampai FW3. `ciriJam` cukup sebagai keterangan. |
| Pelanggan sebagai entitas sendiri (riwayat servis per orang) | Tidak ada FW yang membutuhkan riwayat. `panggilan` dan `noWa` cukup disimpan di tiket. |
| Biaya servis | Tetap ditulis di nota kertas Pak Darto. Tidak dibaca FW1 sampai FW3. |

## 4. Cek sebelum commit

- [ ] Ada 3 pola, masing-masing dengan hitungan "x dari y", kode bukti, dan akibat untuk desain.
- [ ] Hitungan sudah kucocokkan sendiri dengan data di `01`, bukan hanya dari jawaban AI.
- [ ] Ada 2 entitas dengan masing-masing 3 atribut bertipe, contoh nilai, dan 1 kunci.
- [ ] Setiap atribut punya isian "Dipakai oleh".
- [ ] Ada 3 hal yang sengaja diabaikan, masing-masing dengan alasan.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### 5.1 Pola

| Kode | Pola | Hitungan ("x dari y") | Bukti | Akibat untuk desain |
|---|---|---|---|---|
| P1 | `<isi>` | `<isi>` | `<isi: kode N atau T>` | `<isi: FW, atribut, atau aturan>` |
| P2 | `<isi>` | `<isi>` | `<isi>` | `<isi>` |
| P3 | `<isi>` | `<isi>` | `<isi>` | `<isi>` |

### 5.2 Model data

Diagram (dianjurkan). Ganti nama entitas dan atribut:

```mermaid
erDiagram
    ENTITAS_A ||--o{ ENTITAS_B : "isi hubungan"
    ENTITAS_A {
        string kodeA PK
        string atribut2
        int atribut3
    }
    ENTITAS_B {
        string kodeB PK
        string kodeA
        date atribut3
    }
```

Hubungan antarentitas (satu kalimat): `<isi>`

| Entitas | Atribut | Tipe | Contoh nilai | Dipakai oleh |
|---|---|---|---|---|
| `<isi>` | `<isi>` (PK) | `<isi>` | `<isi>` | `<isi: FW, Bonus, atau pola>` |
| `<isi>` | `<isi>` | `<isi>` | `<isi>` | `<isi>` |
| `<isi>` | `<isi>` | `<isi>` | `<isi>` | `<isi>` |
| `<isi>` | `<isi>` (PK) | `<isi>` | `<isi>` | `<isi>` |
| `<isi>` | `<isi>` | `<isi>` | `<isi>` | `<isi>` |
| `<isi>` | `<isi>` | `<isi>` | `<isi>` | `<isi>` |

### 5.3 Yang sengaja diabaikan

| Hal | Alasan (tunjuk data, pola, atau FW) |
|---|---|
| `<isi>` | `<isi>` |
| `<isi>` | `<isi>` |
| `<isi>` | `<isi>` |
