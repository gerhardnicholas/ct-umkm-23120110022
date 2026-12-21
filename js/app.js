/*
 * app.js: Stok Opname Kosmetik.
 * Alur: STATE (data) -> RENDER (tampilan) -> EVENTS (aksi pengguna)
 */

// ===== 1. PENGATURAN =====
const db = CTStorage.open('kosmetik-23120110022');
const COLLECTION = 'barang';
const SAMPLE_URL = 'data/sample.json';

// ===== 2. STATE =====
const state = {
  items: [],       // salinan data barang dari db
  editingId: null, // id barang yang sedang diubah, null kalau sedang menambah
};

const el = {
  form: document.getElementById('item-form'),
  formTitle: document.getElementById('form-title'),
  kode: document.getElementById('item-kode'),
  nama: document.getElementById('item-nama'),
  kategori: document.getElementById('item-kategori'),
  modal: document.getElementById('item-modal'),
  formError: document.getElementById('form-error'),
  submit: document.getElementById('submit-btn'),
  cancel: document.getElementById('cancel-btn'),
  list: document.getElementById('item-list'),
  listTitle: document.getElementById('list-title'),
  count: document.getElementById('item-count'),
  empty: document.getElementById('empty-state'),
  exportBtn: document.getElementById('export-btn'),
  importBtn: document.getElementById('import-btn'),
  fileInput: document.getElementById('import-file'),
  resetBtn: document.getElementById('reset-btn'),
  status: document.getElementById('status'),
};

// Data dari file impor bisa tidak lengkap, jadi tiap atribut dipastikan tipenya
function toBarang(item) {
  return {
    id: item.id,
    kodeBarang: typeof item.kodeBarang === 'string' ? item.kodeBarang.trim() : '',
    namaBarang: typeof item.namaBarang === 'string' ? item.namaBarang.trim() : '',
    kategori: typeof item.kategori === 'string' ? item.kategori : '',
    hargaModal: Number.isInteger(item.hargaModal) ? item.hargaModal : 0,
  };
}

function rupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

function loadItems() {
  state.items = db.list(COLLECTION).map(toBarang);
}

// FW1: aturan validasi (tanpa DOM, jadi mudah diuji). Hasilnya pesan galat atau null.
function validateBarang(data) {
  if (data.kodeBarang === '' || data.namaBarang === '') {
    return 'Kode dan nama barang wajib diisi';
  }
  if (!Number.isInteger(data.hargaModal) || data.hargaModal <= 0) {
    return 'Harga modal harus angka lebih dari 0';
  }
  return null;
}

// ===== 3. RENDER =====
function render() {
  const items = state.items.slice().reverse(); // terbaru di atas
  el.list.replaceChildren(...items.map(renderItem));
  el.empty.hidden = items.length > 0;
  el.count.textContent = items.length + ' barang';

  const editing = state.editingId !== null;
  el.formTitle.textContent = editing ? 'Ubah barang' : 'Tambah barang';
  el.submit.textContent = editing ? 'Simpan perubahan' : 'Simpan barang';
  el.cancel.hidden = !editing;
  el.kode.readOnly = editing; // kode adalah kunci, tidak boleh diubah
  renderExtra();
}

// textContent (bukan innerHTML) supaya isi data tidak dijalankan sebagai HTML
function renderItem(item) {
  const li = document.createElement('li');
  li.className = 'note' + (item.id === state.editingId ? ' is-editing' : '');

  const text = document.createElement('div');
  const title = document.createElement('h3');
  title.className = 'note-title';
  title.textContent = item.namaBarang;
  const detail = document.createElement('p');
  detail.className = 'note-body';
  detail.textContent = item.kodeBarang + ' · ' + item.kategori + ' · Modal ' + rupiah(item.hargaModal);
  text.append(title, detail);

  const actions = document.createElement('div');
  actions.className = 'note-actions';
  actions.append(
    makeButton('Ubah', 'btn btn-quiet', 'Ubah ' + item.namaBarang, () => startEdit(item.id)),
    makeButton('Hapus', 'btn btn-quiet btn-danger', 'Hapus ' + item.namaBarang, () => deleteItem(item.id)),
  );

  li.append(text, actions);
  return li;
}

