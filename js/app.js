/* app.js - Vanilla JS: render grid kalender, array, loop (break/continue), DOM, validasi, localStorage */
const KEY = 'unpamChronoAgenda';
const MIN_TGL = '2026-09-01', MAX_TGL = '2027-02-28';
const NAMA_BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
/* p = prioritas warna stabilo jika beberapa agenda jatuh di tanggal yang sama */
const KATEGORI = {
  pmb:        { nama: 'PMB', warna: '#2ec4b6', p: 1 },
  registrasi: { nama: 'Pembayaran & Registrasi', warna: '#00b4d8', p: 2 },
  tugas:      { nama: 'Tugas Dosen', warna: '#c77dff', p: 3 },
  kuliah:     { nama: 'Awal Perkuliahan', warna: '#ffbe0b', p: 4 },
  ujian:      { nama: 'UTS / UAS', warna: '#f72585', p: 5 },
  libur:      { nama: 'Libur Nasional / Keagamaan', warna: '#ff4d6d', p: 0 }
};

function escapeHTML(s) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(s).replace(/[&<>"']/g, c => map[c]);
}
function pad(n) { return String(n).padStart(2, '0'); }
function parseTanggal(s) { return new Date(s + 'T00:00:00'); }
function formatTanggal(s) { return parseTanggal(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); }
function formatRentang(a, b) { return a === b ? formatTanggal(a) : formatTanggal(a) + ' - ' + formatTanggal(b); }
function hariIni() { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }

/* localStorage */
function ambilAgendaUser() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
function simpanAgendaUser(arr) { localStorage.setItem(KEY, JSON.stringify(arr)); }
function hapusAgenda(id) { simpanAgendaUser(ambilAgendaUser().filter(a => a.id !== id)); }

/* ===== Grid kalender ===== */
function eventsPadaTanggal(iso, events) {
  const hasil = [];
  for (const e of events) { if (e.tanggal_mulai <= iso && iso <= e.tanggal_selesai) hasil.push(e); }
  return hasil;
}
function bangunGrid(tahun, bulan, events) {
  const jml = new Date(tahun, bulan + 1, 0).getDate();
  const awal = (new Date(tahun, bulan, 1).getDay() + 6) % 7; /* minggu dimulai Senin */
  let html = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(h => `<div class="cal-head">${h}</div>`).join('');
  let hari = 1;
  for (let sel = 0; sel < 42; sel++) {
    if (hari > jml) break;                                  /* semua tanggal sudah dibuat */
    if (sel < awal) { html += '<div class="cal-cell kosong"></div>'; continue; } /* sel kosong sebelum tgl 1 */
    const iso = tahun + '-' + pad(bulan + 1) + '-' + pad(hari);
    const ev = eventsPadaTanggal(iso, events);
    let kelas = 'cal-cell', gaya = '', info = '';
    if (ev.length) {
      const lain = ev.filter(e => e.kategori !== 'libur').sort((a, b) => KATEGORI[b.kategori].p - KATEGORI[a.kategori].p);
      if (lain.length) { kelas += ' has'; gaya = ` style="--c:${KATEGORI[lain[0].kategori].warna}"`; }
      if (ev.some(e => e.kategori === 'libur')) kelas += ' libur';
      info = ` title="${escapeHTML(ev.map(e => e.judul).join('; '))}" tabindex="0"`;
    }
    if (iso === hariIni()) kelas += ' today';
    html += `<div class="${kelas}"${gaya}${info}>${hari}</div>`;
    hari++;
  }
  return html;
}
function renderKalender(events) {
  const w = document.getElementById('grid-kalender');
  if (!w) return;
  let out = '';
  for (let i = 0; i < 6; i++) { /* September 2026 - Februari 2027 */
    const d = new Date(2026, 8 + i, 1);
    out += `<div class="col-md-6 col-xl-4"><section class="glass-card cal"><h3>${NAMA_BULAN[d.getMonth()]} ${d.getFullYear()}</h3><div class="cal-grid">${bangunGrid(d.getFullYear(), d.getMonth(), events)}</div></section></div>`;
  }
  w.innerHTML = out;
}
function renderLegenda() {
  document.querySelectorAll('.legend').forEach(el => {
    let h = '';
    for (const k in KATEGORI) {
      h += `<span class="legend-item ${k === 'libur' ? 'libur' : ''}" style="--c:${KATEGORI[k].warna}"><i>${k === 'libur' ? '25' : ''}</i>${KATEGORI[k].nama}</span>`;
    }
    el.innerHTML = h;
  });
}

/* ===== Countdown ===== */
let timerCD = null;
function mulaiCountdown(tanggalISO) {
  const target = parseTanggal(tanggalISO).getTime();
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = pad(v); };
  clearInterval(timerCD);
  function tick() {
    const sisa = Math.max(0, target - Date.now());
    set('cd-d', Math.floor(sisa / 864e5)); set('cd-h', Math.floor(sisa % 864e5 / 36e5));
    set('cd-m', Math.floor(sisa % 36e5 / 6e4)); set('cd-s', Math.floor(sisa % 6e4 / 1e3));
  }
  tick(); timerCD = setInterval(tick, 1000);
}

