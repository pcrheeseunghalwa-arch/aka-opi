function openInvitation() {
    const gate = document.getElementById('gatekeeper');
    const audio = document.getElementById('myAudio');
    
    // Animasi mengangkat cover ke atas (biar keren di HP)
    gate.style.transform = 'translateY(-100%)';
    gate.style.opacity = '0';
    
    // Tunggu animasi selesai baru hilangkan dari layar
    setTimeout(() => {
        gate.style.display = 'none';
        // Penting: Aktifkan scroll di HP
        document.body.style.overflowY = 'auto';
        document.body.style.overflowX = 'hidden';
    }, 1000);
    
    // Putar musik
    if (audio) {
        audio.play().catch(error => console.log("Autoplay dicegah browser"));
    }
    
    // Trigger animasi konten pertama
    setTimeout(reveal, 500);
}

// Logika Countdown
const weddingDate = new Date("May 06, 2026 10:00:00").getTime();

const x = setInterval(function() {
    const now = new Date().getTime();
    const diff = weddingDate - now;

    if (diff < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "ACARA SEDANG BERLANGSUNG";
        return;
    }

    // Pastikan ID ini ada di HTML kamu
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minsEl = document.getElementById("minutes");
    const secsEl = document.getElementById("seconds");

    if (daysEl) daysEl.innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (hoursEl) hoursEl.innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (minsEl) minsEl.innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    if (secsEl) secsEl.innerText = Math.floor((diff % (1000 * 60)) / 1000);
}, 1000);

// Efek Reveal saat Scroll (Agar konten muncul pelan-pelan)
window.addEventListener("scroll", reveal);

function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(el => {
        let windowHeight = window.innerHeight;
        let elementTop = el.getBoundingClientRect().top;
        let elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add("active");
        }
    });
}

// Fungsi mati/nyalakan musik
function toggleMusic() {
    const audio = document.getElementById('myAudio');
    const btn = document.getElementById('music-control');
    
    if (audio.paused) {
        audio.play();
        if(btn) btn.innerText = "🎵";
    } else {
        audio.pause();
        if(btn) btn.innerText = "🔇";
    }
}