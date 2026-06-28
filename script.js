const nameInput = document.getElementById('nameInput');
const pickBtn = document.getElementById('pickBtn');
const resultSection = document.getElementById('resultSection');
const winnerDisplay = document.getElementById('winnerDisplay');
const resetBtn = document.getElementById('resetBtn');

let namesList = [];
let rollingInterval;

function getNames() {
    const rawNames = nameInput.value.split('\n');
    return rawNames.map(n => n.trim()).filter(n => n.length > 0);
}

function startPicking() {
    namesList = getNames();
    
    if (namesList.length === 0) {
        alert("Tolong masukkan setidaknya satu nama!");
        return;
    }
    
    if (namesList.length === 1) {
        alert("Tolong masukkan lebih dari satu nama untuk memilih pemenang.");
        return;
    }

    // Tampilkan bagian hasil (di bawah input) tanpa menyembunyikan input
    resultSection.classList.remove('hidden');
    
    // Disable buttons during rolling
    pickBtn.disabled = true;
    resetBtn.disabled = true;
    pickBtn.textContent = "Mengacak...";
    
    winnerDisplay.classList.add('rolling');
    
    let counter = 0;
    const duration = 3000; // 3 seconds
    const intervalTime = 50; 
    const maxRolls = duration / intervalTime;

    rollingInterval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * namesList.length);
        winnerDisplay.textContent = namesList[randomIndex];
        counter++;
        
        if (counter >= maxRolls) {
            clearInterval(rollingInterval);
            finishPicking();
        }
    }, intervalTime);
}

function finishPicking() {
    winnerDisplay.classList.remove('rolling');
    
    // Pick final winner safely
    const finalIndex = Math.floor(Math.random() * namesList.length);
    const winner = namesList[finalIndex];
    winnerDisplay.textContent = winner;
    
    // Re-enable buttons
    pickBtn.disabled = false;
    resetBtn.disabled = false;
    pickBtn.textContent = "Acak Lagi";

    // Fire confetti
    triggerConfetti();
}

function triggerConfetti() {
    if (typeof confetti === 'function') {
        const count = 200;
        const defaults = {
            origin: { y: 0.7 }
        };

        function fire(particleRatio, opts) {
            confetti(Object.assign({}, defaults, opts, {
                particleCount: Math.floor(count * particleRatio)
            }));
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    }
}

function clearNames() {
    nameInput.value = '';
    resultSection.classList.add('hidden');
    winnerDisplay.textContent = '';
    pickBtn.textContent = "Pick a Winner";
}

pickBtn.addEventListener('click', startPicking);
resetBtn.addEventListener('click', clearNames);
