class VoiceInput {
constructor() {
this.recognition = null;
this.voiceTarget = null;
this.voiceBase = "";
this.voiceFinal = "";
this.voiceUndo = new Map();
}
voiceStatus(message) {
const element = document.getElementById("voiceStatus");
if (element) element.textContent = message;
}

openVoice(id) {
app.voice.stopVoice();
app.voice.voiceTarget = id;
const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;
document.getElementById("voiceStart").disabled = !SpeechRecognition;
app.voice.voiceStatus(
SpeechRecognition
? "Select Start speaking, then allow microphone access if asked."
: (
"Voice input is unavailable in this browser. " +
"You can type, use your keyboard microphone, or choose Get help."
)
);
document.getElementById("voiceDialog").showModal();
}

startVoice() {
const field = document.getElementById(app.voice.voiceTarget);
const SpeechRecognition =
window.SpeechRecognition ||
window.webkitSpeechRecognition;
if (!field || !SpeechRecognition) return;
app.voice.stopVoice();
app.voice.voiceBase = field.value;
app.voice.voiceFinal = "";
app.voice.voiceUndo.set(app.voice.voiceTarget, app.voice.voiceBase);
const current = new SpeechRecognition();
app.voice.recognition = current;
current.lang = "en-US";
current.continuous = true;
current.interimResults = true;
current.onstart = () => {
document.getElementById("voiceStart").disabled = true;
document.getElementById("voiceStop").disabled = false;
app.voice.voiceStatus(
"Listening… Speak naturally. " +
"Choose Stop listening when finished."
);
};
current.onresult = event => {
let interim = "";
for (
let index = event.resultIndex;
index < event.results.length;
index++
) {
if (event.results[index].isFinal) {
app.voice.voiceFinal += event.results[index][0].transcript + " ";
} else {
interim += event.results[index][0].transcript;
}
}
field.value = [
app.voice.voiceBase.trim(),
app.voice.voiceFinal.trim()
].filter(Boolean).join(" ");
field.dispatchEvent(
new Event("input", { bubbles: true })
);
app.voice.voiceStatus(
interim
? "Hearing: " + interim
: "Added your words. Keep speaking, or choose Stop listening."
);
};
current.onerror = event => {
const errors = {
"not-allowed":
"Microphone permission was not granted. You can type instead.",
"audio-capture":
"No working microphone was found. You can type instead.",
"network":
"The speech service could not connect. Try again or type.",
"no-speech":
"No speech was heard. Try again or type.",
"aborted":
"Listening stopped."
};
app.voice.voiceStatus(
errors[event.error] ||
"Voice input stopped. Please try again or type."
);
current.failed = true;
};
current.onend = () => {
if (app.voice.recognition === current) app.voice.recognition = null;
document.getElementById("voiceStart").disabled = false;
document.getElementById("voiceStop").disabled = true;
if (!current.failed) {
app.voice.voiceStatus(
"Listening stopped. Review and edit your words."
);
}
};
try {
current.start();
} catch {
app.voice.recognition = null;
app.voice.voiceStatus(
"Voice input could not start. Try again or type."
);
}
}

stopVoice() {
if (app.voice.recognition) {
const current = app.voice.recognition;
app.voice.recognition = null;
current.stop();
}
const stopButton = document.getElementById("voiceStop");
const startButton = document.getElementById("voiceStart");
if (stopButton) stopButton.disabled = true;
if (startButton) {
startButton.disabled = !(
window.SpeechRecognition ||
window.webkitSpeechRecognition
);
}
}

undoVoice(id) {
app.voice.stopVoice();
const field = document.getElementById(id);
if (field && app.voice.voiceUndo.has(id)) {
field.value = app.voice.voiceUndo.get(id);
field.dispatchEvent(
new Event("input", { bubbles: true })
);
app.voice.voiceUndo.delete(id);
app.toast("Dictation undone. Your earlier text is restored.");
} else {
app.toast("There is no dictation to undo for this field.");
}
}
}
