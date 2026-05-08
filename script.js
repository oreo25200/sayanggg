document.addEventListener('DOMContentLoaded', () => {
    const photos = [
        { src: "foto/WhatsApp Image 2026-05-07 at 15.53.56 - Copy.jpeg", caption: "Lihat deh, cantik banget kan pacarku ini..." },
        { src: "foto/WhatsApp Image 2026-05-07 at 15.58.47 - Copy.jpeg", caption: "Senyum kamu itu moodbooster paling ampuh buat aku." },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.19 (1) - Copy.jpeg", caption: "Setiap liat foto kamu, aku selalu jatuh cinta lagi." },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.19 - Copy.jpeg", caption: "Kamu itu definisi bidadari di dunia nyata bagi aku." },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.20 (1) - Copy.jpeg", caption: "Cantiknya kamu itu nggak ada tandingannya, sayang." },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.20 (2) - Copy.jpeg", caption: "Aku bener-bener beruntung banget bisa milikin kamu." },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.20 (3).jpeg", caption: "Semangat terus ya cantiknya aku!" },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.20.jpeg", caption: "Jangan pernah bosen ya denger aku bilang kamu cantik." },
        { src: "foto/WhatsApp Image 2026-05-08 at 14.57.04.jpeg", caption: "I love you to the moon and back, Cantik!" },
        { src: "foto/WhatsApp Image 2026-05-07 at 18.40.39.jpeg", caption: "Di mataku, kamu selalu jadi yang paling sempurna." },
        { src: "foto/WhatsApp Image 2026-05-07 at 15.53.56 - Copy - Copy.jpeg", caption: "Tetap jadi versi terbaik dirimu ya sayang..." },
        { src: "foto/WhatsApp Image 2026-05-07 at 15.58.47 - Copy - Copy.jpeg", caption: "Bahagia terus ya princess-ku." },
        { src: "foto/WhatsApp Image 2026-05-07 at 17.56.19 (1) - Copy - Copy.jpeg", caption: "Love you more than words can say! ❤️" }
    ];

    let currentPhoto = 0;
    const music = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    let isPlaying = false;

    // Start
    window.startSurprise = function() {
        music.play().catch(e => console.log(e));
        musicBtn.classList.add('playing');
        isPlaying = true;
        nextPage(2);
    };

    // Navigation
    window.nextPage = function(n) {
        const current = document.querySelector('.page.active');
        const next = document.getElementById('page' + n);

        gsap.to(current, { duration: 0.5, opacity: 0, onComplete: () => {
            current.classList.remove('active');
            current.style.display = 'none';
            next.style.display = 'flex';
            gsap.to(next, { duration: 0.5, opacity: 1 });
            next.classList.add('active');
            
            if (n === 2) startTypewriter();
        }});
    };

    // Typewriter
    function startTypewriter() {
        const text = "Sayang, aku buat ini khusus buat kamu. Aku cuma mau bilang kalau aku beruntung banget punya kamu. Kamu adalah segalanya buat aku...";
        const el = document.getElementById('typewriter');
        el.innerHTML = "";
        let i = 0;
        function type() {
            if (i < text.length) {
                el.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        type();
    }

    // Gallery
    const mainImg = document.getElementById('main-photo');
    const caption = document.getElementById('photo-caption');
    const indexText = document.getElementById('photo-index');
    const nextBtn = document.getElementById('gallery-next');

    window.nextPhoto = function() {
        if (currentPhoto < photos.length - 1) {
            currentPhoto++;
            updateGallery();
        }
    };

    window.prevPhoto = function() {
        if (currentPhoto > 0) {
            currentPhoto--;
            updateGallery();
        }
    };

    function updateGallery() {
        const p = photos[currentPhoto];
        gsap.to(mainImg, { duration: 0.3, opacity: 0, onComplete: () => {
            mainImg.src = p.src;
            caption.innerHTML = p.caption;
            indexText.innerHTML = `${currentPhoto + 1} / ${photos.length}`;
            gsap.to(mainImg, { duration: 0.3, opacity: 1 });
            
            if (currentPhoto === photos.length - 1) {
                nextBtn.style.display = 'inline-block';
            }
        }});
    }

    // Music Toggle
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicBtn.classList.remove('playing');
        } else {
            music.play();
            musicBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });

    // Floating Hearts
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = '100vh';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 4000);
    }, 400);
});