function makeButton(label, className, ariaLabel, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.setAttribute('aria-label', ariaLabel);
  button.addEventListener('click', onClick);
  return button;
}

let statusTimer;
function showStatus(message, type) {
  clearTimeout(statusTimer);
  el.status.textContent = message;
  el.status.className = 'status' + (type ? ' is-' + type : '');
  const ms = type === 'error' ? 8000 : 4000;
  statusTimer = setTimeout(() => { el.status.textContent = ''; }, ms);
}

function showError(context, err) {
  console.error(context, err);
  showStatus(context + ' ' + err.message, 'error');
}

function showFormError(message) {
  el.formError.textContent = message;
  el.formError.hidden = message === '';
}

// ===== 4. AKSI =====
// FW1: SIMPAN_BARANG. Kode sudah ada -> perbarui, kode baru -> simpan barang baru.
function saveForm() {
  const data = {
    kodeBarang: el.kode.value.trim(),
    namaBarang: el.nama.value.trim(),
    kategori: el.kategori.value,
    hargaModal: Number(el.modal.value), // kolom kosong menjadi 0, jadi ditolak validasi
  };
  const pesan = validateBarang(data);
  if (pesan !== null) {
    showFormError(pesan);
    return;
  }
  showFormError('');

  const sama = state.editingId !== null
    ? state.items.find((b) => b.id === state.editingId)
    : state.items.find((b) => b.kodeBarang === data.kodeBarang);

  if (sama) {
    db.update(COLLECTION, sama.id, data);
    showStatus('Barang diperbarui.', 'success');
  } else {
    db.create(COLLECTION, data);
    showStatus('Barang tersimpan.', 'success');
  }
  resetForm();
  loadItems();
  render();
}

function startEdit(id) {
  const found = db.get(COLLECTION, id);
  if (!found) return;
  const item = toBarang(found);
  state.editingId = id;
  el.kode.value = item.kodeBarang;
  el.nama.value = item.namaBarang;
  el.kategori.value = item.kategori;
  el.modal.value = item.hargaModal;
  showFormError('');
  render();
  el.nama.focus();
}

function resetForm() {
  state.editingId = null;
  el.form.reset();
  showFormError('');
}

function deleteItem(id) {
  const found = db.get(COLLECTION, id);
  if (!found || !confirm('Hapus barang "' + toBarang(found).namaBarang + '"?')) return;
  db.remove(COLLECTION, id);
  if (state.editingId === id) resetForm();
  loadItems();
  render();
  el.listTitle.focus();
  showStatus('Barang dihapus.', 'success');
}

function readImportFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      db.importJSON(reader.result);
    } catch (err) {
      showError('Impor dibatalkan.', err);
      return;
    }
    resetForm();
    loadItems();
    render();
    showStatus('Impor berhasil: ' + state.items.length + ' barang.', 'success');
  };
  reader.onerror = () => showError('Impor dibatalkan.', new Error('File tidak bisa dibaca.'));
  reader.readAsText(file);
}

async function fetchSampleText() {
  if (location.protocol === 'file:') return null;
  try {
    const response = await fetch(SAMPLE_URL);
    if (response.ok) return await response.text();
    console.warn(SAMPLE_URL + ' tidak bisa diambil (status ' + response.status + ').');
  } catch (err) {
    console.warn(SAMPLE_URL + ' tidak bisa diambil.', err);
  }
  return null;
}

async function resetSample() {
  if (!confirm('Semua barang diganti dengan data contoh. Lanjutkan?')) return;
  const text = await fetchSampleText();
  if (text === null) {
    showStatus('Data contoh hanya bisa dimuat lewat server lokal atau situs online, bukan file://.', 'error');
    return;
  }
  try {
    db.importJSON(text);
  } catch (err) {
    showError('Data contoh tidak dimuat.', err);
    return;
  }
  resetForm();
  loadItems();
  render();
  showStatus('Data contoh dimuat ulang.', 'success');
}

function safely(action) {
  return (...args) => {
    try {
      return action(...args);
    } catch (err) {
      showError('Gagal.', err);
    }
  };
}

