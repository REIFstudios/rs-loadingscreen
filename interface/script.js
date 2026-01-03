const fakeLoadingText = document.getElementById('fake-loading-text');
const fakeWrapper = document.getElementById('fake-loading-wrapper');

/* GENERIC LOADING PHRASES */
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

/* ========================= */
/* FAKE LOADING TEXT LOOP    */
/* ========================= */
setInterval(() => {
    if (shuttingDown) return;

    dots = (dots % 3) + 1;

    fakeLoadingText.textContent =
        loadingPhrases[phraseIndex] + '.'.repeat(dots);

    phraseIndex = (phraseIndex + 1) % loadingPhrases.length;
}, 1400);

/* ========================= */
/* SHUTDOWN FROM LUA (NUI)   */
/* ========================= */
window.addEventListener('message', (event) => {
    const data = event.data;

    if (data?.type === 'prepareShutdown' && !shuttingDown) {
        shuttingDown = true;

        document.body.classList.add('fade-out');
        fakeWrapper.style.opacity = '0';
    }
});
