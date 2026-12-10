# 04 · Algorithm Design: Flowchart dan Pseudocode per Fitur Wajib

**Minggu:** PTS−1 · **Dinilai di:** PTS, kriteria *Algorithm (flowchart + pseudocode)* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Algorithm Design.** Setiap Fitur Wajib ditulis sebagai langkah yang cukup kaku untuk diterjemahkan ke kode, dan cukup jelas untuk dibaca pemilik UMKM. Bagian kasus tepi melatih **Evaluation**: kamu mencari di mana algoritmamu bisa salah sebelum kodenya ada.

## 1. Yang harus ada

Untuk **setiap** Fitur Wajib (FW1, FW2, dan seterusnya, sama dengan README bagian 5), ada empat bagian:

- [ ] **Input dan output**: data apa yang masuk (nama atribut dari `03`) dan apa yang keluar, termasuk pesan galat.
- [ ] **1 flowchart Mermaid** dengan node `Mulai` dan `Selesai`, dan **minimal 1 keputusan** (belah ketupat) yang punya **tepat 2 cabang berlabel** (misalnya `Ya` dan `Tidak`).
- [ ] **Pseudocode** yang memakai **nama atribut yang sama persis** dengan model data di `03`.
- [ ] **Minimal 1 kasus tepi**, dengan hasil yang diharapkan.

Ditambah satu bagian untuk seluruh file:

- [ ] **1 uji tangan** untuk FW yang paling rumit: satu contoh input yang kamu jalankan sendiri baris demi baris sampai keluar output.

## 2. Cara mengerjakan

### 2.1 Aturan pseudocode

- Kata kunci: `JIKA ... MAKA ... SELAIN ITU`, `UNTUK SETIAP ... DALAM ...`, `SELAMA`, `KEMBALIKAN`. Nama proses ditulis `NAMA_PROSES(input)`.
- Satu langkah satu baris. Isi blok ditulis menjorok.
- Tidak ada kata yang tidak bisa diprogram: "secukupnya", "segera", "biasanya", "kalau perlu".
- Angka aturan ditulis jelas, dan asalnya ada di `03` (misalnya `estimasiHari` dari pola P2).

### 2.2 Aturan flowchart

- Oval untuk mulai dan selesai: `S(["Mulai"])`. Kotak untuk langkah: `A["Hitung total"]`. Belah ketupat untuk keputusan: `D{"Stok kurang dari 5?"}`.
- Setiap keputusan punya tepat 2 cabang berlabel: `D -- "Ya" --> ...` dan `D -- "Tidak" --> ...`. Cabang tanpa label adalah tempat bug bersembunyi.
- Perulangan digambar sebagai panah yang kembali ke keputusan sebelumnya.
- Label selalu diberi tanda kutip, dan jangan memakai `end` sebagai ID node.

### 2.3 Mencari kasus tepi

Bug paling sering muncul di batas, bukan di tengah. Tanyakan untuk setiap input:

- Bagaimana kalau kosong, nol, atau negatif?
- Bagaimana kalau tepat di batas aturan, dan satu langkah di luar batas?
- Bagaimana kalau datanya sangat banyak atau sangat besar?
- Bagaimana kalau ada dua pilihan sekaligus, atau data yang sama dimasukkan dua kali?
- Bagaimana kalau hasilnya jatuh di hari libur atau jam tutup?

Kasus tepi di sini menjadi bahan kasus uji di `05-testing.md`.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini hanya menunjukkan **satu** fitur (FW2), dan FW2 juga dipilih untuk uji tangan karena paling rumit. File milikmu memuat empat bagian untuk **setiap** FW, ditambah satu uji tangan.

### FW2 · Janji ambil otomatis

