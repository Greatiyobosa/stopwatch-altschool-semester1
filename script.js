// Variables to track time
let hours = 0;
let minutes = 0;
let seconds = 0;

// Timer (running or not)
let timer;
let running = false;

// Function to update the display every second
function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

  // Update the text in the display area
  document.getElementById("display").textContent = `${h}:${m}:${s}`;
}

// Function that increases time
function count() {
  seconds++;
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  updateDisplay();
}

// Start or stop the timer
function toggle() {
  if (!running) {
    timer = setInterval(count, 1000); 
    running = true;
  } else {
    clearInterval(timer); 
    running = false;
  }
}

// Reset the stopwatch when the Reset button is clicked
document.getElementById("clearText").addEventListener("click", () => {
  clearInterval(timer); 
  running = false;
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay(); 
});

// Initialize display when page loads
updateDisplay();

// Automatically show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
