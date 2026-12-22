# AI Prompt Journal

**Minggu:** sepanjang proyek, dari kickoff sampai PAS · **Dinilai di:** PTS, kriteria *AI Prompt Journal* (30 poin) dan PAS, kriteria *AI Prompt Journal lanjutan* (15 poin)

> [!TIP]
> **Pilar CT yang dilatih: Evaluation**, ditambah pilar apa pun yang sedang kamu kerjakan saat bertanya ke AI. AI boleh dipakai sebebasnya. Nilaimu datang dari **menemukan dan membuktikan** kesalahannya, bukan dari seberapa sering kamu bertanya.

## 1. Yang harus ada

**Sampai PTS (rilis `v-pts`)**

- [ ] **Minimal 5 entri**, termasuk **minimal 3 kesalahan AI** yang ditemukan dan dikoreksi dengan bukti (aturannya di bawah).

**Sampai PAS (rilis `v-pas`)**

- [ ] **Minimal 3 entri baru** setelah rilis `v-pts`, termasuk **minimal 1 kesalahan AI baru** yang ditemukan dan dikoreksi dengan bukti.

**Setiap entri** memuat tujuh bagian ini, dengan urutan ini: **Tanggal · Tujuan · Prompt · Ringkasan jawaban AI · Penilaian saya · Koreksi & alasan · Pilar CT.**

**Satu entri dihitung sebagai "kesalahan AI dikoreksi"** kalau memenuhi ketiganya:

1. Penilaian saya: `salah` atau `kurang`.
2. Koreksi & alasan menulis **jawaban yang benar** dan **bukti pemeriksaan** yang bisa diulang orang lain: output kode yang kamu jalankan, kode baris data dari `01` (misalnya T05), uji tangan, atau jawaban narasumber.
3. Koreksi itu **dipakai**: sebut file atau commit tempat hasil koreksinya ada.

Penilaian `salah` atau `kurang` tanpa bukti tidak dihitung sebagai kesalahan AI. Dosen boleh menanyakan entri mana pun saat tanya jawab PAS, jadi tulis hanya yang benar-benar kamu alami dan pahami.

Anjuran (tidak dinilai sebagai minimum): sebarkan entri PTS ke minimal 3 pilar CT berbeda, supaya AI dipakai di setiap tahap blueprint, bukan hanya untuk kode.

## 2. Cara mengerjakan

1. **Tulis entri saat itu juga**, bukan di akhir minggu. Prompt dan jawabannya cepat terlupa.
2. **Salin prompt persis** seperti yang kamu kirim. Sebut nama tool AI-nya di awal. Prompt yang sangat panjang boleh dipotong dengan `[...]`, asal bagian pentingnya tetap ada.
3. **Ringkas jawaban AI** dengan kalimatmu sendiri, maksimal 5 kalimat. Kode boleh ditempel kalau pendek.
4. **Periksa sebelum menilai.** Jalankan kodenya, hitung ulang dari datamu, atau telusuri pseudocode-nya dengan satu contoh. Jangan menilai `benar` hanya karena jawabannya terdengar meyakinkan.
5. **Pilih satu pilar CT** yang paling dilatih di entri itu: Decomposition, Pattern Recognition, Abstraction, Algorithm Design, atau Evaluation.
6. Isi tabel rekap di bagian 5 setiap kali menambah entri.

Kesalahan AI yang sering ditemukan mahasiswa:

- Salah menghitung dari tabel yang ditempel ("7 dari 20", padahal 5).
- Mengarang jawaban narasumber atau data yang terdengar masuk akal.
- Flowchart dengan keputusan yang hanya punya satu cabang, atau cabang tanpa label.
- Memakai nama atribut yang tidak ada di model datamu.
- Kode yang lulus untuk contoh biasa tetapi gagal di kasus tepi: input kosong, data dihapus, hari libur.
- Menyebut sumber atau angka statistik yang tidak bisa dicek.

## 3. Contoh pengisian