**Input:** `tglMasuk` (tanggal), `kodePekerjaan` (daftar kode), tabel `JENIS_PEKERJAAN` (`kode`, `estimasiHari`).
**Output:** `janjiAmbil` (tanggal), atau pesan galat. Kios tutup hari Minggu, jadi lama pengerjaan dihitung dalam hari kerja.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca tglMasuk dan kodePekerjaan"]
    I --> D1{"kodePekerjaan kosong?"}
    D1 -- "Ya" --> E1["Tampilkan galat: Pilih minimal satu pekerjaan"]
    E1 --> X(["Selesai"])
    D1 -- "Tidak" --> L0["lama ← 0"]
    L0 --> D2{"Masih ada kode yang belum dicek?"}
    D2 -- "Ya" --> D3{"Kode ada di JENIS_PEKERJAAN?"}
    D3 -- "Tidak" --> E2["Tampilkan galat: Pekerjaan tidak dikenal"]
    E2 --> X
    D3 -- "Ya" --> M["lama ← MAKS(lama, estimasiHari)"]
    M --> D2
    D2 -- "Tidak" --> J0["janjiAmbil ← tglMasuk; sisa ← lama"]
    J0 --> D4{"sisa > 0?"}
    D4 -- "Ya" --> J1["janjiAmbil ← janjiAmbil + 1 hari"]
    J1 --> D5{"janjiAmbil hari Minggu?"}
    D5 -- "Ya" --> D4
    D5 -- "Tidak" --> J2["sisa ← sisa - 1"]
    J2 --> D4
    D4 -- "Tidak" --> O["Tampilkan janjiAmbil"]
    O --> X
```

**Pseudocode**

```text
HITUNG_JANJI_AMBIL(tglMasuk, kodePekerjaan, JENIS_PEKERJAAN)
  JIKA kodePekerjaan kosong MAKA
    KEMBALIKAN galat "Pilih minimal satu pekerjaan"
  lama ← 0
  UNTUK SETIAP kode DALAM kodePekerjaan
    JIKA kode tidak ada di JENIS_PEKERJAAN MAKA
      KEMBALIKAN galat "Pekerjaan tidak dikenal: " + kode
    lama ← MAKS(lama, JENIS_PEKERJAAN[kode].estimasiHari)
  janjiAmbil ← tglMasuk
  sisa ← lama
  SELAMA sisa > 0
    janjiAmbil ← janjiAmbil + 1 hari
    JIKA janjiAmbil bukan hari Minggu MAKA
      sisa ← sisa - 1
  KEMBALIKAN janjiAmbil
