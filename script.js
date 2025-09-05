const timer = document.querySelector("#timer");

let startTime = 0;
let elapsedTime = 0;
let intervalId;

const updateDisplay = () => {
  const time = elapsedTime + Date.now() - startTime;

  let hours = Math.floor(time / (1000 * 60 * 60));
  let minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((time % (1000 * 60)) / 1000);
  let ms = Math.floor((time % 1000) / 10);

  hours = hours.toString().padStart(2, "0");
  minutes = minutes.toString().padStart(2, "0");
  seconds = seconds.toString().padStart(2, "0");
  ms = ms.toString().padStart(2, "0");
  timer.textContent = `${hours}:${minutes}:${seconds}.${ms}`;
};

function start() {
  if (!intervalId) {
    startTime = Date.now();
    intervalId = setInterval(updateDisplay, 10);
  }
}

function stop() {
  if (intervalId) {
    clearInterval(intervalId);
    elapsedTime += Date.now() - startTime;
    intervalId = null;
  }
}

function reset() {
  clearInterval(intervalId);
  elapsedTime = 0;
  startTime = 0;
  intervalId = null;
  timer.textContent = "00:00:00.00";
}
