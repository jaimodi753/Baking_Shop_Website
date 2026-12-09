class BakeryViews {
constructor() {
for (const key of Object.getOwnPropertyNames(BakeryViews.prototype)) {
if (key !== "constructor") this[key] = this[key].bind(this);
}
}
requiredMark() {
return '<span class="required-mark" aria-label="required">*</span>';
}

selectInput(key, label, options, object = app.state.draft) {
return `
<label>
${label} ${["size", "flavor", "filling", "icing", "contact"].includes(key) ? this.requiredMark() : ""}
<select id="${key}" onchange="app.set('${key}', this.value)">
${options.map(value => `
<option ${object[key] === value ? "selected" : ""}>
${Utils.esc(value)}
</option>
`).join("")}
</select>
</label>
`;
}

input(key, label, type = "text", placeholder = "") {
const required = ["date", "time", "name", "phone"].includes(key) || (key === "email" && app.state.draft.contact === "Email");
return `
<label>
${label} ${key === "email" ? `<span id="email-required" ${required ? "" : "hidden"}>${this.requiredMark()}</span>` : required ? this.requiredMark() : ""}
<input
id="${key}"
aria-required="${required}"
type="${type}"
value="${Utils.esc(app.state.draft[key])}"
placeholder="${Utils.esc(placeholder)}"
oninput="app.set('${key}', this.value)"
${type === "date" ? `min="${Utils.todayValue()}"` : ""}
>
</label>
`;
}

art() {
return `
<svg
viewBox="0 0 440 370"
role="img"
aria-label="Celebration cake decorated with flowers"
>
<ellipse
cx="220" cy="320" rx="160" ry="20"
fill="#c7b9a6" opacity=".4"
/>
<path
d="M90 297h260l-22 19H112z"
fill="#fffdf8"
/>
<path
d="M108 174Q220 204 332 174v111q-112 54-224 0z"
fill="#e1cfaa"
/>
<ellipse
cx="220" cy="175" rx="112" ry="35"
fill="#f4e8d2"
/>
<path
d="
M108 185
q16 24 32 0q16 24 32 0q16 24 32 0
q16 24 32 0q16 24 32 0q16 24 32 0q16 24 32 0
"
fill="none"
stroke="#fff1df"
stroke-width="9"
/>
<path
d="M112 282q110 48 216 0"
fill="none"
stroke="#fff1df"
stroke-width="11"
stroke-dasharray="2 11"
stroke-linecap="round"
/>
<path
d="
M166 163q-21-42-50-38q7 24 36 28
M277 169q43-27 43-53q-27 5-37 37
"
fill="#74846c"
/>
<g fill="var(--red, #b32632)">
${[
[147, 138],
[170, 119],
[285, 140],
[309, 121]
].map(([x, y]) => `
<g transform="translate(x,{y})">
<circle cx="-10" cy="0" r="12"/>
<circle cx="10" cy="0" r="12"/>
<circle cx="0" cy="-11" r="12"/>
<circle cx="0" cy="11" r="12"/>
<circle r="7" fill="#eac58d"/>
</g>
`).join("")}
</g>
<path
d="M215 140v-41m17 43V99"
stroke="#faf0dc"
stroke-width="7"
/>
<path
d="
M215 95q-12-11 0-23q12 14 0 23
m17 0q-10-9 0-20q10 12 0 20
"
fill="#c99952"
/>
<text
x="220" y="247"
text-anchor="middle"
fill="#fff5ed"
font-family="Georgia"
font-size="22"
font-style="italic"
>
made for you
</text>
</svg>
`;
}

home() {
return `
<section class="hero">
<div>
<span class="eyebrow">
BING’S BAKERY · CUSTOM CAKE ORDERING
</span>
<h1>
A cake for<br>
<em>your special occasion.</em>
</h1>
<p>
Choose your favorites, tell us every detail,
and let a baker review your custom cake request.
</p>
<div class="actions">
<button class="primary" onclick="app.start()">
Create my cake →
</button>
<button onclick="document.getElementById('help').showModal()">
Help me order
</button>
</div>
<button
style="border:0; background:none; padding:0"
onclick="app.resume()"
>
Continue my saved draft →
</button>
<div class="trust">
<span>✓ No account needed</span>
<span>✓ Baker-reviewed designs</span>
<span>✓ Easy to change</span>
</div>
</div>
<div class="art">
${app.views.art()}
<div class="art-label">
A celebration in every detail. ✦
</div>
</div>
</section>
<div class="section-title">
<div>
<span class="eyebrow">
SIMPLE STEPS. SOMETHING SPECIAL.
</span>
<h2>Your order, one easy step at a time.</h2>
</div>
</div>
<div class="grid3">
<button class="card journey" onclick="app.jumpTo(0)">
<span class="num">01 / THE FOUNDATION</span>
<h3>Choose your favorites</h3>
<p>
Pick a size, flavor, filling, and pickup date
from familiar options.
</p>
<span class="journey-link">
Choose cake & pickup →
</span>
</button>
<button class="card journey" onclick="app.jumpTo(1)">
<span class="num">02 / THE DETAILS</span>
<h3>Add your imagination</h3>
<p>
Flowers, borders, toppers—add as many details
as your idea needs.
</p>
<span class="journey-link">
Add design details →
</span>
</button>
<button class="card journey" onclick="app.go('orders')">
<span class="num">03 / THE HUMAN TOUCH</span>
<h3>Make it official</h3>
<p>
A baker reviews your request. You approve
the design and quote before it is confirmed.
</p>
<span class="journey-link">
View my requests & quotes →
</span>
</button>
</div>
`;
}

cakePreview(order = app.state.draft) {
const esc = Utils.esc;
const flavorColors = { Yellow: "#e9c779", Chocolate: "#6c3d2a", Marble: "#c59a67", Sponge: "#efda9c", "Red Velvet": "#9f3440", Pound: "#dfb566" };
const fillingColors = { Banana: "#f4dc90", Cherry: "#ae3048", Lemon: "#f1d45d", Pineapple: "#eac967", Raspberry: "#af375c", Strawberry: "#df8394", Cannoli: "#f7edda", "French Cream": "#fff0cb", "Chocolate Mousse": "#94705b", "Vanilla Custard": "#f4d89b", "Chocolate Cream": "#80533c", "Cake Icing": "#faf0df", "Butter Cream": "#f3dfb4" };
const icingColors = { "Cake Icing": "#f4ece0", "Whip Cream": "#fffaf2", "Butter Cream": "#f0dbb2", "Cream Cheese": "#fff0de" };
const sponge = flavorColors[order.flavor] || "#dfc396";
const filling = fillingColors[order.filling] || "#ead8c6";
const icing = icingColors[order.icing] || "#f4e5d2";
const noFill = order.filling === "No filling" || /no fill/i.test(order.size);
const tiered = /tiered/i.test(order.size);
const sheet = /sheet/i.test(order.size);
const cross = /cross/i.test(order.size);
const width = sheet ? 282 : /^8/.test(order.size) ? 210 : /^12/.test(order.size) ? 274 : 244;
const x = (360 - width) / 2;
const y = tiered ? 210 : 150;
const height = tiered ? 64 : 124;
const colors = value => {
const palette = { purple: "#9674b5", lavender: "#b5a0d3", pink: "#e29caf", red: "#bc4556", blue: "#719cc8", navy: "#3c465f", green: "#799563", yellow: "#e7c45c", orange: "#e29954", white: "#fffaf2", black: "#41404b", gold: "#c9a24b", brown: "#80533c", silver: "#b7bdc6", ivory: "#fff2d7", peach: "#efb291" };
const tokens = String(value || "").toLowerCase().match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|[a-z]+/g) || [];
return tokens.flatMap(token => palette[token] ? [palette[token]] : /^#/.test(token) ? [token] : []);
};
const decorationCount = value => {
const text = String(value || "").trim().toLowerCase();
if (/^\d+(?:\s*(?:flowers?|roses?|butterflies|butterfly))?$/.test(text)) return Number.parseInt(text, 10);
const words = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, dozen: 12, 'a dozen': 12, 'half dozen': 6 };
return words[text.replace(/\s+(flowers?|roses?|butterflies|butterfly)$/, "")];
};
const previewNotes = [];
const accent = value => colors(value)[0] || "#9674b5";
const decorations = (order.decorations || []).map((d, index) => {
const color = accent(d.color);
const onTier = /^(Top|Middle|Bottom) tier$/i.test(d.place);
const surface = tiered
? /^Bottom tier$/i.test(d.place) ? { left: x, width, top: y, depth: 25 }
: /^Middle tier$/i.test(d.place) ? { left: 85, width: 190, top: 146, depth: 21 }
: { left: 122, width: 116, top: 84, depth: 15 }
: { left: x, width, top: y, depth: sheet || cross ? 12 : 25 };
const bottom = /bottom border/i.test(d.place);
const side = /^Sides$/i.test(d.place);
const dx = onTier || /center/i.test(d.place) ? 180 : surface.left + 28 + (index % 4) * ((surface.width - 56) / 4);
const dy = bottom ? y + height + 12 : side ? y + height * .55 : surface.top + (onTier ? surface.depth * .72 : -8);
const type = String(d.type).toLowerCase();
let art;
if (/flower|butterfl/.test(type)) {
const butterfly = /butterfl/.test(type);
const singular = butterfly ? "Butterfly" : "Flower";
const plural = butterfly ? "butterflies" : "flowers";
const requested = decorationCount(d.qty);
const count = Math.min(requested ?? 6, 60);
const shades = colors(d.color);
if (requested === undefined) previewNotes.push(`${singular} quantity is undecided; showing 6 sample ${plural}.`);
if (requested > 60) previewNotes.push(`Showing 60 of ${requested} requested ${plural} for readability.`);
if (!shades.length) previewNotes.push(`${singular} color is undecided or unrecognized; showing sample purple.`);
const left = surface.left;
const w = surface.width;
const top = surface.top;
const center = /center/i.test(d.place);
const scale = count > 20 ? .38 : count > 10 ? .55 : .75;
return Array.from({ length: count }, (_, n) => {
const angle = count === 1 ? -Math.PI / 2 : -Math.PI / 2 + n * Math.PI * 2 / count;
const fx = onTier ? 180 + (count === 1 ? 0 : Math.cos(angle) * w * .30) : center ? 180 + (count === 1 ? 0 : Math.cos(angle) * Math.min(40, count * 5)) : left + 20 + (count === 1 ? (w - 40) / 2 : n * (w - 40) / (count - 1));
const fy = onTier ? top + surface.depth * .72 + Math.sin(angle) * surface.depth * .16 : side ? y + height * .55 + Math.sin(n * 1.8) * 10 : bottom ? y + height + Math.sin(count === 1 ? Math.PI / 2 : n * Math.PI / (count - 1)) * 20 : center ? top + Math.sin(angle) * 10 : top + Math.sin(count === 1 ? Math.PI / 2 : n * Math.PI / (count - 1)) * 18;
const shade = shades[n % shades.length] || "#9674b5";
const petals = [0, 60, 120, 180, 240, 300].map(rotation => `<ellipse cx="0" cy="-9" rx="6" ry="10" transform="rotate(${rotation})" fill="${shade}" stroke="#73523a" stroke-opacity=".18"/>`).join("");
const shape = butterfly
? `<path d="M0 0C-27-29-28 12-3 5C-23 27 1 28 0 0C27-29 28 12 3 5C23 27-1 28 0 0" fill="${shade}" stroke="#73523a" stroke-opacity=".18"/><path d="M0-7v21m0-18l-4-5m4 5l4-5" stroke="#514336" stroke-width="2" fill="none"/>`
: `${petals}<circle r="5" fill="#e8c366"/>`;
return `<g class="preview-${butterfly ? "butterfly" : "flower"}" transform="translate(${fx},${fy}) scale(${scale})" data-placement="${esc(d.place)}" data-surface-y="${surface.top}" aria-label="${singular} ${n + 1}">${shape}</g>`;
}).join("");
} else if (/border/.test(type)) {
return `<path d="M${surface.left + 5} ${dy} Q180 ${dy + surface.depth} ${surface.left + surface.width - 5} ${dy}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 11"/>`;
} else if (/sprinkle/.test(type)) {
return Array.from({length: 24}, (_, n) => `<path d="M${surface.left + 20 + (n * 37 % (surface.width - 40))} ${onTier ? surface.top + surface.depth * .72 + n % 3 * 2 : surface.top - 13 + n % 3 * 6} l4 3" stroke="${n % 2 ? color : '#e8b956'}" stroke-width="3" stroke-linecap="round"/>`).join("");
} else if (/topper/.test(type)) {
art = `<path d="M0 0v-28" stroke="#92764b" stroke-width="3"/><path d="M0-55l6 12 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="${color}"/>`;
} else {
art = `<rect x="-16" y="-16" width="32" height="24" rx="5" fill="${color}"/><text text-anchor="middle" y="1" font-size="16" fill="#fff">${esc(String(d.type).slice(0, 1))}</text>`;
}
return `<g data-placement="${esc(d.place)}" data-surface-y="${surface.top}" transform="translate(${dx},${dy})">${art}</g>`;
}).join("");
// Curved front surfaces and a lit top give the cutaway a solid, 3D appearance.
const band = (left, top, w, h, depth, paint) => `<path d="M${left} ${top} Q${left + w / 2} ${top + depth * 2} ${left + w} ${top} V${top + h} Q${left + w / 2} ${top + h + depth * 2} ${left} ${top + h} Z" fill="${paint}"/>`;
const tier = (left, top, w, h, depth) => {
const inside = left + 9;
const innerW = w - 18;
const center = top + h * .48;
const fillH = noFill ? 0 : Math.max(9, h * .12);
return `<g>
${band(left, top, w, h, depth, "url(#cake-frosting)")}
${band(inside, top + 9, innerW, center - top - 9, depth - 2, "url(#cake-sponge)")}
${!noFill ? band(inside, center, innerW, fillH, depth - 2, "url(#cake-filling)") : ""}
${band(inside, center + fillH, innerW, top + h - 8 - center - fillH, depth - 2, "url(#cake-sponge)")}
${order.flavor === "Marble" ? `<path d="M${inside + 5} ${top + 25}q${innerW / 4} 24 ${innerW / 2} 8t${innerW / 2 - 10} 5" fill="none" stroke="#77503a" stroke-width="7" opacity=".6"/>` : ""}
<ellipse cx="${left + w / 2}" cy="${top}" rx="${w / 2}" ry="${depth}" fill="url(#cake-top)" stroke="#d1bca0" stroke-width=".8"/>
<path d="M${left + 8} ${top + 2} Q${left + w / 2} ${top + depth * 2 - 6} ${left + w - 8} ${top + 2}" fill="none" stroke="#fffaf0" stroke-opacity=".65" stroke-width="3"/>
<path d="M${left + 4} ${top + h} Q${left + w / 2} ${top + h + depth * 2} ${left + w - 4} ${top + h}" fill="none" stroke="#b89772" stroke-opacity=".45" stroke-width="2"/>
</g>`;
};
const description = `${order.size}, ${order.flavor} sponge, ${noFill ? "no filling" : order.filling + " filling"}, ${order.icing} icing. ${order.decorations.length} decoration choices.`;
return `
<div class="cake-preview">
<div class="cake-preview-heading"><span class="eyebrow">LIVE CAKE PREVIEW</span><span class="cake-preview-badge">3D cutaway</span></div>
<svg viewBox="0 0 360 345" role="img" aria-label="${esc(description)}">
<defs>
<linearGradient id="cake-frosting" x1="0" x2="1"><stop stop-color="${icing}"/><stop offset=".25" stop-color="#fffaf0"/><stop offset=".55" stop-color="${icing}"/><stop offset="1" stop-color="#b69a77"/></linearGradient>
<linearGradient id="cake-sponge" x1="0" x2="1"><stop stop-color="${sponge}"/><stop offset=".28" stop-color="${sponge}"/><stop offset="1" stop-color="#382215"/></linearGradient>
<linearGradient id="cake-filling" x1="0" x2="1"><stop stop-color="${noFill ? icing : filling}"/><stop offset=".45" stop-color="${noFill ? icing : filling}"/><stop offset="1" stop-color="#806249"/></linearGradient>
<radialGradient id="cake-top" cx=".3" cy=".25" r=".85"><stop stop-color="#fffdf7"/><stop offset=".6" stop-color="${icing}"/><stop offset="1" stop-color="#d1b58f"/></radialGradient>
<linearGradient id="cake-stand" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffdf8"/><stop offset="1" stop-color="#c4b4a0"/></linearGradient>
<filter id="cake-shadow" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>
<ellipse cx="185" cy="309" rx="143" ry="14" fill="#73523a" opacity=".2" filter="url(#cake-shadow)"/>
<path d="M160 291h40l8 20h-56z" fill="url(#cake-stand)"/>
<ellipse cx="180" cy="313" rx="57" ry="7" fill="url(#cake-stand)"/>
<path d="M25 283a155 22 0 0 0 310 0v7a155 22 0 0 1-310 0z" fill="url(#cake-stand)"/>
<ellipse cx="180" cy="283" rx="155" ry="22" fill="#fffaf1" stroke="#d6c4ad"/>
<ellipse cx="185" cy="281" rx="${width / 2}" ry="14" fill="#65452c" opacity=".2" filter="url(#cake-shadow)"/>
${tier(x, y, width, height, sheet || cross ? 12 : 25)}
${tiered ? `${tier(85, 146, 190, 52, 21)}${tier(122, 84, 116, 50, 15)}` : ""}
${decorations}
<text x="180" y="${tiered ? 82 : y + 3}" text-anchor="middle" fill="#574137" font-family="Georgia, serif" font-size="12">${esc((order.inscription || "").slice(0, 32))}</text>
<text x="180" y="334" text-anchor="middle" fill="#756755" font-size="11">Cutaway view: sponge and filling shown inside</text>
</svg>
${previewNotes.length ? `<p class="small muted" role="status">${[...new Set(previewNotes)].map(esc).join(" ")}</p>` : ""}
<ol class="cake-layer-key" aria-label="Cake layers from top to bottom">
<li><span style="background:${icing}"></span><div><strong>Finish</strong> ${esc(order.icing)}</div></li>
<li><span style="background:${sponge}"></span><div><strong>Sponge</strong> ${esc(order.flavor)}</div></li>
<li><span style="background:${noFill ? icing : filling}"></span><div><strong>Center</strong> ${noFill ? "No filling" : esc(order.filling)}</div></li>
<li><span style="background:${sponge}"></span><div><strong>Base</strong> ${esc(order.flavor)}</div></li>
</ol>
<p class="small muted">Illustrative preview. ${cross ? "Cross shape is shown as a simplified cake. " : ""}${tiered ? "Tier count and proportions are illustrative. " : ""}Decoration symbols and colors are approximate; the baker confirms the final design. Inspiration photos and design notes are reviewed separately.</p>
</div>`;
}

