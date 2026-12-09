class Utils {
static esc(value) {
return String(value ?? "").replace(
/[&<>"']/g,
character => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#39;"
}[character])
);
}

static dateLabel(date) {
if (!date) return "Date to be chosen";
return new Date(date + "T12:00:00").toLocaleDateString(
"en-US",
{
weekday: "short",
month: "short",
day: "numeric",
year: "numeric"
}
);
}

static todayValue() {
const now = new Date();
const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");
return `${year}-${month}-${day}`;
}
}
