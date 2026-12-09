class BakeryApp {
constructor() {
this.repository = new OrderRepository();
this.state = { IS_OWNER: false, orders: [], draft: CakeDraft.create(), page: "home", step: 0, selected: null, filter: "", editDecoration: -1, ...this.repository.load() };
this.views = new BakeryViews();
this.voice = new VoiceInput();
}
save() {
try { this.repository.save(this.state.orders, this.state.draft); return true; }
catch { this.toast("Browser storage is full or unavailable. Changes may be temporary. Export your records before leaving."); return false; }
}
toast(message) {
clearTimeout(app.toastTimer);
document.getElementById("toast").textContent = message;
document.getElementById("toast").style.display = "block";
app.toastTimer = setTimeout(() => {
document.getElementById("toast").style.display = "none";
}, 5000);
}

set(key, value) {
app.state.draft[key] = value;
if (key === "contact") {
const marker = document.getElementById("email-required");
const email = document.getElementById("email");
if (marker) marker.hidden = value !== "Email";
if (email) email.setAttribute("aria-required", String(value === "Email"));
}
app.save();
if (app.state.page === "build") {
const summary = document.getElementById("cake-summary");
if (summary) summary.outerHTML = app.views.summary();
}
}

go(destination) {
app.voice.stopVoice();
if (
!app.state.IS_OWNER &&
["staff", "stafforder", "prep", "plan"].includes(destination)
) {
return;
}
app.state.page = destination;
app.render();
window.scrollTo(0, 0);
}

switchRole(owner) {
app.voice.stopVoice();
app.state.IS_OWNER = owner;
app.state.page = owner ? "staff" : "home";
location.hash = owner ? "owner" : "customer";
document.getElementById("ownerNav").hidden = !owner;
app.render();
window.scrollTo(0, 0);
}

start(source = "Online") {
app.state.draft = { ...CakeDraft.create(), source };
app.state.step = 0;
app.save();
app.go("build");
}

resume() {
app.state.step = 0;
app.go("build");
}

jumpTo(number) {
app.voice.stopVoice();
app.state.step = number;
app.go("build");
}

showDec(index = -1) {
app.state.editDecoration = index;
const decoration = index >= 0
? app.state.draft.decorations[index]
: {
type: "Flowers",
color: "",
qty: "",
place: "Top edge",
note: ""
};
const decorationTypes = ["Flowers", "Butterflies", "Border", "Topper", "Edible image", "Sprinkles", "Hand-painted pattern", "Other"];
// Keep custom types from previously saved drafts selectable when editing.
if (decoration.type && !decorationTypes.includes(decoration.type)) decorationTypes.push(decoration.type);
document.getElementById("deceditor").innerHTML = `
<div
class="card"
style="margin-top:20px; background:#f5eee6"
>
<h3>${index >= 0 ? "Edit" : "Add"} a decoration</h3>
<div class="fields">
<label>
Decoration ${app.views.requiredMark()}
<select id="dtype" onchange="app.previewDecoration()">
${decorationTypes.map(type => `<option value="${Utils.esc(type)}" ${type === decoration.type ? "selected" : ""}>${Utils.esc(type)}</option>`).join("")}
</select>
<span class="small muted">Choose Other and describe a custom decoration in Extra details.</span>
</label>
<label>
Color
<input
id="dcolor"
oninput="app.previewDecoration()"
value="${Utils.esc(decoration.color)}"
placeholder="Purple and white, or help me decide"
>
</label>
<label>
How many / how much?
<input
id="dqty"
oninput="app.previewDecoration()"
value="${Utils.esc(decoration.qty)}"
placeholder="Six flowers, or baker’s choice"
>
</label>
<label>
Where?
<select id="dplace" onchange="app.previewDecoration()">
${[
"Top center",
"Top edge",
"Sides",
"Bottom border",
"Top tier",
"Middle tier",
"Bottom tier",
"Baker’s choice",
"Other (describe below)"
].map(place => `
<option
${place === decoration.place ? "selected" : ""}
>
${place}
</option>
`).join("")}
</select>
</label>
<label class="full">
Extra details
<textarea
id="dnote"
placeholder="Size, pattern, or inspiration photo"
>${Utils.esc(decoration.note)}</textarea>
${app.views.voiceControl("dnote", "Speak decoration details")}
</label>
</div>
<div class="actions">
<button class="primary" onclick="app.saveDec()">
Save decoration
</button>
<button onclick="app.cancelDecoration()">
Cancel
</button>
</div>
</div>
`;
document.getElementById("dtype").focus();
}

previewDecoration() {
const draft = app.state.draft;
const decorations = draft.decorations.slice();
const decoration = {
type: document.getElementById("dtype").value.trim(),
color: document.getElementById("dcolor").value.trim(),
qty: document.getElementById("dqty").value.trim(),
place: document.getElementById("dplace").value
};
if (app.state.editDecoration >= 0) decorations[app.state.editDecoration] = decoration;
else if (decoration.type) decorations.push(decoration);
const summary = document.getElementById("cake-summary");
if (summary) summary.outerHTML = app.views.summary({ ...draft, decorations });
}

cancelDecoration() {
document.getElementById("deceditor").innerHTML = "";
const summary = document.getElementById("cake-summary");
if (summary) summary.outerHTML = app.views.summary();
}

saveDec() {
const decoration = {
type: document.getElementById("dtype").value.trim(),
color: document.getElementById("dcolor").value.trim() || "Baker’s choice",
qty: document.getElementById("dqty").value.trim() || "Baker’s choice",
place: document.getElementById("dplace").value,
note: document.getElementById("dnote").value.trim()
};
if (!decoration.type) {
document.getElementById("dtype").focus();
return;
}
if (app.state.editDecoration >= 0) {
app.state.draft.decorations[app.state.editDecoration] = decoration;
} else {
app.state.draft.decorations.push(decoration);
}
const saved = app.save();
app.render();
if (saved) {
app.toast("Decoration saved. Add another whenever you like.");
}
}

async addImages(fileInput) {
for (const file of fileInput.files) {
if (app.state.draft.images.length >= 3) {
app.toast("You can add up to 3 inspiration photos.");
break;
}
if (!file.type.startsWith("image/")) continue;
try {
const url = await new Promise((resolve, reject) => {
const reader = new FileReader();
reader.onload = () => resolve(reader.result);
reader.onerror = reject;
reader.readAsDataURL(file);
});
const image = new Image();
await new Promise((resolve, reject) => {
image.onload = resolve;
image.onerror = reject;
image.src = url;
});
const canvas = document.createElement("canvas");
const ratio = Math.min(
1,
700 / image.width,
700 / image.height
);
canvas.width = Math.round(image.width * ratio);
canvas.height = Math.round(image.height * ratio);
canvas.getContext("2d").drawImage(
image,
0,
0,
canvas.width,
canvas.height
);
app.state.draft.images.push(
canvas.toDataURL("image/jpeg", 0.75)
);
} catch {
app.toast("That image could not be opened. Choose another.");
}
}
app.save();
app.render();
}

pickupError() {
if (!app.state.draft.date || !app.state.draft.time) {
return "Please choose a pickup date and time.";
}
if (app.state.draft.date < Utils.todayValue()) {
return "Please choose today or a future pickup date.";
}
if (
app.state.draft.size.includes("no fill") &&
app.state.draft.filling !== "No filling"
) {
return (
"This size is listed without filling. " +
"Select No filling or choose another size."
);
}
return "";
}

contactError() {
if (!app.state.draft.name.trim() || !app.state.draft.phone.trim()) {
return "Please enter a demo name and phone number.";
}
if (
app.state.draft.contact === "Email" &&
!/^[^\s@]+@[^\s@]+\.[^\s@]+document.getElementById/.test(app.state.draft.email || "")
) {
return "Enter an email address or choose Phone or Text.";
}
return "";
}

next() {
app.voice.stopVoice();
if (app.state.step === 3) {
const pickupProblem = app.pickupError();
if (pickupProblem) {
app.state.step = 0;
app.render();
document.getElementById("error").textContent = pickupProblem;
return;
}
const contactProblem = app.contactError();
if (contactProblem) {
app.state.step = 2;
app.render();
document.getElementById("error").textContent = contactProblem;
return;
}
}
let error = "";
if (app.state.step === 0) error = app.pickupError();
if (app.state.step === 2) error = app.contactError();
if (app.state.step === 3 && !document.getElementById("reviewcheck").checked) {
error = "Please confirm you have checked the details.";
}
if (error) {
document.getElementById("error").textContent = error;
return;
}
if (app.state.step < 3) {
app.state.step++;
app.render();
window.scrollTo(0, 0);
return;
}
const order = {
...JSON.parse(JSON.stringify(app.state.draft)),
id: "BG-" + Date.now().toString(36).toUpperCase(),
status: "Needs review",
created: new Date().toISOString(),
history: [{
text: "Request received — pickup not confirmed",
at: new Date().toISOString()
}]
};
app.state.orders.unshift(order);
app.state.selected = order.id;
app.state.draft = CakeDraft.create();
const saved = app.save();
app.go("request");
if (saved) {
app.toast(
"Your demo request is saved. " +
"A baker would review it next."
);
}
}

addHistory(order, text) {
if (!order.history) order.history = [];
order.history.push({
text,
at: new Date().toISOString()
});
}

approve() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order || order.status !== "Awaiting approval") return;
if (!document.getElementById("approvecheck").checked) {
app.toast("Please check the approval box first.");
return;
}
order.status = "Confirmed";
app.addHistory(
order,
"Customer approved quote and pickup details"
);
app.save();
app.render();
}