summary(order = app.state.draft) {
return `
<aside class="card summary" id="cake-summary">
${app.views.cakePreview(order)}
<span class="eyebrow">YOUR CAKE, YOUR WAY</span>
<h3>
A little celebration<br>
in the making.
</h3>
<p>
${Utils.esc(order.size)}<br>
${Utils.esc(order.flavor)} cake · ${Utils.esc(order.filling)}<br>
${Utils.esc(order.icing)} icing
</p>
<hr>
<p>
<strong>Pickup request</strong><br>
${Utils.dateLabel(order.date)}
${order.date ? " at " + Utils.esc(order.time) : ""}
</p>
<p>
<strong>
${order.decorations.length}
decoration${order.decorations.length === 1 ? "" : "s"}
</strong><br>
${
order.decorations
.map(decoration => Utils.esc(decoration.type))
.join(", ") ||
"Make it yours in the next step."
}
</p>
<hr>
<p class="small">
Custom designs and pickup availability are reviewed
by a baker. Your request is not a confirmed order.
</p>
<button onclick="document.getElementById('help').showModal()">
Need a helping hand?
</button>
</aside>
`;
}

builder() {
const labels = [
"Cake & pickup",
"Decorations",
"Customer details",
"Review"
];
return `
<div class="section-title">
<div>
<span class="eyebrow">
LET’S MAKE SOMETHING PERSONAL
</span>
<h2>${labels[app.state.step]}</h2>
</div>
<button onclick="document.getElementById('help').showModal()">
Get help
</button>
</div>
<div class="steps">
${labels.map((label, index) => `
<button
class="step ${app.state.step === index ? "active" : ""}"
onclick="app.jumpTo(${index})"
${app.state.step === index ? 'aria-current="step"' : ""}
>
${index + 1}. ${label}
</button>
`).join("")}
</div>
<div class="layout">
<section class="card">
<p class="small muted"><span class="required-mark">*</span> Required field</p>
${app.views.buildContent()}
<p id="error" class="error" role="alert"></p>
<div class="actions">
${
app.state.step > 0
? '<button onclick="app.state.step--; app.render()">← Back</button>'
: '<button onclick="app.go(\'home\')">Back to home</button>'
}
<button class="primary" onclick="app.next()">
${app.state.step === 3 ? "Submit demo request" : "Continue →"}
</button>
</div>
<div class="muted">
Your progress is saved on this device when browser
storage is available. No need to rush.
</div>
</section>
${app.views.summary()}
</div>
`;
}