/* ===== Halaman pengajuan ===== */
function renderAgendaUser() {
  const wadah = document.getElementById('daftar-user');
  if (!wadah) return;
  const data = ambilAgendaUser();
  wadah.innerHTML = '';
  if (data.length === 0) {
    wadah.innerHTML = '<div class="col-12"><div class="empty-state">Belum ada agenda. Isi formulir di samping untuk menambah agenda pertamamu.</div></div>';
    return;
  }
  for (let i = 0; i < data.length; i++) {
    const a = data[i], k = KATEGORI[a.kategori];
    if (!k) continue; /* lewati data rusak */
    wadah.insertAdjacentHTML('beforeend',
      `<div class="col-md-6 agenda-user" data-id="${a.id}"><article class="glass-card k" style="--c:${k.warna}">
      <span class="badge-kat">${k.nama}</span><h3>${escapeHTML(a.judul)}</h3><p class="tgl">${formatRentang(a.tanggal_mulai, a.tanggal_selesai)}</p>
      <p>${escapeHTML(a.deskripsi)}</p><p class="muted">Diajukan oleh ${escapeHTML(a.pengaju)}</p>
      <button class="btn-hapus" data-id="${a.id}">Hapus</button></article></div>`);
  }
}
function setStatus(el, valid) { el.classList.toggle('is-invalid', !valid); el.classList.toggle('is-valid', valid); return valid; }
function validasiForm(f) {
  const v = id => f.querySelector('#' + id);
  const m = v('mulai').value, s = v('selesai').value;
  return [
    setStatus(v('pengaju'), v('pengaju').value.trim().length >= 3),
    setStatus(v('judul'), v('judul').value.trim().length >= 5),
    setStatus(v('kategori'), v('kategori').value in KATEGORI),
    setStatus(v('mulai'), m >= MIN_TGL && m <= MAX_TGL),
    setStatus(v('selesai'), s !== '' && s >= m && s <= MAX_TGL),
    setStatus(v('deskripsi'), v('deskripsi').value.trim().length >= 10)
  ].every(Boolean);
}
document.addEventListener('DOMContentLoaded', () => {
  renderLegenda();
  const form = document.getElementById('form-agenda');
  if (!form) return;
  renderAgendaUser();
  const desk = document.getElementById('deskripsi');
  desk.addEventListener('input', () => { document.getElementById('hitung').textContent = desk.value.length + '/200'; });
  form.querySelectorAll('input,select,textarea').forEach(el => el.addEventListener('blur', () => validasiForm(form)));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const notif = document.getElementById('notif');
    if (!validasiForm(form)) { notif.innerHTML = '<div class="alert alert-danger py-2 mb-0">Periksa kolom yang ditandai merah.</div>'; return; }
    const data = ambilAgendaUser();
    data.push({ id: Date.now(), sumber: 'user', pengaju: form.pengaju.value.trim(), judul: form.judul.value.trim(), kategori: form.kategori.value,
      tanggal_mulai: form.mulai.value, tanggal_selesai: form.selesai.value, deskripsi: form.deskripsi.value.trim() });
    simpanAgendaUser(data);
    form.reset();
    form.querySelectorAll('.is-valid,.is-invalid').forEach(el => el.classList.remove('is-valid', 'is-invalid'));
    document.getElementById('hitung').textContent = '0/200';
    renderAgendaUser();
    notif.innerHTML = '<div class="alert alert-success py-2 mb-0">Agenda tersimpan dan tampil di halaman Kalender.</div>';
    document.dispatchEvent(new CustomEvent('agendaBaru'));
  });
  document.getElementById('hapus-semua').addEventListener('click', () => {
    if (ambilAgendaUser().length && confirm('Hapus semua agenda pengguna?')) { simpanAgendaUser([]); renderAgendaUser(); }
  });
});