changeRequest() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order) return;
order.status = "Needs review";
app.addHistory(
order,
"Customer requested a revision; prior quote needs review"
);
const saved = app.save();
app.render();
document.getElementById("customerMessage").focus();
if (saved) {
app.toast(
"Describe the changes below so the baker can revise the quote."
);
}
}

sendMessage(who) {
const field = document.getElementById(
who === "Customer" ? "customerMessage" : "staffMessage"
);
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!field || !order || !field.value.trim()) return;
if (!order.messages) order.messages = [];
order.messages.push({
who,
text: field.value.trim(),
at: new Date().toISOString()
});
const saved = app.save();
app.render();
if (saved) app.toast("Demo message saved.");
}

callback() {
const name = document.getElementById("helpname").value.trim();
const phone = document.getElementById("helpnumber").value.trim();
if (!name || !phone) {
app.toast("Enter a demo name and callback number.");
return;
}
const order = {
...JSON.parse(JSON.stringify(app.state.draft)),
name,
phone,
id: "BG-" + Date.now().toString(36).toUpperCase(),
status: "Callback requested",
created: new Date().toISOString(),
history: [{
text: "Callback requested; saved draft attached",
at: new Date().toISOString()
}]
};
app.state.orders.unshift(order);
const saved = app.save();
document.getElementById("help").close();
if (saved) {
app.toast(
"Your demo callback request is saved. No call will be made."
);
}
}

