/* app.js - Vanilla JS: array, loop, DOM, event listener, validasi, localStorage */
const KEY = 'unpamChronoAgenda';
const NAMA_KATEGORI = { perkuliahan: 'Perkuliahan', ujian: 'Ujian', libur: 'Libur', agenda: 'Agenda' };

function escapeHTML(s) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(s).replace(/[&<>"']/g, c => map[c]);
}
function parseTanggal(s) { return new Date(s + 'T00:00:00'); }
function formatTanggal(s) {
  return parseTanggal(s).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
function formatRentang(a, b) { return a === b ? formatTanggal(a) : formatTanggal(a) + ' - ' + formatTanggal(b); }
function hariIni() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

/* localStorage */
function ambilAgendaUser() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
}
function simpanAgendaUser(arr) { localStorage.setItem(KEY, JSON.stringify(arr)); }
function hapusAgenda(id) { simpanAgendaUser(ambilAgendaUser().filter(a => a.id !== id)); }

/* Countdown (dipanggil dari jquery-main.js setelah JSON dimuat) */
let timerCD = null;
function mulaiCountdown(tanggalISO) {
  const target = parseTanggal(tanggalISO).getTime();
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
  clearInterval(timerCD);
  function tick() {
    const sisa = Math.max(0, target - Date.now());
    set('cd-d', Math.floor(sisa / 864e5));
    set('cd-h', Math.floor(sisa % 864e5 / 36e5));
    set('cd-m', Math.floor(sisa % 36e5 / 6e4));
    set('cd-s', Math.floor(sisa % 6e4 / 1e3));
  }
  tick();
  timerCD = setInterval(tick, 1000);
}

/* Halaman pengajuan */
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
    const a = data[i];
    wadah.insertAdjacentHTML('beforeend',
      `<div class="col-md-6 agenda-user" data-id="${a.id}"><article class="glass-card kat-${a.kategori}">
      <span class="badge-kat">${NAMA_KATEGORI[a.kategori]}</span>
      <h3>${escapeHTML(a.judul)}</h3><p class="tgl">${formatRentang(a.tanggal_mulai, a.tanggal_selesai)}</p>
      <p>${escapeHTML(a.deskripsi)}</p><p class="muted">Diajukan oleh ${escapeHTML(a.pengaju)}</p>
      <button class="btn-hapus" data-id="${a.id}">Hapus</button></article></div>`);
  }
}

function setStatus(el, valid) { el.classList.toggle('is-invalid', !valid); el.classList.toggle('is-valid', valid); return valid; }

function validasiForm(f) {
  const v = id => f.querySelector('#' + id);
  const cek = [
    setStatus(v('pengaju'), v('pengaju').value.trim().length >= 3),
    setStatus(v('judul'), v('judul').value.trim().length >= 5),
    setStatus(v('kategori'), v('kategori').value !== ''),
    setStatus(v('mulai'), v('mulai').value !== ''),
    setStatus(v('selesai'), v('selesai').value !== '' && v('selesai').value >= v('mulai').value),
    setStatus(v('deskripsi'), v('deskripsi').value.trim().length >= 10)
  ];
  return cek.every(Boolean);
}

document.addEventListener('DOMContentLoaded', () => {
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
    data.push({
      id: Date.now(), sumber: 'user',
      pengaju: form.pengaju.value.trim(), judul: form.judul.value.trim(), kategori: form.kategori.value,
      tanggal_mulai: form.mulai.value, tanggal_selesai: form.selesai.value, deskripsi: form.deskripsi.value.trim()
    });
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