buildContent() {
if (app.state.step === 0) {
return `
<h3>First, the delicious essentials.</h3>
<p class="muted">
Special shapes and combinations can be requested
in the design details.
</p>
<div class="fields">
${app.views.selectInput("size", "Cake size", [
"8” round · 10–12 servings",
"10” round · 16–20 servings",
"12” round · 25–30 servings",
"¼ sheet, no fill · 12–15",
"¼ sheet, one fill · 15–20",
"½ sheet, no fill · 20–25",
"½ sheet, one fill · 30–40",
"Full sheet, no fill · 50–60",
"Full sheet, one fill · 60–70",
"Small cross · 15 servings, no filling",
"Large cross · 35–40 servings",
"Ice cream cake · request size",
"Custom / tiered cake"
])}
${app.views.selectInput("flavor", "Cake flavor", [
"Yellow",
"Chocolate",
"Marble",
"Sponge",
"Red Velvet",
"Pound",
"Other / help me decide"
])}
${app.views.selectInput("filling", "Filling", [
"No filling",
"Banana",
"Cherry",
"Lemon",
"Pineapple",
"Raspberry",
"Strawberry",
"Cannoli",
"French Cream",
"Chocolate Mousse",
"Vanilla Custard",
"Chocolate Cream",
"Cake Icing",
"Butter Cream",
"Help me decide"
])}
${app.views.selectInput("icing", "Icing / topping", [
"Cake Icing",
"Whip Cream",
"Butter Cream",
"Cream Cheese",
"Other / help me decide"
])}
${app.views.input("date", "Requested pickup date", "date")}
${app.views.input("time", "Requested pickup time", "time")}
<div class="full">
${app.views.input(
"inscription",
"What should the cake say?",
"text",
"Example: Happy Birthday, Grandma!"
)}
</div>
</div>
<div class="notice">
A baker checks date availability, special shapes,
and any extra charges before quoting.
</div>
`;
}
if (app.state.step === 1) {
return `
<h3>Every detail has a place.</h3>
<p class="muted">
Add decorations one at a time.
“Help me decide” is always an option.
</p>
<div id="decorations">
${app.views.decList(app.state.draft)}
</div>
<button onclick="app.showDec()">
＋ Add a decoration
</button>
<div id="deceditor"></div>
<hr style="border:0; border-top:1px solid var(--line); margin:25px 0">
<label>
Inspiration photos (optional, up to 3)
<input
type="file"
accept="image/*"
multiple
onchange="app.addImages(this)"
>
</label>
<div class="preview-images">
${app.state.draft.images.map((image, index) => `
<div>
<img
src="${image}"
alt="Inspiration ${index + 1}"
>
<button
class="small"
onclick="
app.state.draft.images.splice(${index}, 1);
app.save();
app.render();
"
>
Remove ${index + 1}
</button>
</div>
`).join("")}
</div>
<label>
Anything else about your design?
<textarea
id="notes"
oninput="app.set('notes', this.value)"
placeholder="Example: flowers from photo 1, border from photo 2."
>${Utils.esc(app.state.draft.notes)}</textarea>
</label>
${app.views.voiceControl("notes", "Speak your cake design")}
`;
}
if (app.state.step === 2) {
return `
<h3>How can we reach you?</h3>
<p class="muted">
Use fictional information for this prototype.
No messages are sent.
</p>
<div class="fields">
${app.views.input("name", "Name", "text", "Example: Alex Demo")}
${app.views.input(
"phone",
"Phone number",
"tel",
"Demo phone number"
)}
${app.views.selectInput("contact", "Preferred contact", [
"Phone",
"Text",
"Email"
])}
${app.views.input(
"email",
"Email (if preferred)",
"email",
"demo@example.com"
)}
${app.views.input(
"budget",
"Budget range (optional)",
"text","Example: 100–150"
)}
${
app.state.IS_OWNER
? app.views.selectInput("source", "Order taken through", [
"Online",
"Phone",
"In person"
])
: ""
}
</div>
<div class="notice">
Prefer speaking to someone? Choose Phone.
In a full system, a staff member could review
your saved design with you.
</div>
`;
}
return `
<h3>Does everything look right?</h3>
${app.views.details(app.state.draft)}
<div class="notice">
<strong>This is a request, not a confirmed order.</strong>
A baker reviews the complete design, price, and pickup
availability. You approve the quote before production.
</div>
<label class="check-label">
<input type="checkbox" id="reviewcheck">
I have checked the pickup date, cake message,
and decoration details. ${this.requiredMark()}
</label>
`;
}