```

`MAKS`, bukan jumlah: jam T11 (mesin dan kaca) selesai dalam 4 hari kerja, sama dengan lama mesin saja. Cek ke data `01`: dengan aturan ini, 20 dari 20 tiket contoh selesai paling lambat pada janji ambilnya.

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `kodePekerjaan` kosong | Galat "Pilih minimal satu pekerjaan"; tiket tidak disimpan | FW1: setiap tiket memuat pekerjaan |
| K2 | Masuk Sabtu, pekerjaan `KCA` (1 hari) | `janjiAmbil` = Senin, Minggu dilewati | Kios tutup Minggu (`01`) |
| K3 | Pekerjaan `MSN` dan `KCA` sekaligus | `lama` = 4, bukan 5 | Pola P2 dan tiket T11 |

**Uji tangan (FW2, fitur paling rumit):** masuk Rabu, `kodePekerjaan` = `["MSN", "KCA"]`

| Langkah | `lama` | `janjiAmbil` | `sisa` |
|---|---|---|---|
| Kode `MSN`: MAKS(0, 4) | 4 | | |
| Kode `KCA`: MAKS(4, 1) | 4 | | |
| Mulai hitung hari | 4 | Rabu | 4 |
| +1 hari | 4 | Kamis | 3 |
| +1 hari | 4 | Jumat | 2 |
| +1 hari | 4 | Sabtu | 1 |
| +1 hari, Minggu dilewati | 4 | Minggu | 1 |
| +1 hari | 4 | Senin | 0 |

Output: `janjiAmbil` = **Senin**.

## 4. Cek sebelum commit

- [ ] Setiap FW di README punya bagian di file ini.
- [ ] Setiap flowchart punya Mulai, Selesai, dan keputusan dengan dua cabang berlabel, serta tampil sebagai gambar di github.com.
- [ ] Nama atribut di pseudocode sama persis dengan model data di `03`.
- [ ] Setiap FW punya minimal 1 kasus tepi, dan ada 1 uji tangan untuk FW paling rumit yang sudah kujalankan sendiri.
- [ ] Langkah dan keputusan di flowchart sama dengan pseudocode-nya (cek diri, supaya kode nanti tidak bingung mengikuti yang mana).

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

Salin blok FW di bawah ini sekali untuk setiap FW. Nomori kasus tepi berurutan di seluruh file (K1, K2, dan seterusnya). Uji tangan ditulis sekali saja, di bagian paling bawah.

### FW1 · Data barang dan harga modal

**Input:** `kodeBarang` (teks), `namaBarang` (teks), `kategori` (teks), `hargaModal` (angka bulat, rupiah), dan tabel `BARANG`.
**Output:** satu baris `BARANG` tersimpan atau diperbarui, atau pesan galat.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca kodeBarang, namaBarang, kategori, hargaModal"]
    I --> D1{"kodeBarang atau namaBarang kosong?"}
    D1 -- "Ya" --> E1["Tampilkan galat: Kode dan nama barang wajib diisi"]
    E1 --> X(["Selesai"])
    D1 -- "Tidak" --> D2{"hargaModal bilangan bulat lebih dari 0?"}
    D2 -- "Tidak" --> E2["Tampilkan galat: Harga modal harus angka lebih dari 0"]
    E2 --> X
    D2 -- "Ya" --> D3{"kodeBarang sudah ada di BARANG?"}
    D3 -- "Ya" --> U["Perbarui namaBarang, kategori, dan hargaModal"]
    D3 -- "Tidak" --> N["Simpan barang baru"]
    U --> O["Tampilkan data barang"]
    N --> O
    O --> X
```

**Pseudocode**

```text
SIMPAN_BARANG(kodeBarang, namaBarang, kategori, hargaModal, BARANG)
  JIKA kodeBarang kosong ATAU namaBarang kosong MAKA
    KEMBALIKAN galat "Kode dan nama barang wajib diisi"
  JIKA hargaModal bukan bilangan bulat lebih dari 0 MAKA
    KEMBALIKAN galat "Harga modal harus angka lebih dari 0"
  JIKA kodeBarang sudah ada di BARANG MAKA
    BARANG[kodeBarang].namaBarang ← namaBarang
    BARANG[kodeBarang].kategori ← kategori
    BARANG[kodeBarang].hargaModal ← hargaModal
  SELAIN ITU
    TAMBAH (kodeBarang, namaBarang, kategori, hargaModal) KE BARANG
  KEMBALIKAN BARANG[kodeBarang]
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K1 | `namaBarang` kosong | Galat "Kode dan nama barang wajib diisi"; barang tidak disimpan | `03`: `namaBarang` dibaca FW1 untuk pemeriksaan per produk (P2) |
| K2 | `hargaModal` 0, negatif, atau bukan angka | Galat "Harga modal harus angka lebih dari 0"; barang tidak disimpan | FW4 menghitung `selisihRupiah` dari `hargaModal` |
| K3 | `kodeBarang` sudah ada dan `hargaModal` diubah | Baris lama diperbarui, tidak ada baris ganda | N1 no. 5: harga modal berubah tiap pembelian |

### FW2 · Catat masuk dan keluar

**Input:** `kodeBarang` (teks), `jenisMutasi` (pilihan `Masuk` atau `Keluar`), `jumlah` (angka bulat), tabel `BARANG` dan `MUTASI_STOK`.
**Output:** satu baris `MUTASI_STOK` tersimpan (dengan `kodeMutasi` baru), atau pesan galat. Stok awal dicatat sebagai mutasi `Masuk` pertama.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca kodeBarang, jenisMutasi, jumlah"]
    I --> D1{"kodeBarang ada di BARANG?"}
    D1 -- "Tidak" --> E1["Tampilkan galat: Barang belum terdaftar"]
    E1 --> X(["Selesai"])
    D1 -- "Ya" --> D2{"jumlah bilangan bulat lebih dari 0?"}
    D2 -- "Tidak" --> E2["Tampilkan galat: Jumlah harus angka lebih dari 0"]
    E2 --> X
    D2 -- "Ya" --> D3{"jenisMutasi adalah Keluar?"}
    D3 -- "Ya" --> H["stokSistem ← HITUNG_STOK_SISTEM(kodeBarang)"]
    H --> D4{"jumlah lebih dari stokSistem?"}
    D4 -- "Ya" --> E3["Tampilkan galat: Stok sistem tidak cukup"]
    E3 --> X
    D4 -- "Tidak" --> V["Simpan mutasi baru"]
    D3 -- "Tidak" --> V
    V --> O["Tampilkan kodeMutasi"]
    O --> X
```

