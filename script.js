const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const bgMusic = document.getElementById('bg-music');

// Mengaktifkan musik pada interaksi pertama di dalam halaman
document.body.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.volume = 0.5; // Set volume 50%
        bgMusic.play().catch(error => console.log("Audio play diblokir browser:", error));
    }
}, { once: true }); // Hanya berjalan sekali saat klik pertama

// Logika menghindar untuk tombol TIDAK
noBtn.addEventListener('mouseover', () => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // Batasan ruang gerak tombol agar tetap di area yang terlihat
    const maxX = windowWidth - btnWidth;
    const maxY = windowHeight - btnHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.position = 'absolute';
    noBtn.style.left = ${randomX}px;
    noBtn.style.top = ${randomY}px;
});

// Aksi ketika tombol MAU sukses diklik
yesBtn.addEventListener('click', () => {
    alert('Terima kasih! ❤️ Kamu adalah bab terbaik dalam cerita hidupku.');
});