quoteTotal() {
const total = [
"base",
"ingredients",
"decoration",
"labor",
"rush"
].reduce((sum, key) => {
return sum + (
Number(document.getElementById("quote-" + key).value) || 0
);
}, 0);
document.getElementById("quoteTotal").textContent = "$" + total.toFixed(2);
return total;
}

sendQuote() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order) return;
const items = {};
for (const key of [
"base",
"ingredients",
"decoration",
"labor",
"rush"
]) {
const value = Number(document.getElementById("quote-" + key).value || 0);
if (
!Number.isFinite(value) ||
value < 0 ||
value > 100000
) {
app.toast("Enter valid, nonnegative quote amounts.");
return;
}
items[key] = Math.round(value * 100) / 100;
}
const total = Math.round(
Object.values(items).reduce(
(sum, amount) => sum + amount,
0
) * 100
) / 100;
if (total <= 0) {
app.toast("Enter a quote greater than $0.");
return;
}
const proposal = document.getElementById("proposal").value.trim();
if (!proposal) {
app.toast("Describe the design included in this quote.");
return;
}
if (
!order.date ||
!order.time ||
!order.name ||
!order.phone
) {
app.toast(
"This record needs pickup and contact details before quoting."
);
return;
}
order.quoteItems = items;
order.quote = total;
order.proposal = proposal;
order.status = "Awaiting approval";
app.addHistory(
order,
"Baker saved a $" + total.toFixed(2) +
" quote; awaiting customer approval"
);
const saved = app.save();
app.render();
if (saved) {
app.toast(
"Quote saved. Switch to Customer view → " +
"My requests to approve."
);
}
}

declineRequest() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order) return;
const note = document.getElementById("proposal").value.trim();
if (!note) {
app.toast("Explain why the request cannot be fulfilled.");
return;
}
order.status = "Declined";
if (!order.messages) order.messages = [];
order.messages.push({
who: "Baker",
text: note,
at: new Date().toISOString()
});
app.addHistory(order, "Baker declined the request");
app.save();
app.render();
}

updatePickup() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order) return;
const date = document.getElementById("staffDate").value;
const time = document.getElementById("staffTime").value;
if (!date || !time) {
app.toast("Choose both a date and time.");
return;
}
if (date < Utils.todayValue()) {
app.toast("Choose today or a future pickup date.");
return;
}
if (date === order.date && time === order.time) {
app.toast("Pickup details have not changed.");
return;
}
order.date = date;
order.time = time;
order.status = "Needs review";
app.addHistory(
order,
"Pickup revised; quote and customer approval need review"
);
app.save();
app.render();
}

advanceOrder(status) {
const order = app.state.orders.find(item => item.id === app.state.selected);
const allowed = {
"Confirmed": "In production",
"In production": "Ready for pickup",
"Ready for pickup": "Completed"
};
if (!order || allowed[order.status] !== status) return;
order.status = status;
app.addHistory(order, "Baker marked order: " + status);
app.save();
app.render();
}

exportRecords() {
const blob = new Blob(
[
JSON.stringify(
{
exportedAt: new Date().toISOString(),
orders: app.state.orders
},
null,
2
)
],
{ type: "application/json" }
);
const url = URL.createObjectURL(blob);
const link = document.createElement("a");
link.href = url;
link.download = "bings-demo-records.json";
link.click();
setTimeout(() => URL.revokeObjectURL(url), 1000);
}

render() {
app.voice.stopVoice();
const views = {
home: app.views.home,
build: app.views.builder,
orders: app.views.mine,
request: app.views.requestView
};
if (app.state.IS_OWNER) {
views.staff = app.views.staff;
views.stafforder = app.views.staffOrder;
views.prep = app.views.prep;
views.plan = app.views.plan;
}
document.getElementById("app").innerHTML = (views[app.state.page] || app.views.home)();
}
}
