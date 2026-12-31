const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progress = document.querySelector('.progress');

// Add envelope functionality
const envelope = document.querySelector('.envelope');
const front = document.querySelector('.front');

const modalOverlay = document.querySelector('.modal-overlay');
const closeModal = document.querySelector('.close-modal');

envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    modalOverlay.classList.add('active');
});

closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    setTimeout(() => {
        envelope.classList.remove('open');
    }, 300);
});

modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        closeModal.click();
    }
});

// Play/Pause functionality
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().then(() => {
            playBtn.textContent = '⏸';
        }).catch((error) => {
            console.error('Audio playback failed:', error);
            playBtn.textContent = '▶';
        });
    } else {
        audio.pause();
        playBtn.textContent = '▶';
    }
});

// Update progress bar
audio.addEventListener('timeupdate', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        currentTimeEl.textContent = formatTime(audio.currentTime);
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${progressPercent}%`;
    }
});

// Reset controls when song ends
audio.addEventListener('ended', () => {
    playBtn.textContent = '▶';
    progress.style.width = '0%';
});

// Previous and Next buttons (for future implementation)
prevBtn.addEventListener('click', () => {
    audio.currentTime = 0;
});

nextBtn.addEventListener('click', () => {
    audio.currentTime = 0;
});

const progressBar = document.querySelector('.progress-bar');
let isDragging = false;

// Progress bar click functionality
progressBar.addEventListener('click', (e) => {
    if (!Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const progressBarRect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - progressBarRect.left) / progressBarRect.width;
    audio.currentTime = percent * audio.duration;
    updateTimeDisplay(percent);
});

// Progress bar drag functionality
progressBar.addEventListener('mousedown', () => {
    isDragging = true;
});

document.addEventListener('mousemove', (e) => {
    if (isDragging && Number.isFinite(audio.duration) && audio.duration > 0) {
        const progressBarRect = progressBar.getBoundingClientRect();
        const percent = Math.min(Math.max((e.clientX - progressBarRect.left) / progressBarRect.width, 0), 1);
        audio.currentTime = percent * audio.duration;
        updateTimeDisplay(percent);
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

// Add touch support for mobile devices
progressBar.addEventListener('touchstart', (e) => {
    isDragging = true;
});

progressBar.addEventListener('touchmove', (e) => {
    if (isDragging && Number.isFinite(audio.duration) && audio.duration > 0) {
        const progressBarRect = progressBar.getBoundingClientRect();
        const percent = Math.min(Math.max((e.touches[0].clientX - progressBarRect.left) / progressBarRect.width, 0), 1);
        audio.currentTime = percent * audio.duration;
    }
});

progressBar.addEventListener('touchend', () => {
    isDragging = false;
});

const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');

// Format time in MM:SS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Update timer display
audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('timeupdate', () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        currentTimeEl.textContent = formatTime(audio.currentTime);
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${progressPercent}%`;
    }
});

// Update timer when progress bar is clicked or dragged
function updateTimeDisplay(percent) {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        const time = percent * audio.duration;
        currentTimeEl.textContent = formatTime(time);
    }
}

audio.addEventListener('error', () => {
    console.error('Unable to load audio:', audio.currentSrc || audio.src);
});

// Romantic little surprises
const candleFlame = document.getElementById('candleFlame');
const blowCandleBtn = document.getElementById('blowCandleBtn');

blowCandleBtn.addEventListener('click', () => {
    candleFlame.classList.toggle('out');
    const isOut = candleFlame.classList.contains('out');
    blowCandleBtn.textContent = isOut ? 'Light it Again ✨' : 'Blow the Candle 🕯️';
});

const cameraModal = document.getElementById('cameraModal');
const openCameraBtn = document.getElementById('openCameraBtn');
const closeCameraBtn = document.getElementById('closeCameraBtn');
const cameraStream = document.getElementById('cameraStream');
const cameraCanvas = document.getElementById('cameraCanvas');
const capturePhotoBtn = document.getElementById('capturePhotoBtn');
const cameraMessage = document.getElementById('cameraMessage');
let activeCameraStream = null;

function stopCamera() {
    if (activeCameraStream) {
        activeCameraStream.getTracks().forEach((track) => track.stop());
        activeCameraStream = null;
    }
    cameraStream.srcObject = null;
}

