document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const notification = document.getElementById('notification');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            notification.textContent = 'Pesan Anda berhasil terkirim!';
            notification.classList.add('show');

            // Sembunyikan notifikasi setelah 5 detik
            setTimeout(() => {
                notification.classList.remove('show');
            }, 5000);

            // Reset form
            contactForm.reset();
        });
    }
});