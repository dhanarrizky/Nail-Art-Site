document.addEventListener('DOMContentLoaded', () => {
    // Tambahkan kelas page-transition ke body
    document.body.classList.add('page-transition');

    // Tangkap semua tautan internal
    const links = document.querySelectorAll('a[href^="/"], a[href$=".html"], a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
        // Cek jika tautan bukan untuk download, eksternal, atau protokol khusus
        const href = link.getAttribute('href');
        if (
            !link.hasAttribute('download') &&
            !href.startsWith('http') &&
            !href.startsWith('mailto') &&
            !href.startsWith('tel') &&
            href !== '#' // Hindari tautan anchor kosong
        ) {
            e.preventDefault();

            // Tambahkan kelas untuk animasi keluar
            document.body.classList.add('page-transition-exit');

            // Tunggu animasi selesai, lalu pindah ke halaman baru
            setTimeout(() => {
            window.location.href = href;
            }, 500); // Sesuaikan dengan durasi transisi di CSS (0.5s)
        }
        });
    });

    // Animasi masuk saat halaman dimuat
    window.addEventListener('load', () => {
        document.body.classList.add('page-transition-enter');
        // Gunakan requestAnimationFrame untuk memastikan animasi masuk terlihat
        requestAnimationFrame(() => {
        setTimeout(() => {
            document.body.classList.remove('page-transition-enter');
            document.body.classList.add('page-transition-enter-active');
        }, 10);
        });
    });
});