document.addEventListener('DOMContentLoaded', () => {
    // 1. Animasi saat web digulir (Scroll Reveal Animation)
    const fadeUpElements = document.querySelectorAll('.fade-up');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Jika elemen sudah masuk ke dalam layar
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Hentikan pemantauan agar animasi tidak berulang-ulang
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Berapa persen elemen terlihat sebelum dianimasikan
        rootMargin: "0px 0px -50px 0px"
    });

    // Pasang observer ke semua elemen dengan class 'fade-up'
    fadeUpElements.forEach(el => observer.observe(el));
});