// ===== 5. EVENTS =====
el.form.addEventListener('submit', (event) => {
  event.preventDefault();
  safely(saveForm)();
});
el.cancel.addEventListener('click', () => {
  resetForm();
  render();
});
el.exportBtn.addEventListener('click', safely(() => {
  db.downloadJSON(db.prefix + '-data.json');
  showStatus('File ' + db.prefix + '-data.json diunduh.', 'success');
}));
el.importBtn.addEventListener('click', () => el.fileInput.click());
el.fileInput.addEventListener('change', () => {
  const file = el.fileInput.files[0];
  el.fileInput.value = '';
  if (file && confirm('Impor akan mengganti semua barang dengan isi file. Lanjutkan?')) {
    readImportFile(file);
  }
});
el.resetBtn.addEventListener('click', resetSample);

// ===== FITUR LAIN: FW2, FW3, FW4 =====
const ex = {
  mutasiForm: document.getElementById('mutasi-form'),
  mutasiBarang: document.getElementById('mutasi-barang'),
  mutasiJenis: document.getElementById('mutasi-jenis'),
  mutasiJumlah: document.getElementById('mutasi-jumlah'),
  mutasiError: document.getElementById('mutasi-error'),
  stokList: document.getElementById('stok-list'),
  opnameForm: document.getElementById('opname-form'),
  opnameTanggal: document.getElementById('opname-tanggal'),
  opnameBarang: document.getElementById('opname-barang'),
  opnameFisik: document.getElementById('opname-fisik'),
  opnameError: document.getElementById('opname-error'),
  hitungBtn: document.getElementById('hitung-btn'),
  selisihError: document.getElementById('selisih-error'),
  selisihList: document.getElementById('selisih-list'),
  selisihTotal: document.getElementById('selisih-total'),
};

function setError(node, message) {
  node.textContent = message;
  node.hidden = message === '';
}

function ribuan(angka) {
  return (angka > 0 ? '+' : '') + angka.toLocaleString('id-ID');
}

// stokSistem = total Masuk - total Keluar (stok awal dicatat sebagai mutasi Masuk pertama)
function hitungStokSistem(kodeBarang) {
  let masuk = 0;
  let keluar = 0;
  for (const m of db.list('mutasi')) {
    if (m.kodeBarang !== kodeBarang) continue;
    if (m.jenisMutasi === 'Masuk') masuk += m.jumlah;
    else keluar += m.jumlah;
  }
  return masuk - keluar;
}

function fillSelect(select) {
  const keep = select.value;
  select.replaceChildren(...state.items.map((b) => {
    const opt = document.createElement('option');
    opt.value = b.kodeBarang;
    opt.textContent = b.kodeBarang + ' - ' + b.namaBarang;
    return opt;
  }));
  if (keep) select.value = keep;
}

function renderExtra() {
  fillSelect(ex.mutasiBarang);
  fillSelect(ex.opnameBarang);
  ex.stokList.replaceChildren(...state.items.map((b) => {
    const li = document.createElement('li');
    li.className = 'note';
    const p = document.createElement('p');
    p.className = 'note-body';
    p.textContent = b.namaBarang + ': stok sistem ' + hitungStokSistem(b.kodeBarang);
    li.append(p);
    return li;
  }));
}

// FW2: aturan validasi mutasi. Hasilnya pesan galat atau null.
function validateMutasi(kodeBarang, jenisMutasi, jumlah) {
  if (!state.items.some((b) => b.kodeBarang === kodeBarang)) return 'Barang belum terdaftar';
  if (!Number.isInteger(jumlah) || jumlah <= 0) return 'Jumlah harus angka lebih dari 0';
  if (jenisMutasi === 'Keluar' && jumlah > hitungStokSistem(kodeBarang)) return 'Stok sistem tidak cukup';
  return null;
}

function saveMutasi() {
  const kodeBarang = ex.mutasiBarang.value;
  const jenisMutasi = ex.mutasiJenis.value;
  const jumlah = Number(ex.mutasiJumlah.value);
  const pesan = validateMutasi(kodeBarang, jenisMutasi, jumlah);
  if (pesan !== null) {
    setError(ex.mutasiError, pesan);
    return;
  }
  setError(ex.mutasiError, '');
  db.create('mutasi', { kodeBarang, jenisMutasi, jumlah });
  ex.mutasiJumlah.value = '';
  showStatus('Mutasi tersimpan.', 'success');
  render();
}