> [!NOTE]
> Kasus netral **Servis Jam Tangan Pak Darto**. **Data fiktif untuk keperluan pembelajaran.** Contoh ini adalah satu entri fase PTS. Kesalahan AI-nya halus: kodenya berjalan tanpa error dan lulus untuk contoh biasa.

### J03 · Nomor tiket otomatis untuk FW1

**Tanggal:** `<tanggal sesi kerja>`, minggu PTS−1

**Tujuan:** Mendapatkan cara membuat nomor tiket berikutnya untuk FW1, lalu menuliskannya di pseudocode FW1.

**Prompt:**

> (tool AI: `<nama tool>`) Saya membuat aplikasi tiket servis jam untuk kios kecil. Data tiket disimpan di localStorage sebagai array objek dengan atribut noTiket, panggilan, ciriJam. Buatkan fungsi JavaScript buatNoTiket(daftarTiket) yang menghasilkan nomor tiket berikutnya dengan format D-001, D-002, dan seterusnya. Nomor tiket tidak boleh dipakai ulang.

**Ringkasan jawaban AI:** AI memberi fungsi yang mengambil panjang daftar tiket, menambah 1, lalu menambahkan nol di depan. Menurut AI, nomornya "selalu bertambah sehingga tidak akan dipakai ulang".

```js
function buatNoTiket(daftarTiket) {
  const urut = daftarTiket.length + 1;
  return "D-" + String(urut).padStart(3, "0");
}
```

**Penilaian saya:** salah

**Koreksi & alasan:**

Nomor hanya bertambah selama tidak ada tiket yang dihapus. Saya menyalin fungsi dari AI ke file `uji-tiket.js`, menambahkan tiga baris di bawah ini (satu tiket dihapus), lalu menjalankan `node uji-tiket.js`:

```js
let daftar = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];
daftar = daftar.filter((t) => t.noTiket !== "D-002"); // D-002 dihapus (salah input)
console.log(buatNoTiket(daftar)); // nomor baru
```

Output: `D-003`. Nomor itu sudah dipakai jam lain. Di kios, label kertas D-003 masih terikat di jam lama, jadi dua jam berlabel sama: persis masalah jam tertukar di pola P3.

Ada dua cara memperbaiki, dan masing-masing sendirian masih bolong:

- "Nomor terbesar di data + 1": kalau tiket terakhir (D-003) yang dihapus, nomor D-003 keluar lagi.
- Penghitung `nomorTerakhir` yang hanya naik: kalau cadangan JSON diimpor di HP lain, penghitung di HP itu masih 0, jadi nomor D-001 keluar lagi padahal sudah ada di data.

Koreksinya memakai keduanya: nomor baru = yang terbesar di antara `nomorTerakhir` dan nomor di data, ditambah 1. `nomorTerakhir` disimpan di koleksi data yang sama (misalnya koleksi `pengaturan`), supaya ikut terekspor. Saya menjalankan `node koreksi-tiket.js`:

```js
const assert = require("node:assert");

// Versi koreksi: lanjut dari yang terbesar di antara penghitung dan nomor yang ada di data
function nomorDari(noTiket) {
  return Number(noTiket.slice(2)); // "D-017" menjadi 17
}

function buatNoTiket(daftarTiket, nomorTerakhir) {
  let terbesar = nomorTerakhir;
  for (const t of daftarTiket) {
    terbesar = Math.max(terbesar, nomorDari(t.noTiket));
  }
  const urut = terbesar + 1;
  return { noTiket: "D-" + String(urut).padStart(3, "0"), nomorTerakhir: urut };
}

const tiga = [{ noTiket: "D-001" }, { noTiket: "D-002" }, { noTiket: "D-003" }];

// 1. D-002 dihapus
let daftar = tiga.filter((t) => t.noTiket !== "D-002");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 2. Tiket terakhir (D-003) dihapus: nomor D-003 tidak boleh keluar lagi
daftar = tiga.filter((t) => t.noTiket !== "D-003");
assert.strictEqual(buatNoTiket(daftar, 3).noTiket, "D-004");

// 3. Cadangan diimpor di HP lain: penghitung di HP itu masih 0
assert.strictEqual(buatNoTiket(tiga, 0).noTiket, "D-004");

// 4. Lewat 999
assert.strictEqual(buatNoTiket([{ noTiket: "D-999" }], 999).noTiket, "D-1000");
assert.strictEqual(buatNoTiket([{ noTiket: "D-1000" }], 0).noTiket, "D-1001");

console.log("semua uji lulus");
```