**Pseudocode**

```text
CATAT_MUTASI(kodeBarang, jenisMutasi, jumlah, BARANG, MUTASI_STOK)
  JIKA kodeBarang tidak ada di BARANG MAKA
    KEMBALIKAN galat "Barang belum terdaftar"
  JIKA jumlah bukan bilangan bulat lebih dari 0 MAKA
    KEMBALIKAN galat "Jumlah harus angka lebih dari 0"
  JIKA jenisMutasi = "Keluar" MAKA
    stokSistem ← HITUNG_STOK_SISTEM(kodeBarang, MUTASI_STOK)
    JIKA jumlah > stokSistem MAKA
      KEMBALIKAN galat "Stok sistem tidak cukup"
  kodeMutasi ← kode unik berikutnya
  TAMBAH (kodeMutasi, kodeBarang, jenisMutasi, jumlah) KE MUTASI_STOK
  KEMBALIKAN kodeMutasi

HITUNG_STOK_SISTEM(kodeBarang, MUTASI_STOK)
  masuk ← 0
  keluar ← 0
  UNTUK SETIAP m DALAM MUTASI_STOK
    JIKA m.kodeBarang = kodeBarang MAKA
      JIKA m.jenisMutasi = "Masuk" MAKA
        masuk ← masuk + m.jumlah
      SELAIN ITU
        keluar ← keluar + m.jumlah
  KEMBALIKAN masuk - keluar
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K4 | `kodeBarang` belum terdaftar | Galat "Barang belum terdaftar"; mutasi tidak disimpan | FW1: barang harus terdaftar dulu |
| K5 | `jumlah` 0, negatif, atau bukan angka | Galat "Jumlah harus angka lebih dari 0"; mutasi tidak disimpan | Mutasi harus bermakna |
| K6 | `Keluar` tepat sama dengan `stokSistem` (stok 3, keluar 3) | Disimpan; `stokSistem` menjadi 0 | Batas aturan: boleh habis, tidak boleh negatif |
| K7 | `Keluar` melebihi `stokSistem` (stok 3, keluar 5) | Galat "Stok sistem tidak cukup"; mutasi tidak disimpan | N2 no. 1: rekap dicatat belakangan, jadi catatan masuk bisa tertinggal |

### FW3 · Stok opname dengan hitung fisik

**Input:** `tanggalOpname` (tanggal), `kodeBarang` (teks), `stokFisik` (angka bulat), tabel `BARANG`, `MUTASI_STOK`, `OPNAME`, dan `DETAIL_OPNAME`.
**Output:** satu baris `DETAIL_OPNAME` tersimpan (`kodeDetail`, `kodeOpname`, `kodeBarang`, `stokFisik`, `stokSistem`), atau pesan galat. `selisihUnit` dan `selisihRupiah` diisi FW4.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca tanggalOpname, kodeBarang, stokFisik"]
    I --> D1{"kodeBarang ada di BARANG?"}
    D1 -- "Tidak" --> E1["Tampilkan galat: Barang belum terdaftar"]
    E1 --> X(["Selesai"])
    D1 -- "Ya" --> D2{"stokFisik bilangan bulat 0 atau lebih?"}
    D2 -- "Tidak" --> E2["Tampilkan galat: Stok fisik harus angka 0 atau lebih"]
    E2 --> X
    D2 -- "Ya" --> D3{"OPNAME dengan tanggalOpname ini sudah ada?"}
    D3 -- "Ya" --> P["Pakai kodeOpname yang sudah ada"]
    D3 -- "Tidak" --> N["Buat OPNAME baru"]
    P --> D4{"kodeBarang sudah dihitung di kodeOpname ini?"}
    N --> D4
    D4 -- "Ya" --> E3["Tampilkan galat: Barang sudah dihitung di opname ini"]
    E3 --> X
    D4 -- "Tidak" --> H["stokSistem ← HITUNG_STOK_SISTEM(kodeBarang)"]
    H --> V["Simpan DETAIL_OPNAME baru"]
    V --> O["Tampilkan hasil hitung"]
    O --> X
```

