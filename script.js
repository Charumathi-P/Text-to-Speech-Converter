// Select Elements
const text = document.getElementById("text");
const voiceSelect = document.getElementById("voiceSelect");
const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");
const volume = document.getElementById("volume");
const speakBtn = document.getElementById("speak");
const pauseBtn = document.getElementById("pause");
const resumeBtn = document.getElementById("resume");
const stopBtn = document.getElementById("stop");
const clearBtn = document.getElementById("clear");
const themeBtn = document.getElementById("themeBtn");
let voices = [];
let speech = new SpeechSynthesisUtterance();
// Load Voices
function loadVoices() {
    voices = speechSynthesis.getVoices();
    voiceSelect.innerHTML = "";
    voices.forEach((voice, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = `${voice.name} (${voice.lang})`;
        voiceSelect.appendChild(option);
    });
}
// Some browsers load voices asynchronously
speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();
// Speak
speakBtn.addEventListener("click", () => {
    if (text.value.trim() === "") {
        alert("Please enter some text!");
        return;
    }
    speech.text = text.value;
    speech.voice = voices[voiceSelect.value];
    speech.rate = rate.value;
    speech.pitch = pitch.value;
    speech.volume = volume.value;
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
});
// Pause
pauseBtn.addEventListener("click", () => {
    speechSynthesis.pause();
});
// Resume
resumeBtn.addEventListener("click", () => {
    speechSynthesis.resume();
});
// Stop
stopBtn.addEventListener("click", () => {
    speechSynthesis.cancel();
});
// Clear
clearBtn.addEventListener("click", () => {
    text.value = "";
    speechSynthesis.cancel();
});
// Dark Mode
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️ Light Mode";
    } else {
        themeBtn.innerHTML = "🌙 Dark Mode";
    }
}); 
