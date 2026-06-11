const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const millisecondsEl = document.getElementById("milliseconds");
const displayEl = document.getElementById("display");

const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

let elapsed = 0;
let startTime = null;
let animationId = null;

function formatTime(ms) {
  const totalCentiseconds = Math.floor(ms / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
    centiseconds: String(centiseconds).padStart(2, "0"),
  };
}

function toDuration(ms) {
  const { hours, minutes, seconds, centiseconds } = formatTime(ms);
  const h = Number(hours);
  const m = Number(minutes);
  const s = Number(seconds);
  const cs = Number(centiseconds);

  let duration = "PT";
  if (h) duration += `${h}H`;
  if (m) duration += `${m}M`;
  duration += `${s}.${cs}S`;
  return duration;
}

function getElapsed() {
  if (startTime === null) return elapsed;
  return elapsed + (performance.now() - startTime);
}

function updateDisplay() {
  const { hours, minutes, seconds, centiseconds } = formatTime(getElapsed());

  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
  millisecondsEl.textContent = centiseconds;
  displayEl.setAttribute("datetime", toDuration(getElapsed()));
}

function tick() {
  updateDisplay();
  animationId = requestAnimationFrame(tick);
}

function start() {
  if (startTime !== null) return;
  startTime = performance.now();
  tick();
}

function pause() {
  if (startTime === null) return;
  elapsed += performance.now() - startTime;
  startTime = null;
  cancelAnimationFrame(animationId);
  animationId = null;
  updateDisplay();
}

function reset() {
  if (startTime !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
    startTime = null;
  }
  elapsed = 0;
  updateDisplay();
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);

updateDisplay();
