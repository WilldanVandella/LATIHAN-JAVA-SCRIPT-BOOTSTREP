document.addEventListener('DOMContentLoaded', function() {
    // 1. Modifikasi Menu Navigasi
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Menandai link aktif saat halaman dimuat
    const currentHash = window.location.hash || '#home';
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Menambahkan event listener untuk scroll
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Modifikasi Fungsi Autoscroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 56, // Mengurangi tinggi navbar
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Tambahkan Grafik (Chart.js)
    const ctx = document.getElementById('skillChart');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Operator Robot', 'Pemrograman PLC', 'Wiring Panel', 'Mekanika', 'Sistem Kontrol'],
            datasets: [{
                label: 'Tingkat Penguasaan (%)',
                data: [90, 85, 80, 75, 88], // Data statis yang bisa Anda ubah
                backgroundColor: [
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(255, 206, 86, 0.5)',
                    'rgba(75, 192, 192, 0.5)',
                    'rgba(153, 102, 255, 0.5)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100
                }
            }
        }
    });
});