const fakeLoadingText = document.getElementById('fake-loading-text');
const fakeWrapper = document.getElementById('fake-loading-wrapper');

/* BACKGROUND MUSIC */
const music = document.getElementById('bg-music');
const unlockBtn = document.getElementById('audio-unlock');

let audioContext = null;
let sourceNode = null;

/* LOADING PHRASES */
const loadingPhrases = [
    'Syncing world',
    'Loading systems',
    'Preparing environment',
    'Connecting to server',
    'Applying settings'
];

let shuttingDown = false;
let phraseIndex = 0;
let dots = 1;

/* INIT AUDIO (CRITICAL FOR REDM) */
function initAudio() {
    if (!music || audioContext) return;

    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    sourceNode = audioContext.createMediaElementSource(music);
    sourceNode.connect(audioContext.destination);

    music.volume = 0.25;
    music.loop = true;
    music.muted = false;

    music.play().catch(() => {
        console.log('Waiting for audio context unlock');
    });
}

/* FORCE AUDIO UNLOCK */
window.addEventListener('load', () => {
    // Simula uma interação válida
    unlockBtn.click();

    setTimeout(() => {
        initAudio();

        if (audioContext && audioContext.state === 'suspended') {
            audioContext.resume();
        }
    }, 300);
});

/* KEEP AUDIO CONTEXT ALIVE (WATCHDOG) */
setInterval(() => {
    if (audioContext && audioContext.state === 'suspended' && !shuttingDown) {
        audioContext.resume();
    }
}, 1000);

/* FAKE LOADING TEXT */
setInterval(() => {
    if (shuttingDown) return;

    dots = (dots % 3) + 1;
    fakeLoadingText.textContent =
        loadingPhrases[phraseIndex] + '.'.repeat(dots);

    phraseIndex = (phraseIndex + 1) % loadingPhrases.length;
}, 1400);

/* CHARACTER ROTATION */
const characters = document.querySelectorAll('.character-img');
let currentCharacter = 0;

setInterval(() => {
    characters[currentCharacter].classList.remove('active');
    currentCharacter = (currentCharacter + 1) % characters.length;
    characters[currentCharacter].classList.add('active');
}, 4500);

/* SHUTDOWN (FADE OUT MUSIC) */
window.addEventListener('message', (event) => {
    if (event.data?.type === 'prepareShutdown' && !shuttingDown) {
        shuttingDown = true;

        document.body.classList.add('fade-out');
        fakeWrapper.style.opacity = '0';

        if (music) {
            let vol = music.volume;

            const fadeOut = setInterval(() => {
                if (vol > 0.01) {
                    vol -= 0.02;
                    music.volume = Math.max(vol, 0);
                } else {
                    clearInterval(fadeOut);
                    music.pause();
                    music.currentTime = 0;
                }
            }, 80);
        }

        if (audioContext) {
            setTimeout(() => {
                audioContext.close();
            }, 1200);
        }
    }
});

/* TOGGLE MUSIC WITH SPACEBAR */
document.addEventListener('keydown', (event) => {
    // Evita repetir se segurar a tecla
    if (event.repeat) return;

    // Verifica se é a tecla espaço
    if (event.code === 'Space') {
        event.preventDefault();

        if (!music) return;

        if (music.paused) {
            music.play().catch(err => {
                console.log('Music resume failed:', err);
            });
        } else {
            music.pause();
        }
    }
});