Output: `semua uji lulus`. Keempat uji mewakili hapus di tengah, hapus tiket terakhir, impor di HP lain, dan nomor di atas 999. Koreksi ini dipakai di pseudocode FW1 (`04-algorithm.md`) dan menjadi kasus uji U01 di `05-testing.md`.

**Pilar CT:** Evaluation

## 4. Cek sebelum commit

- [ ] Setiap entri punya ketujuh bagian, dengan prompt yang disalin persis.
- [ ] Setiap penilaian `salah` atau `kurang` punya bukti pemeriksaan yang bisa diulang dan menyebut file atau commit tempat koreksinya dipakai.
- [ ] Tabel rekap sesuai dengan isi entri.
- [ ] Menjelang PTS: minimal 5 entri, termasuk 3 kesalahan AI dikoreksi. Menjelang PAS: minimal 3 entri baru, termasuk 1 kesalahan AI baru.

## 5. Isianmu

Semua yang ada di bawah judul ini adalah isianmu, dan hanya bagian ini yang diperiksa dosen. Jangan menghapus judul ini dan jangan menambah bagian baru sesudahnya.

### Rekap Jurnal

| Keterangan | Jumlah |
|---|---:|
| Total entri jurnal | 5 |
| Kesalahan AI yang ditemukan | 3 |
| Kesalahan AI yang dikoreksi dan dibuktikan | 3 |

### J01: Kelengkapan bagian 5.2 dan 5.3

- **Tanggal:** 10 Desember 2026
- **Tujuan:** Memastikan bagian 5.2 dan 5.3 sesuai panduan.
- **Prompt:** (tool AI: Claude) "ini model data yang di mana si" dan "gini bukann"
- **Ringkasan jawaban AI:** AI menjelaskan model data, memberi contoh isi 5.2 dan 5.3, lalu menyatakan sudah selesai.
- **Penilaian saya:** salah
- **Koreksi & alasan:** Masih ada teks <isi>, jadi yang benar belum selesai. Saya ganti dengan isian saya. Bukti: History file docs/03-pattern-abstraction.md. Hasil koreksi ada di bagian 5.2 dan 5.3.
- **Pilar CT:** Evaluation

### J02: Format bagian 5.3

- **Tanggal:** 10 Desember 2026
- **Tujuan:** Membuat bagian 5.3 sesuai format panduan.
- **Prompt:** (tool AI: Claude) "5.3"
- **Ringkasan jawaban AI:** AI memberi contoh 5.3 berbentuk checklist.
- **Penilaian saya:** kurang
- **Koreksi & alasan:** Yang benar berbentuk tabel Hal dan Alasan. Bukti: contoh di bagian 3 docs/03-pattern-abstraction.md. Hasil koreksi ada di bagian 5.3.
- **Pilar CT:** Abstraction

### J03: Struktur Pattern & Abstraction

- **Tanggal:** 10 Desember 2026
- **Tujuan:** Memastikan struktur sesuai dokumen dosen.
- **Prompt:** (tool AI: Claude) "kaga ada 5.4"
- **Ringkasan jawaban AI:** AI sempat menyarankan ada bagian 5.4.
- **Penilaian saya:** salah
- **Koreksi & alasan:** Yang benar hanya 5.1, 5.2, dan 5.3. Bukti: bagian 1 "Yang harus ada" di docs/03-pattern-abstraction.md. File saya tidak memakai 5.4.
- **Pilar CT:** Evaluation

### J04: Model data