**Pseudocode**

```text
HITUNG_FISIK(tanggalOpname, kodeBarang, stokFisik, BARANG, MUTASI_STOK, OPNAME, DETAIL_OPNAME)
  JIKA kodeBarang tidak ada di BARANG MAKA
    KEMBALIKAN galat "Barang belum terdaftar"
  JIKA stokFisik bukan bilangan bulat 0 atau lebih MAKA
    KEMBALIKAN galat "Stok fisik harus angka 0 atau lebih"
  JIKA ada OPNAME dengan tanggalOpname yang sama MAKA
    kodeOpname ← kodeOpname dari OPNAME itu
  SELAIN ITU
    kodeOpname ← kode unik berikutnya
    TAMBAH (kodeOpname, tanggalOpname) KE OPNAME
  JIKA ada DETAIL_OPNAME dengan kodeOpname dan kodeBarang yang sama MAKA
    KEMBALIKAN galat "Barang sudah dihitung di opname ini"
  stokSistem ← HITUNG_STOK_SISTEM(kodeBarang, MUTASI_STOK)
  kodeDetail ← kode unik berikutnya
  TAMBAH (kodeDetail, kodeOpname, kodeBarang, stokFisik, stokSistem) KE DETAIL_OPNAME
  KEMBALIKAN kodeDetail
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K8 | `stokFisik` = 0 sementara `stokSistem` = 5 | Tersimpan; FW4 nanti menghitung `selisihUnit` = -5 | TA3: barang tampak ada tetapi sudah habis (N3 no. 2) |
| K9 | `stokFisik` negatif atau bukan angka | Galat "Stok fisik harus angka 0 atau lebih"; tidak disimpan | Jumlah fisik tidak mungkin negatif |
| K10 | Barang yang sama dihitung dua kali di opname yang sama | Galat "Barang sudah dihitung di opname ini"; hitungan pertama tidak berubah | N1 no. 2: opname 4 sampai 6 jam dan kadang dibagi dua hari |

### FW4 · Selisih per barang dalam unit dan rupiah

**Input:** `kodeOpname` (teks), tabel `OPNAME`, `DETAIL_OPNAME` (`kodeBarang`, `stokFisik`, `stokSistem`), dan `BARANG` (`hargaModal`).
**Output:** `selisihUnit` dan `selisihRupiah` tersimpan di setiap baris `DETAIL_OPNAME`, daftar barang yang selisihnya tidak nol, dan `totalRupiah`. Nilai negatif berarti barang kurang (kerugian), nilai positif berarti barang lebih. Atau pesan galat.

**Flowchart**

```mermaid
flowchart TD
    S(["Mulai"]) --> I["Baca kodeOpname"]
    I --> D1{"kodeOpname ada di OPNAME?"}
    D1 -- "Tidak" --> E1["Tampilkan galat: Opname tidak ditemukan"]
    E1 --> X(["Selesai"])
    D1 -- "Ya" --> D2{"opname punya DETAIL_OPNAME?"}
    D2 -- "Tidak" --> E2["Tampilkan galat: Belum ada barang yang dihitung"]
    E2 --> X
    D2 -- "Ya" --> T["totalRupiah ← 0"]
    T --> D3{"Masih ada DETAIL_OPNAME yang belum diproses?"}
    D3 -- "Tidak" --> O["Tampilkan daftar selisih dan totalRupiah"]
    O --> X
    D3 -- "Ya" --> H["selisihUnit ← stokFisik - stokSistem; selisihRupiah ← selisihUnit dikali hargaModal"]
    H --> D4{"selisihUnit tidak sama dengan 0?"}
    D4 -- "Ya" --> M["Masukkan ke daftar selisih, tambahkan selisihRupiah ke totalRupiah"]
    D4 -- "Tidak" --> D3
    M --> D3