openCameraBtn.addEventListener('click', async () => {
    cameraModal.classList.add('active');
    cameraModal.setAttribute('aria-hidden', 'false');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        cameraMessage.textContent = 'Camera is not supported by this browser.';
        return;
    }

    try {
        activeCameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: false
        });
        cameraStream.srcObject = activeCameraStream;
        cameraMessage.textContent = 'You are the queen of my world 👑';
        capturePhotoBtn.hidden = false;
    } catch (error) {
        console.error('Camera access failed:', error);
        cameraMessage.textContent = 'Please allow camera access to open the princess mirror.';
        capturePhotoBtn.hidden = true;
    }
});

closeCameraBtn.addEventListener('click', () => {
    cameraModal.classList.remove('active');
    cameraModal.setAttribute('aria-hidden', 'true');
    capturePhotoBtn.hidden = true;
    stopCamera();
});

cameraModal.addEventListener('click', (event) => {
    if (event.target === cameraModal) {
        closeCameraBtn.click();
    }
});

capturePhotoBtn.addEventListener('click', () => {
    if (!activeCameraStream) return;

    cameraCanvas.width = cameraStream.videoWidth;
    cameraCanvas.height = cameraStream.videoHeight;
    const context = cameraCanvas.getContext('2d');
    context.translate(cameraCanvas.width, 0);
    context.scale(-1, 1);
    context.drawImage(cameraStream, 0, 0, cameraCanvas.width, cameraCanvas.height);

    const link = document.createElement('a');
    link.download = 'my-princess.png';
    link.href = cameraCanvas.toDataURL('image/png');
    link.click();
    cameraMessage.textContent = 'A beautiful memory saved for you 💕';
});

const heartShowerBtn = document.getElementById('heartShowerBtn');

heartShowerBtn.addEventListener('click', () => {
    for (let index = 0; index < 28; index += 1) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
        heart.style.left = `${Math.random() * 100}vw`;
        heart.style.animationDelay = `${Math.random() * 1.2}s`;
        heart.style.animationDuration = `${2.8 + Math.random() * 1.8}s`;
        document.body.appendChild(heart);

        heart.addEventListener('animationend', () => heart.remove());
    }
});

// Three more romantic surprises
const relationshipTimer = document.getElementById('relationshipTimer');
const relationshipStart = new Date('2024-08-08T00:00:00');

function updateRelationshipTimer() {
    const elapsed = Date.now() - relationshipStart.getTime();
    if (elapsed < 0) {
        relationshipTimer.textContent = 'Our beautiful story is waiting to begin.';
        return;
    }

    const totalDays = Math.floor(elapsed / 86400000);
    const years = Math.floor(totalDays / 365);
    const remainingDays = totalDays % 365;

    relationshipTimer.textContent = years > 0
        ? `${years} ${years === 1 ? 'year' : 'years'}, ${remainingDays} days — and my love keeps growing ❤️`
        : `${remainingDays} beautiful days with you ❤️`;
}

updateRelationshipTimer();
setInterval(updateRelationshipTimer, 60000);

const loveReasonBtn = document.getElementById('loveReasonBtn');
const loveReason = document.getElementById('loveReason');
const loveReasons = [
    'You became my favourite notification.',
    'Every 3 AM conversation feels precious with you.',
    'You make long distances feel a little smaller.',
    'Your smile feels like peace in a noisy world.',
    'You are my comfort, my partner, and my best friend.',
    'Even ordinary days become memories with you.'
];

loveReasonBtn.addEventListener('click', () => {
    const reason = loveReasons[Math.floor(Math.random() * loveReasons.length)];
    loveReason.textContent = reason;
});

const roseRainBtn = document.getElementById('roseRainBtn');

roseRainBtn.addEventListener('click', () => {
    for (let index = 0; index < 36; index += 1) {
        const petal = document.createElement('span');
        petal.className = 'rose-petal';
        petal.textContent = ['🌹', '🌸', '🌺', '♥'][Math.floor(Math.random() * 4)];
        petal.style.left = `${Math.random() * 100}vw`;
        petal.style.setProperty('--drift', `${Math.round((Math.random() - 0.5) * 180)}px`);
        petal.style.setProperty('--fall-duration', `${3.2 + Math.random() * 2.5}s`);
        petal.style.animationDelay = `${Math.random() * 1.1}s`;
        document.body.appendChild(petal);

        petal.addEventListener('animationend', () => petal.remove());
    }
});
