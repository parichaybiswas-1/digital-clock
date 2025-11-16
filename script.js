let alarmTime = null;
let alarmActive = false;

const clock = document.getElementById("clock");
const stars = document.getElementById("stars");
const sun = document.getElementById("sun");
const moon = document.getElementById("moon");
const alarmAudio = document.getElementById("alarmAudio");

/* Populate time dropdowns */
const hourSelect = document.getElementById("hour");
const minuteSelect = document.getElementById("minute");

for (let i = 1; i <= 12; i++) {
    hourSelect.innerHTML += `<option>${i}</option>`;
}

for (let i = 0; i < 60; i++) {
    minuteSelect.innerHTML += `<option>${i.toString().padStart(2, '0')}</option>`;
}

/* Update live time */
setInterval(() => {
    const now = new Date();

    let hrs = now.getHours();
    let mins = now.getMinutes();
    let secs = now.getSeconds();

    let ampm = hrs >= 12 ? "PM" : "AM";
    let displayHrs = hrs % 12 || 12;

    clock.textContent =
        `${displayHrs.toString().padStart(2, '0')}:` +
        `${mins.toString().padStart(2, '0')}:` +
        `${secs.toString().padStart(2, '0')} ${ampm}`;

    // Day / Night Background
    if (hrs >= 6 && hrs < 18) {
        // DAY
        document.getElementById("background").style.background = "linear-gradient(#87CEEB, #4facfe)";
        sun.style.opacity = 1;
        moon.style.opacity = 0;
        stars.style.opacity = 0;
    } else {
        // NIGHT
        document.getElementById("background").style.background = "linear-gradient(#020111, #000000)";
        sun.style.opacity = 0;
        moon.style.opacity = 1;
        stars.style.opacity = 0.7;
    }

    // Trigger alarm
    if (alarmActive && alarmTime === `${displayHrs}:${mins.toString().padStart(2, '0')} ${ampm}`) {
        alarmAudio.play();
        alert("⏰ Alarm Ringing!");
    }

}, 1000);

/* Set Alarm */
document.getElementById("setAlarmBtn").addEventListener("click", () => {
    const h = hourSelect.value;
    const m = minuteSelect.value;
    const ampm = document.getElementById("ampm").value;

    alarmTime = `${h}:${m} ${ampm}`;
    alarmActive = true;

    alert(`Alarm set for ${alarmTime}`);
});

/* Clear Alarm */
document.getElementById("clearAlarmBtn").addEventListener("click", () => {
    alarmActive = false;
    alarmAudio.pause();
    alarmAudio.currentTime = 0;
    alert("Alarm Cleared");
});
