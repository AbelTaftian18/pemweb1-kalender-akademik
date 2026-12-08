/* jquery-main.js - jQuery: AJAX JSON, effects, events, dynamic elements */
$(function () {
  const page = $('body').data('page');

  function kartu(e, kolom) {
    return `<div class="${kolom} item-agenda" data-kat="${e.kategori}"><article class="glass-card kat-${e.kategori}">
      <span class="badge-kat">${NAMA_KATEGORI[e.kategori]}</span>${e.sumber === 'user' ? '<span class="badge-user">PENGGUNA</span>' : ''}
      <h3>${escapeHTML(e.judul)}</h3><p class="tgl">${formatRentang(e.tanggal_mulai, e.tanggal_selesai)}</p>
      <p>${escapeHTML(e.deskripsi)}</p></article></div>`;
  }
  function muatData() {
    return $.ajax({ url: 'data/jadwal.json', dataType: 'json' }).then(res => res.concat(ambilAgendaUser()));
  }
  function galat() {
    $('#agenda-terdekat,#daftar-jadwal').html('<div class="col-12"><div class="empty-state">Data gagal dimuat. Jalankan lewat server lokal (VS Code Live Server) atau GitHub Pages, bukan klik dua kali file HTML.</div></div>');
  }

  /* ===== Beranda ===== */
  if (page === 'home') {
    muatData().done(data => {
      const today = hariIni();
      const mendatang = data.filter(e => e.tanggal_selesai >= today).sort((a, b) => a.tanggal_mulai.localeCompare(b.tanggal_mulai));
      const utama = mendatang.find(e => e.tanggal_mulai >= today) || mendatang[0];
      if (utama) {
        $('#cd-judul').text(utama.judul);
        $('#cd-tanggal').text(formatRentang(utama.tanggal_mulai, utama.tanggal_selesai));
        mulaiCountdown(utama.tanggal_mulai >= today ? utama.tanggal_mulai : today);
      } else { $('#cd-judul').text('Belum ada agenda mendatang'); }
      const $w = $('#agenda-terdekat').empty();
      mendatang.slice(0, 3).forEach(e => $w.append(kartu(e, 'col-md-4')));
      if (!mendatang.length) $w.html('<div class="col-12"><div class="empty-state">Tidak ada agenda mendatang.</div></div>');
      $w.children().hide().each(function (i) { $(this).delay(i * 150).fadeIn(400); });
      const hitung = { total: data.length, ujian: data.filter(e => e.kategori === 'ujian').length, libur: data.filter(e => e.kategori === 'libur').length, user: data.filter(e => e.sumber === 'user').length };
      $('[data-stat]').each(function () {
        const $s = $(this), target = hitung[$s.data('stat')];
        $({ n: 0 }).animate({ n: target }, { duration: 900, step: function (v) { $s.text(Math.round(v)); }, complete: function () { $s.text(target); } });
      });
    }).fail(galat);
  }

  /* ===== Kalender ===== */
  if (page === 'kalender') {
    let semua = [], filter = 'semua';
    function tampil() {
      const q = $('#cari').val().toLowerCase().trim();
      const hasil = semua.filter(e => (filter === 'semua' || e.kategori === filter) && (e.judul + ' ' + e.deskripsi).toLowerCase().includes(q))
        .sort((a, b) => a.tanggal_mulai.localeCompare(b.tanggal_mulai));
      const $w = $('#daftar-jadwal').empty();
      hasil.forEach(e => $w.append(kartu(e, 'col-md-6 col-xl-4')));
      if (!hasil.length) $w.html('<div class="col-12"><div class="empty-state">Tidak ada agenda yang cocok. Ubah filter atau kata kunci.</div></div>');
      $w.children().hide().fadeIn(350);
      $('#hasil-info').text(hasil.length + ' agenda ditampilkan');
    }
    muatData().done(d => { semua = d; tampil(); }).fail(galat);
    $('#filter-bar').on('click', '.filter-btn', function () {
      $('.filter-btn').removeClass('active'); $(this).addClass('active');
      filter = $(this).data('filter'); tampil();
    });
    $('#cari').on('input', tampil);
  }

  /* ===== Pengajuan: elemen dinamis ===== */
  if (page === 'pengajuan') {
    $('#daftar-user').on('click', '.btn-hapus', function () {
      const id = Number($(this).data('id'));
      $(this).closest('.agenda-user').slideUp(300, function () { hapusAgenda(id); renderAgendaUser(); });
    });
    $(document).on('agendaBaru', function () { $('#daftar-user .agenda-user').last().hide().fadeIn(500); });
    $('#notif').on('click', '.alert', function () { $(this).fadeOut(200); });
  }
});
