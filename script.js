// Fungsi Buka Undangan
function bukaUndangan() {
    const cover = document.getElementById('cover');
    const song = document.getElementById('weddingSong');
    const musicBtn = document.getElementById('music-control');
    
    cover.style.transition = '1.5s cubic-bezier(0.4, 0, 0.2, 1)';
    cover.style.transform = 'translateY(-100%)';
    cover.style.opacity = '0';
    
    setTimeout(() => {
        cover.style.display = 'none';
        document.getElementById('main-content').classList.remove('hidden');
        musicBtn.classList.remove('hidden');
        if (song) song.play();
    }, 1500);
}

// Kontrol Musik
function toggleMusic() {
    const song = document.getElementById('weddingSong');
    const icon = document.getElementById('music-icon');
    if (song.paused) {
        song.play();
        icon.classList.add('fa-spin');
    } else {
        song.pause();
        icon.classList.remove('fa-spin');
    }
}

// Kirim Konfirmasi ke WhatsApp
function kirimKeWA() {
    const nama = document.getElementById('name-input').value;
    const hadir = document.getElementById('attendance-input').value;
    const pesan = document.getElementById('message-input').value;
    const nomorWA = "628123456789"; // GANTI NOMOR WA DISINI

    if (!nama || !hadir) {
        alert("Mohon lengkapi Nama dan Kehadiran ya!");
        return;
    }

    const teks = `Halo, saya *${nama}*.\nKonfirmasi Kehadiran: *${hadir}*\nPesan: _${pesan}_`;
    window.open(`https://api.whatsapp.com/send?phone=${nomorWA}&text=${encodeURIComponent(teks)}`, '_blank');
}

// Salin No Rekening
function copyRekening() {
    const noRek = document.getElementById('no-rek').innerText;
    navigator.clipboard.writeText(noRek).then(() => {
        alert("Nomor Rekening Berhasil Disalin!");
    });
}

// Countdown Logic
const weddingDate = new Date("Jan 5, 2026 08:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;
    
    if (distance < 0) return;

    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

// Form Ucapan (RSVP Lokal)
document.getElementById('rsvp-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = document.getElementById('name-input').value;
    const status = document.getElementById('attendance-input').value;
    const pesan = document.getElementById('message-input').value;

    const box = document.createElement('div');
    box.style = "padding:15px; border-bottom:1px solid #eee; margin-bottom:10px; background:rgba(255,255,255,0.5); border-radius:10px;";
    box.innerHTML = `<h4 style="color:#b8962d; margin-bottom:5px;">${nama} <span style="font-size:0.7rem; color:#888;">(${status})</span></h4>
                     <p style="font-size:0.85rem; line-height:1.4;">${pesan}</p>`;
    
    const container = document.getElementById('wish-container');
    container.prepend(box);
    this.reset();
});

// Menangkap Nama Tamu dari URL (?to=NamaTamu)
const urlParams = new URLSearchParams(window.location.search);
const namaTamu = urlParams.get('to');
if (namaTamu) {
    document.getElementById('guest-name').innerText = namaTamu;
}