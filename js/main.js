const app = new BakeryApp();
document.getElementById("voiceDialog").addEventListener("close", app.voice.stopVoice);
window.addEventListener("storage", event => {
if (event.key !== "bings-weblab-orders") return;
try {
const updated = JSON.parse(event.newValue || "[]");
if (Array.isArray(updated)) {
app.state.orders = updated;
app.render();
}
} catch {
}
});
if (location.hash === "#owner") {
app.switchRole(true);
} else {
app.render();
}