decList(order, editable = true) {
if (!order.decorations.length) {
return `
<p class="muted">
No decorations added yet. A simple cake is lovely too.
</p>
`;
}
return order.decorations.map((decoration, index) => `
<div class="decoration">
<strong>
${index + 1}. ${Utils.esc(decoration.type)}
</strong>
<div class="small">
${Utils.esc(decoration.color)} ·
${Utils.esc(decoration.qty)} ·
${Utils.esc(decoration.place)}
</div>
${
decoration.note
? `<div class="small">${Utils.esc(decoration.note)}</div>`
: ""
}
${
editable
? `
<div class="actions">
<button onclick="app.showDec(${index})">Edit</button>
<button onclick="
app.state.draft.decorations.splice(${index}, 1);
app.save();
app.render();
">
Remove
</button>
</div>
`
: ""
}
</div>
`).join("");
}

details(order) {
return `
<div class="fields">
<p>
<strong>Cake</strong><br>
${Utils.esc(order.size)}<br>
${Utils.esc(order.flavor)} ·
${Utils.esc(order.filling)} filling<br>
${Utils.esc(order.icing)} icing
</p>
<p>
<strong>Pickup request</strong><br>
${Utils.dateLabel(order.date)} · ${Utils.esc(order.time)}<br>
<strong>Message:</strong>
${Utils.esc(order.inscription) || "None"}
</p>
</div>
${app.views.decList(order, false)}
${
order.notes
? `
<p>
<strong>Design notes:</strong>
${Utils.esc(order.notes)}
</p>
`
: ""
}
<div class="preview-images">
${(order.images || []).map((image, index) => `
<img
src="${image}"
alt="Inspiration photo ${index + 1}"
>
`).join("")}
</div>
<p class="small">
<strong>Customer:</strong>
${Utils.esc(order.name) || "Not entered"} ·
${Utils.esc(order.phone)} ·
${Utils.esc(order.contact)}
${order.email ? " · " + Utils.esc(order.email) : ""}<br>
<strong>Budget:</strong>
${Utils.esc(order.budget) || "Not specified"} ·
<strong>Source:</strong>
${Utils.esc(order.source)}
</p>
`;
}