// FW3: simpan hitungan fisik satu barang untuk satu tanggal opname
function saveOpname() {
  const tanggal = ex.opnameTanggal.value;
  const kodeBarang = ex.opnameBarang.value;
  const teksFisik = ex.opnameFisik.value.trim();
  const stokFisik = Number(teksFisik);

  if (!state.items.some((b) => b.kodeBarang === kodeBarang)) {
    setError(ex.opnameError, 'Barang belum terdaftar');
    return;
  }
  if (tanggal === '') {
    setError(ex.opnameError, 'Tanggal opname wajib diisi');
    return;
  }
  if (teksFisik === '' || !Number.isInteger(stokFisik) || stokFisik < 0) {
    setError(ex.opnameError, 'Stok fisik harus angka 0 atau lebih');
    return;
  }
  const kodeOpname = 'OP-' + tanggal;
  if (db.list('detailOpname').some((d) => d.kodeOpname === kodeOpname && d.kodeBarang === kodeBarang)) {
    setError(ex.opnameError, 'Barang sudah dihitung di opname ini');
    return;
  }
  setError(ex.opnameError, '');

  if (!db.list('opname').some((o) => o.kodeOpname === kodeOpname)) {
    db.create('opname', { kodeOpname, tanggalOpname: tanggal });
  }
  db.create('detailOpname', {
    kodeOpname,
    kodeBarang,
    stokFisik,
    stokSistem: hitungStokSistem(kodeBarang),
    selisihUnit: 0,
    selisihRupiah: 0,
  });
  ex.opnameFisik.value = '';
  showStatus('Hitungan fisik tersimpan.', 'success');
}

// FW4: selisihUnit = stokFisik - stokSistem, selisihRupiah = selisihUnit x hargaModal
function hitungSelisih() {
  const kodeOpname = 'OP-' + ex.opnameTanggal.value;
  if (!db.list('opname').some((o) => o.kodeOpname === kodeOpname)) {
    setError(ex.selisihError, 'Opname tidak ditemukan');
    return;
  }
  const detail = db.list('detailOpname').filter((d) => d.kodeOpname === kodeOpname);
  if (detail.length === 0) {
    setError(ex.selisihError, 'Belum ada barang yang dihitung');
    return;
  }
  setError(ex.selisihError, '');

  let totalRupiah = 0;
  const baris = [];
  for (const d of detail) {
    const barang = state.items.find((b) => b.kodeBarang === d.kodeBarang);
    const selisihUnit = d.stokFisik - d.stokSistem;
    const selisihRupiah = selisihUnit * (barang ? barang.hargaModal : 0);
    const { id, ...data } = d;
    db.update('detailOpname', id, { ...data, selisihUnit, selisihRupiah });
    if (selisihUnit !== 0) {
      totalRupiah += selisihRupiah;
      baris.push((barang ? barang.namaBarang : d.kodeBarang) + ': fisik ' + d.stokFisik +
        ', sistem ' + d.stokSistem + ', selisih ' + ribuan(selisihUnit) + ' unit (Rp ' + ribuan(selisihRupiah) + ')');
    }
  }
  ex.selisihList.replaceChildren(...baris.map((teks) => {
    const li = document.createElement('li');
    li.className = 'note';
    const p = document.createElement('p');
    p.className = 'note-body';
    p.textContent = teks;
    li.append(p);
    return li;
  }));
  ex.selisihTotal.textContent = baris.length === 0
    ? 'Semua barang cocok, tidak ada selisih.'
    : 'Total selisih: Rp ' + ribuan(totalRupiah) + ' (minus = kerugian)';
}

ex.mutasiForm.addEventListener('submit', (event) => {
  event.preventDefault();
  safely(saveMutasi)();
});
ex.opnameForm.addEventListener('submit', (event) => {
  event.preventDefault();
  safely(saveOpname)();
});
ex.hitungBtn.addEventListener('click', safely(hitungSelisih));

// ===== 6. MULAI =====
async function start() {
  loadItems();
  render();
  const text = await fetchSampleText();
  if (text === null) return;
  try {
    if (db.seedOnce(CTStorage.parseJSON(text))) {
      loadItems();
      render();
    }
  } catch (err) {
    showError('Data contoh tidak dimuat.', err);
  }
}
start();