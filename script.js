const CONFIG = {
    password: 'i love you bayko', // Default password
    galleryImages: [
        'assets/1.jpeg',
        'assets/2.jpeg',
        'assets/3.jpeg',
        'assets/4.jpeg',
        'assets/5.jpeg',
        'assets/6.jpeg'
    ],
    floatingTexts: [
        "You make my heart happy 🥰",
        "Still my favorite human.",
        "I’d choose you every time 💕",
        "You're my forever 💖",
        "Happy Birthday, Love! 🎂",
        "My heart beats for you 💓"
    ]
};

// Elements
const passwordScreen = document.getElementById('password-screen');
const mainContent = document.getElementById('main-content');
const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const errorMsg = document.getElementById('error-msg');
const bgMusic = document.getElementById('bg-music');
const unlockSound = document.getElementById('unlock-sound');
const musicToggle = document.getElementById('music-toggle');
const floatingContainer = document.getElementById('floating-elements-container');
const gallery = document.getElementById('gallery');
const typingText = document.getElementById('typing-text');
const lastSurpriseBtn = document.getElementById('last-surprise-btn');
const hiddenMessage = document.getElementById('hidden-message');

let musicPlaying = false;

// Initialize Floating Hearts
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = ['❤️', '💖', '✨', '🌸', '💕'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
    heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
    floatingContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 10000);
}

setInterval(createFloatingHeart, 500);

// Password Logic
unlockBtn.addEventListener('click', () => {
    const entered = passwordInput.value.toLowerCase().trim();
    if (entered === CONFIG.password) {
        unlockSuprise();
    } else {
        errorMsg.classList.remove('hidden');
        passwordInput.value = '';
        setTimeout(() => errorMsg.classList.add('hidden'), 3000);
    }
});

passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') unlockBtn.click();
});

function unlockSuprise() {
    unlockSound.play();

    // Confetti!
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ffb7c5', '#e0b0ff', '#ffffff', '#ff6b81']
    });

    passwordScreen.classList.add('hidden');
    setTimeout(() => {
        mainContent.classList.remove('hidden');
        setupGallery();
        startTyping();
        startFloatingBubbles();
        // Try to play music (might need interaction check but button exists)
        toggleMusic();
    }, 800);
}

// Gallery Setup
function setupGallery() {
    CONFIG.galleryImages.forEach(src => {
        const item = document.createElement('div');
        item.className = 'photo-item';
        const img = document.createElement('img');
        img.src = src;
        img.loading = 'lazy';
        item.appendChild(img);

        item.addEventListener('click', () => {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `<img src="${src}">`;
            modal.onclick = () => modal.remove();
            document.body.appendChild(modal);
        });

        gallery.appendChild(item);
    });
}

// Typing Animation
const message = "Happy Birthday to the cutest person in my world 💗\nThank you for existing. Thank you for loving me.";
let charIndex = 0;

function startTyping() {
    if (charIndex < message.length) {
        typingText.innerHTML += message.charAt(charIndex) === '\n' ? '<br>' : message.charAt(charIndex);
        charIndex++;
        setTimeout(startTyping, 100);
    } else {
        lastSurpriseBtn.classList.remove('hidden');
    }
}

// Final Surprise
lastSurpriseBtn.addEventListener('click', () => {
    hiddenMessage.classList.remove('hidden');
    lastSurpriseBtn.classList.add('hidden');
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });

    confetti({
        particleCount: 100,
        gravity: 0.5,
        ticks: 200,
        colors: ['#ff6b81', '#ffffff']
    });
});

// Music Control
musicToggle.addEventListener('click', toggleMusic);

function toggleMusic() {
    if (musicPlaying) {
        bgMusic.pause();
        musicToggle.innerHTML = '🔇';
    } else {
        bgMusic.play().catch(e => console.log("Music auto-play blocked", e));
        musicToggle.innerHTML = '🎵';
    }
    musicPlaying = !musicPlaying;
}

// Random Floating Bubbles
function startFloatingBubbles() {
    setInterval(() => {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        bubble.innerText = CONFIG.floatingTexts[Math.floor(Math.random() * CONFIG.floatingTexts.length)];
        bubble.style.top = (Math.random() * 60 + 20) + 'vh';
        bubble.style.left = (Math.random() * 60 + 20) + 'vw';
        document.body.appendChild(bubble);

        setTimeout(() => bubble.remove(), 5000);
    }, 4000);
}