mine() {
return `
<div class="section-title">
<div>
<span class="eyebrow">SAVED ON THIS DEVICE</span>
<h2>My cake requests</h2>
</div>
<button class="primary" onclick="app.start()">
New cake request
</button>
</div>
${
app.state.orders.length
? app.state.orders.map(order => `
<div class="card" style="margin-bottom:15px">
<div class="split">
<div>
<span class="order-id">${Utils.esc(order.id)}</span>
<h3>
${Utils.esc(order.name)}’s
${
order.status === "Callback requested"
? "callback"
: "cake"
}
</h3>
<p>
${Utils.dateLabel(order.date)} · ${Utils.esc(order.time)}
</p>
</div>
<div>
<span class="badge">
${Utils.esc(order.status)}
</span>
<div class="actions">
<button onclick="
app.state.selected = '${Utils.esc(order.id)}';
app.go('request');
">
View request →
</button>
</div>
</div>
</div>
</div>
`).join("")
: `
<div class="card empty">
<h3>Your celebration starts here.</h3>
<p>No saved requests yet.</p>
<button onclick="app.start()">
Create my cake
</button>
</div>
`
}
`;
}

quoteBreakdown(order) {
if (!order.quoteItems) return "";
const labels = {
base: "Base cake",
ingredients: "Extra ingredients",
decoration: "Decoration materials",
labor: "Additional labor",
rush: "Rush fee"
};
return `
<ul>
${Object.entries(order.quoteItems)
.filter(([, amount]) => Number(amount) > 0)
.map(([key, amount]) => `
<li>
${labels[key]}: $${Number(amount).toFixed(2)}
</li>
`).join("")}
</ul>
`;
}