```

**Pseudocode**

```text
HITUNG_SELISIH(kodeOpname, OPNAME, DETAIL_OPNAME, BARANG)
  JIKA kodeOpname tidak ada di OPNAME MAKA
    KEMBALIKAN galat "Opname tidak ditemukan"
  daftar ← semua DETAIL_OPNAME dengan kodeOpname yang sama
  JIKA daftar kosong MAKA
    KEMBALIKAN galat "Belum ada barang yang dihitung"
  totalRupiah ← 0
  daftarSelisih ← daftar kosong
  UNTUK SETIAP d DALAM daftar
    d.selisihUnit ← d.stokFisik - d.stokSistem
    d.selisihRupiah ← d.selisihUnit * BARANG[d.kodeBarang].hargaModal
    JIKA d.selisihUnit tidak sama dengan 0 MAKA
      TAMBAH d KE daftarSelisih
      totalRupiah ← totalRupiah + d.selisihRupiah
  KEMBALIKAN daftarSelisih dan totalRupiah
```

**Kasus tepi**

| ID | Kasus | Hasil yang diharapkan | Sumber aturan |
|---|---|---|---|
| K11 | `stokFisik` sama dengan `stokSistem` | `selisihUnit` 0 dan `selisihRupiah` 0; tidak masuk daftar selisih | Barang yang cocok tidak perlu ditelusuri |
| K12 | `stokFisik` lebih kecil dari `stokSistem` (8 dari 10) | `selisihUnit` -2; `selisihRupiah` = -2 dikali `hargaModal`; masuk daftar selisih | N1 no. 3: selisih 14 unit, modal sekitar Rp420.000 |
| K13 | `stokFisik` lebih besar dari `stokSistem` (barang masuk belum tercatat) | `selisihUnit` positif; tampil sebagai kelebihan, bukan kerugian | N2 no. 1: pencatatan dilakukan belakangan |
| K14 | `kodeOpname` tidak ada, atau opname belum punya hitungan | Galat "Opname tidak ditemukan" atau "Belum ada barang yang dihitung" | Tidak ada data yang bisa dibandingkan |

### Uji tangan: FW4

Input yang dicoba: `kodeOpname` = `OP001`, dengan tiga baris `DETAIL_OPNAME`:

| kodeDetail | kodeBarang | hargaModal | stokFisik | stokSistem |
|---|---|---|---|---|
| D001 | BRG001 | 25000 | 8 | 10 |
| D002 | BRG002 | 18000 | 6 | 6 |
| D003 | BRG003 | 40000 | 6 | 5 |

| Langkah | `d` | `selisihUnit` | `selisihRupiah` | `totalRupiah` | `daftarSelisih` |
|---|---|---|---|---|---|
| Mulai | | | | 0 | kosong |
| D001: 8 - 10, lalu dikali 25000 | D001 | -2 | -50000 | -50000 | D001 |
| D002: 6 - 6, lalu dikali 18000 | D002 | 0 | 0 | -50000 | D001 |
| D003: 6 - 5, lalu dikali 40000 | D003 | 1 | 40000 | -10000 | D001, D003 |

Output: `daftarSelisih` = D001 dan D003, `totalRupiah` = -10000.