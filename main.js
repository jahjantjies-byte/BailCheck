https://github.com/YOUR_USERNAME/BailCheck
// ==== BailCheck v1 — main.js ====

// Preloaded weekly check-in dates (example, adjust later)
const preloadedDates = ["2026-01-08", "2026-01-15", "2026-01-22"];

// Select DOM elements
const nextDateEl = document.getElementById("next-date");
const countdownEl = document.getElementById("countdown");
const statusEl = document.getElementById("status");
const checkinBtn = document.getElementById("checkin-btn");
const cameraContainer = document.getElementById("camera-container");
const cameraPreview = document.getElementById("camera-preview");
const captureBtn = document.getElementById("capture-btn");

// Track current check-in index
let currentIndex = 0;

// ==== Display next check-in date ====
function updateNextCheckin() {
  const nextDate = new Date(preloadedDates[currentIndex]);
  const today = new Date();

  // Update next date
  nextDateEl.textContent = nextDate.toDateString();

  // Countdown calculation
  const diff = nextDate - today;
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  countdownEl.textContent = `${days} day(s) remaining`;

  // Status update
  if (days > 0) statusEl.textContent = "Status: On Track ✅";
  else if (days === 0) statusEl.textContent = "Status: Due Today ⚠️";
  else statusEl.textContent = "Status: Missed ❌";
}

// Initial update
updateNextCheckin();

// ==== Check-in button click ====
checkinBtn.addEventListener("click", () => {
  cameraContainer.style.display = "block"; // Show camera
  startCamera();
});

// ==== Start camera ====
function startCamera() {
  navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } })
    .then(stream => {
      cameraPreview.srcObject = stream;
    })
    .catch(err => {
      alert("Camera access failed: " + err.message);
    });
}

// ==== Capture selfie ====
captureBtn.addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = cameraPreview.videoWidth;
  canvas.height = cameraPreview.videoHeight;
  canvas.getContext("2d").drawImage(cameraPreview, 0, 0);
  const imageData = canvas.toDataURL("image/png");

  // Save selfie and timestamp to localStorage
  const checkinRecord = {
    date: preloadedDates[currentIndex],
    timestamp: new Date().toISOString(),
    selfie: imageData
  };
  localStorage.setItem(`checkin_${currentIndex}`, JSON.stringify(checkinRecord));

  // Stop camera
  cameraPreview.srcObject.getTracks().forEach(track => track.stop());
  cameraContainer.style.display = "none";

  // Move to next check-in
  currentIndex++;
  if (currentIndex >= preloadedDates.length) currentIndex = preloadedDates.length - 1;
  updateNextCheckin();

  alert("Check-in successful ✅");
});