requestView() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order) return app.views.mine();
return `
<button onclick="app.go('orders')">← My requests</button>
<div class="section-title">
<div>
<span class="eyebrow">${Utils.esc(order.id)}</span>
<h2>
${
order.status === "Confirmed"
? "Your cake is confirmed."
: "Your cake, in conversation."
}
</h2>
</div>
<span class="badge green">
${Utils.esc(order.status)}
</span>
</div>
<div class="layout">
<section class="card">
${app.views.details(order)}
${
order.quote
? `
<div class="notice">
<strong>
Baker’s quote:
$${Number(order.quote).toFixed(2)}
</strong>
${app.views.quoteBreakdown(order)}
<p>${Utils.esc(order.proposal)}</p>
<span>
The quote covers the design described
above and these baker notes.
</span>
</div>
`
: ""
}
${
order.status === "Awaiting approval"
? `
<label class="check-label">
<input id="approvecheck" type="checkbox">
I approve the quoted design, price,
and pickup date. ${this.requiredMark()}
</label>
<div class="actions">
<button class="primary" onclick="app.approve()">
Accept demo quote
</button>
<button onclick="app.changeRequest()">
Request a change
</button>
</div>
`
: ""
}
<h3>Conversation</h3>
${app.views.messages(order)}
<label>
Message to the baker ${this.requiredMark()}
<textarea
id="customerMessage"
placeholder="Ask a question or explain a change"
></textarea>
</label>
${app.views.voiceControl("customerMessage", "Speak your message")}
<button onclick="app.sendMessage('Customer')">
Save demo message
</button>
<p class="muted">
Messages stay in this prototype.
Nothing is sent to the bakery.
</p>
</section>
<aside class="card summary">
<h3>A clear record.</h3>
<p>
Your design, quote, and updates stay together
under one order number.
</p>
<button onclick="window.print()">
Print request
</button>
<h3>Order history</h3>
${app.views.historyView(order)}
</aside>
</div>
`;
}

