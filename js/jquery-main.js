/* jquery-main.js - jQuery: AJAX JSON, filter kategori, live search, efek, event, elemen dinamis */
$(function () {
  const page = $('body').data('page');

  function kartu(e, kolom) {
    const k = KATEGORI[e.kategori] || KATEGORI.pmb;
    return `<div class="${kolom}"><article class="glass-card k" style="--c:${k.warna}">
      <span class="badge-kat">${k.nama}</span>${e.sumber === 'user' ? '<span class="badge-user">PENGGUNA</span>' : ''}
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
      const t = new Date(); let y = t.getFullYear(), m = t.getMonth();
      if (new Date(y, m, 1) < new Date(2026, 8, 1) || new Date(y, m, 1) > new Date(2027, 1, 1)) { y = 2026; m = 8; }
      $('#mini-judul').text(NAMA_BULAN[m] + ' ' + y);
      $('#mini-kalender').html(bangunGrid(y, m, data));
    }).fail(galat);
  }

  /* ===== Kalender ===== */
  if (page === 'kalender') {
    let semua = [], filter = 'semua';
    function tampil() {
      const q = $('#cari').val().toLowerCase().trim();
      const hasil = semua.filter(e => (filter === 'semua' || e.kategori === filter) && (e.judul + ' ' + e.deskripsi).toLowerCase().includes(q))
        .sort((a, b) => a.tanggal_mulai.localeCompare(b.tanggal_mulai));
      renderKalender(hasil);
      const $l = $('#daftar-jadwal').empty();
      for (let i = 0; i < 6; i++) {
        const d = new Date(2026, 8 + i, 1), prefix = d.getFullYear() + '-' + pad(d.getMonth() + 1);
        const dalam = hasil.filter(e => e.tanggal_mulai.slice(0, 7) === prefix);
        if (!dalam.length) continue;
        $l.append(`<div class="col-12"><h3 class="bulan-judul">${NAMA_BULAN[d.getMonth()]} ${d.getFullYear()}</h3></div>`);
        dalam.forEach(e => $l.append(kartu(e, 'col-md-6 col-xl-4')));
      }
      if (!hasil.length) $l.html('<div class="col-12"><div class="empty-state">Tidak ada agenda yang cocok. Ubah filter atau kata kunci.</div></div>');
      $l.children().hide().fadeIn(350);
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
