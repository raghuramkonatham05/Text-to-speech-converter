const speech = new SpeechSynthesisUtterance();
const voiceSelect = document.getElementById("voice-select");
const textInput = document.getElementById("text-input");

let voices = [];

function loadVoices() {
  const allVoices = window.speechSynthesis.getVoices();

  // ✅ Keep only the high-quality English Google voices
  const googleVoices = allVoices.filter(v =>
    v.name.includes("Google US English") ||
    v.name.includes("Google UK English Female") ||
    v.name.includes("Google UK English Male") ||
    v.name.includes("Google English (India)") ||
    v.name.includes("Google Australian English")
  );

  // If no Google voices found (e.g. on macOS), fallback to first 2 English voices
  voices = googleVoices.length > 0
    ? googleVoices
    : allVoices.filter(v => v.lang.startsWith("en")).slice(0, 2);

  // ✅ Create a friendly label
  voiceSelect.innerHTML = "";
  voices.forEach((voice, i) => {
    let label = "English – US";
    if (voice.name.includes("UK")) label = "English – UK";
    else if (voice.name.includes("India")) label = "English – India";
    else if (voice.name.includes("Australian")) label = "English – Australia";
    else if (voice.lang.includes("en-AU")) label = "English – Australia";
    else if (voice.lang.includes("en-GB")) label = "English – UK";

    const option = document.createElement("option");
    option.value = i;
    option.textContent = label;
    voiceSelect.appendChild(option);
  });

  // Default voice
  if (voices.length > 0) {
    speech.voice = voices[0];
  }

  console.log("Loaded voices:", voices.map(v => `${v.name} (${v.lang})`));
}

window.speechSynthesis.onvoiceschanged = loadVoices;

voiceSelect.addEventListener("change", () => {
  speech.voice = voices[voiceSelect.value];
});

document.getElementById("play").addEventListener("click", () => {
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
  }

  const text = textInput.value.trim();
  if (!text) {
    alert("Please enter some text first!");
    return;
  }

  speech.text = text;
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
});