historyView(order) {
return (order.history || []).map(event => `
<p class="small">
${Utils.esc(event.text)}<br>
<span class="muted">
${new Date(event.at).toLocaleString()}
</span>
</p>
`).join("");
}

messages(order) {
return (order.messages || []).map(message => `
<div class="message"><small>${Utils.esc(message.who)} · ${
new Date(message.at).toLocaleString()
}</small>${Utils.esc(message.text)}</div>
`).join("") || '<p class="muted">No messages yet.</p>';
}

staff() {
const shown = app.state.orders.filter(order => (
!app.state.filter || order.status === app.state.filter
));
const states = [
"Needs review",
"Awaiting approval",
"Confirmed",
"In production",
"Ready for pickup",
"Completed",
"Declined",
"Callback requested"
];
const metrics = [
["All requests", app.state.orders.length],
[
"Needs review",
app.state.orders.filter(order => order.status === "Needs review").length
],
[
"Awaiting approval",
app.state.orders.filter(
order => order.status === "Awaiting approval"
).length
],
[
"Confirmed / production",
app.state.orders.filter(order => [
"Confirmed",
"In production",
"Ready for pickup"
].includes(order.status)).length
]
];
return `
<div class="section-title">
<div>
<span class="eyebrow">
OWNER WORKSPACE · DEMO ACCESS
</span>
<h2>The bakery desk.</h2>
<p>
Every request, conversation, and quote in one place.
</p>
</div>
<button
class="primary"
onclick="app.start('In person')"
>
＋ Enter a counter order</button>
</div>
<div class="notice">
This demo has no login or private customer accounts.
Both views share records in this browser only.
Use fictional details.
</div>
<div class="metrics">
${metrics.map(([label, count]) => `
<div class="card">
<strong>${count}</strong>
<span>${label}</span>
</div>
`).join("")}
</div>
<div class="actions">
<button onclick="app.start('Phone')">
Enter a phone order
</button>
<button onclick="app.go('prep')">
Pickup & production queue
</button>
<button onclick="app.exportRecords()">
Export demo records
</button>
<button onclick="app.go('plan')">
Pilot plan
</button>
</div>
<label>
Filter by status
<select onchange="app.state.filter = this.value; app.render()">
<option value="">All statuses</option>
${states.map(status => `
<option ${app.state.filter === status ? "selected" : ""}>
${status}
</option>
`).join("")}
</select>
</label>
<section
class="card table-wrap"
style="margin-top:20px"
>
<table>
<thead>
<tr>
<th>Request</th>
<th>Customer</th>
<th>Pickup</th>
<th>Status</th>
<th>Quote</th>
<th>Action</th>
</tr>
</thead>
<tbody>
${shown.map(order => `
<tr>
<td>
${Utils.esc(order.id)}<br>
<span class="muted">
${Utils.esc(order.source)}
</span>
</td>
<td>${Utils.esc(order.name)}</td>
<td>
${Utils.dateLabel(order.date)}<br>
${Utils.esc(order.time)}
</td>
<td>
<span class="badge">
${Utils.esc(order.status)}
</span>
</td>
<td>
${
order.quote
? "$" + Number(order.quote).toFixed(2)
: "Not quoted"
}
</td>
<td>
<button onclick="
app.state.selected = '${Utils.esc(order.id)}';
app.go('stafforder');
">
Review →
</button>
</td>
</tr>
`).join("") || `
<tr>
<td colspan="6">
No matching requests. Switch to Customer view
to create a cake request.
</td>
</tr>
`}
</tbody>
</table>
</section>
`;
}

