document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Responsive Navbar Toggle ---
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = mobileMenu.querySelector('i');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Mengubah icon hamburger ke icon 'X' tutup saat aktif
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Menutup menu navbar ketika salah satu link menu diklik (di mode mobile)
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });


    // --- 2. Efek Scroll Pada Header & Aktif Menu Highlight ---
    const header = document.querySelector('header');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Efek transisi warna navbar saat scroll ke bawah
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight menu navigasi sesuai section aktif di layar
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSection)) {
                link.classList.add('active');
            }
        });
    });


    // --- 3. Validasi Formulir Pendaftaran ---
    const regForm = document.getElementById('regForm');

    regForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah form submit otomatis sebelum divalidasi
        
        let isValid = true;

        // Ambil elemen input
        const nama = document.getElementById('nama');
        const whatsapp = document.getElementById('whatsapp');
        const email = document.getElementById('email');
        const umur = document.getElementById('umur');
        const programPilihan = document.getElementById('programPilihan');

        // Regex untuk validasi email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        // Regex angka saja untuk nomor HP / WA
        const phoneRegex = /^[0-9]+$/;

        // Validasi Nama (Min 3 karakter)
        if (nama.value.trim().length < 3) {
            showError(nama);
            isValid = false;
        } else {
            clearError(nama);
        }

        // Validasi WhatsApp (Angka saja & panjang 9-13 digit)
        if (!phoneRegex.test(whatsapp.value.trim()) || whatsapp.value.trim().length < 9 || whatsapp.value.trim().length > 13) {
            showError(whatsapp);
            isValid = false;
        } else {
            clearError(whatsapp);
        }

        // Validasi Email
        if (!emailRegex.test(email.value.trim())) {
            showError(email);
            isValid = false;
        } else {
            clearError(email);
        }

        // Validasi Umur (Harus diisi dan di atas 0)
        if (umur.value.trim() === '' || parseInt(umur.value) <= 0) {
            showError(umur);
            isValid = false;
        } else {
            clearError(umur);
        }

        // Validasi Pilihan Program
        if (programPilihan.value === '') {
            showError(programPilihan);
            isValid = false;
        } else {
            clearError(programPilihan);
        }

        // Jika lolos semua validasi
        if (isValid) {
            alert(`Pendaftaran Berhasil!\nHalo ${nama.value}, data Anda telah kami rekam. Tim Aqua Swim Academy akan menghubungi Anda melalui WhatsApp (${whatsapp.value}) dalam waktu 1x24 jam.`);
            regForm.reset(); // Mengosongkan form kembali setelah berhasil
        }
    });

    // Fungsi pembantu menampilkan error
    function showError(inputElement) {
        const parent = inputElement.parentElement;
        parent.classList.add('invalid');
    }

    // Fungsi pembantu menghapus error
    function clearError(inputElement) {
        const parent = inputElement.parentElement;
        parent.classList.remove('invalid');
    }
});

const fadeElements = document.querySelectorAll('.fade-left, .fade-right, .fade-up');

function revealElements() {
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealElements);
revealElements();