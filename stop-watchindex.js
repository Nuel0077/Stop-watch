let timer;
let seconds = 0, minutes = 0, hours = 0;
let isRunning = false;

function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    document.getElementById("display").textContent = `${h}:${m}:${s}`;
}

function toogleTimer() {
    if (!isRunning) {
        startTimer();
    } else {
        pauseTimer();
    }
}

function startTimer() {
    isRunning = true;
    document.getElementById("startBtn").textContent = "Pause"
    timer = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
        }
        updateDisplay();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
    document.getElementById("startBtn").textContent = "Start";
}

function stopTimer() {
    clearInterval(timer);
    isRunning = false;
    document.getElementById("startBtn").textContent = "Start";
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
    document.getElementById("startBtn").textContent = "Start";
}

updateDisplay(); // Initialize Display