staffOrder() {
const order = app.state.orders.find(item => item.id === app.state.selected);
if (!order) return app.views.staff();
const quote = order.quoteItems || {
base: order.quote || "",
ingredients: "",
decoration: "",
labor: "",
rush: ""
};
const quoteFields = [
["base", "Base cake"],
["ingredients", "Extra ingredients"],
["decoration", "Decoration materials"],
["labor", "Additional labor"],
["rush", "Rush fee"]
];
return `
<button onclick="app.go('staff')">← Bakery desk</button>
<div class="section-title">
<div>
<span class="eyebrow">${Utils.esc(order.id)}</span>
<h2>${Utils.esc(order.name)}’s request</h2>
</div>
<span class="badge">${Utils.esc(order.status)}</span>
</div>
<div class="layout">
<section class="card">
${app.views.details(order)}
<h3>Staff review & custom quote</h3>
<p class="muted">
Review feasibility, ingredients, labor, and pickup
capacity. These are selling-price components set
by staff, including the bakery’s intended margin.
</p>
<div class="fields">
${quoteFields.map(([key, label]) => `
<label>
${label}
<input
id="quote-${key}"
type="number"
min="0"
max="100000"
step="0.01"
value="${Utils.esc(quote[key])}"
oninput="app.quoteTotal()"
>
</label>
`).join("")}
</div>
<p>
<strong>
Total quote:
<span id="quoteTotal">
$${Number(order.quote || 0).toFixed(2)}
</span>
</strong>
</p>
<label>
Proposed design / alternatives / quote explanation ${this.requiredMark()}
<textarea
id="proposal"
placeholder="Explain the exact design, substitutions, and pickup availability."
>${Utils.esc(order.proposal || "")}</textarea>
</label>
<div class="notice">
Sending a revised quote requires fresh customer
approval. Production begins after approval.
</div>
<div class="actions">
<button class="primary" onclick="app.sendQuote()">
Save quote for customer approval
</button>
<button onclick="app.declineRequest()">
Decline request
</button>
</div>
<h3>Conversation</h3>
${app.views.messages(order)}
<label>
Message to customer ${this.requiredMark()}
<textarea
id="staffMessage"
placeholder="Ask a question, suggest alternatives, or explain a change."
></textarea>
</label>
<button onclick="app.sendMessage('Baker')">
Save demo message
</button>
</section>
<aside class="card summary">
<h3>Manage the order</h3>
<label>
Pickup date ${this.requiredMark()}
<input
id="staffDate"
type="date"
value="${Utils.esc(order.date)}"
>
</label>
<label>
Pickup time ${this.requiredMark()}
<input
id="staffTime"
type="time"
value="${Utils.esc(order.time)}"
>
</label>
<div class="actions">
<button onclick="app.updatePickup()">
Save pickup revision
</button>
</div>
<p class="small">
Changing pickup details returns the request to
review and requires approval again.
</p>
<h3>Production status</h3>
<div class="actions">
${
order.status === "Confirmed"
? `
<button onclick="app.advanceOrder('In production')">
Begin production
</button>
`
: ""
}
${
order.status === "In production"
? `
<button onclick="app.advanceOrder('Ready for pickup')">
Mark ready
</button>
`
: ""
}
${
order.status === "Ready for pickup"
? `
<button onclick="app.advanceOrder('Completed')">
Mark picked up
</button>
`
: ""
}
</div>
<button onclick="window.print()">
Print order sheet
</button>
<h3>History</h3>
${app.views.historyView(order)}
</aside>
</div>
`;
}

prep() {
const list = app.state.orders
.filter(order => [
"Confirmed",
"In production",
"Ready for pickup"
].includes(order.status))
.sort((a, b) => (
(a.date + a.time).localeCompare(b.date + b.time)
));
return `
<button onclick="app.go('staff')">← Bakery desk</button>
<div class="section-title">
<div>
<span class="eyebrow">BAKER-APPROVED ORDERS</span>
<h2>Pickup & production queue</h2>
</div>
<button onclick="window.print()">
Print queue
</button>
</div>
${list.map(order => `
<section class="card" style="margin-bottom:18px">
<div class="split">
<div>
<h3>
${Utils.dateLabel(order.date)} · ${Utils.esc(order.time)}
</h3>
<strong>
${Utils.esc(order.name)} · ${Utils.esc(order.id)}
</strong>
</div>
<span class="badge">
${Utils.esc(order.status)}
</span>
</div>
${app.views.details(order)}
<p>
<strong>Approved design:</strong>
${Utils.esc(order.proposal)}
</p>
<button onclick="
app.state.selected = '${Utils.esc(order.id)}';
app.go('stafforder');
">
Manage order
</button>
</section>
`).join("") || `
<div class="card empty">
Approved orders appear here, sorted by
pickup date and time.
</div>
`}
`;
}

plan() {
return `
<button onclick="app.go('staff')">← Bakery desk</button>
<div class="section-title">
<div>
<span class="eyebrow">FROM PROTOTYPE TO PILOT</span>
<h2>A practical path forward.</h2>
</div>
</div>
<div class="grid3">
<section class="card">
<h3>1. Establish the foundation</h3>
<p>
Connect a shared database, secure employee accounts,
backups, and image storage. Train a small staff group
and verify every request is recorded.
</p>
</section>
<section class="card">
<h3>2. Pilot & measure</h3>
<p>
Test customer, counter, and phone ordering.
Measure order completeness, quoting time,
administrative minutes, and customer feedback.
</p>
</section>
<section class="card">
<h3>3. Integrate & expand</h3>
<p>
Add real notifications and payment handling,
integrate with the bakery website, and expand
after the pilot demonstrates value.
</p>
</section>
</div>
<div class="notice">
This portable version is a local demonstration.
It does not send messages, process payments,
provide private access, or synchronize orders
between devices.
</div>
`;
}

voiceControl(id, label) {
return `
<div class="voice-controls">
<button
type="button"
class="voice-button"
onclick="app.voice.openVoice('${id}')"
>
<svg aria-hidden="true" viewBox="0 0 24 24">
<rect x="9" y="2" width="6" height="12" rx="3"/>
<path d="
M5 10v2a7 7 0 0 0 14 0v-2
M12 19v3
M8 22h8
"/>
</svg>
${label}
</button>
<button
type="button"
class="voice-undo"
onclick="app.voice.undoVoice('${id}')"
>
Undo dictation
</button>
</div>
`;
}
}