- **Tanggal:** 10 Desember 2026
- **Tujuan:** Memastikan entitas, atribut, tipe, dan contoh nilai ada.
- **Prompt:** (tool AI: Claude) "5.2 coding nyaa"
- **Ringkasan jawaban AI:** AI memberi contoh model data inventaris toko kosmetik.
- **Penilaian saya:** benar
- **Koreksi & alasan:** Tidak perlu koreksi. Saya cocokkan dengan wawancara: pencatatan barang keluar (N1 no. 1) dan selisih unit serta rupiah (N1 no. 3). Hasilnya di bagian 5.2.
- **Pilar CT:** Abstraction

### J05: Hubungan antarentitas

- **Tanggal:** 10 Desember 2026
- **Tujuan:** Memastikan hubungan antarentitas sesuai.
- **Prompt:** (tool AI: Claude) "gini bukann"
- **Ringkasan jawaban AI:** AI menjelaskan hubungan BARANG, MUTASI_STOK, OPNAME, dan DETAIL_OPNAME.
- **Penilaian saya:** benar
- **Koreksi & alasan:** Tidak perlu koreksi. Opname dilakukan berkala (N1 no. 2), jadi satu barang bisa diperiksa berkali-kali. Hasilnya di diagram bagian 5.2.
- **Pilar CT:** Abstraction

### Fase PAS

### J06: Membuat FW1 dari pseudocode

- **Tanggal:** 21 Desember 2026
- **Tujuan:** Membuat kode FW1 (data barang dan harga modal) dari pseudocode di docs/04-algorithm.md.
- **Prompt:** (tool AI: Claude) "kan gua minta bantuin kerjain pas ngapa si"
- **Ringkasan jawaban AI:** AI meminta isi index.html dan js/app.js, lalu menulis ulang keduanya untuk FW1: form barang, validasi kode, nama, dan harga modal, serta simpan atau perbarui berdasarkan kode barang.
- **Penilaian saya:** benar
- **Koreksi & alasan:** Tidak perlu koreksi. Saya menjalankan di Live Server dan di link live: U01 (barang tersimpan dan tetap ada setelah F5) dan U02 (galat saat form kosong) lulus. Hasilnya ada di docs/05-testing.md.
- **Pilar CT:** Algorithm Design

### J07: Kode FW2 sampai FW4 salah tempat

- **Tanggal:** 21 Desember 2026
- **Tujuan:** Menambah FW2 (catat masuk dan keluar), FW3 (stok opname), dan FW4 (selisih) ke aplikasi.
- **Prompt:** (tool AI: Claude) "ini asli liaer gua kan cuman mau kerjain bagian pas"
- **Ringkasan jawaban AI:** AI memberi blok tambahan yang harus disisipkan sendiri ke index.html dan ke js/app.js, tanpa menyatakan blok itu bukan file utuh.
- **Penilaian saya:** kurang
- **Koreksi & alasan:** Blok yang saya paste ke index.html membuat baris 1 berisi `<!-- FW2: ...` dan tidak ada `<!doctype html>`, sehingga halaman tidak utuh. Yang benar: index.html harus berupa satu file lengkap. Saya mengganti seluruh isinya dengan versi lengkap dari AI, lalu menjalankan Live Server: form barang, catat masuk dan keluar, serta stok opname tampil. Koreksi ada di index.html pada commit cee27bf.
- **Pilar CT:** Evaluation

### J08: Menulis hasil pengujian

- **Tanggal:** 22 Desember 2026
- **Tujuan:** Mengisi tabel kasus uji di docs/05-testing.md.
- **Prompt:** (tool AI: Claude) "langsung isi dari lu aja"
- **Ringkasan jawaban AI:** AI menolak mengisi kolom Hasil aktual dan meminta saya menjalankan U01 sampai U06 di link live, lalu menulis tabel dari hasil yang saya laporkan.
- **Penilaian saya:** benar
- **Koreksi & alasan:** Tidak perlu koreksi. Saya menjalankan keenam kasus di https://ct-umkm-23120110022.netlify.app. Semuanya lulus, termasuk U06 dengan selisih -2 unit (Rp -50.000). Hasilnya ada di docs/05-testing.md.
- **Pilar CT:** Evaluation