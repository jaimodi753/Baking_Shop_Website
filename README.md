# Bing’s Cake Concierge

The original bakery prototype reorganized using object-oriented modeling (OOM).
The appearance and demo workflows are preserved, with HTML, CSS, and JavaScript
in separate files. No dependencies or build step are required.

## Run

Open `index.html` in a browser. For a consistent browser storage origin, run this
from the `baking-shop` directory instead:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000. Voice input requires a supported browser and
microphone permission; localhost is suitable for development.

## Live cake preview

The customizer includes a shaded SVG 3D-style cutaway preview that updates as customers choose
size, sponge flavor, filling, icing, and a cake message. Saved decorations appear
as illustrative symbols, with common named colors. Curved layers, light and shadow, and a raised cake stand add depth. The layer key identifies the
icing, sponge, filling, and base. No-filling sizes hide the filling layer.
Sheet sizes and custom tiered cakes use representative proportions; cross cakes
use a simplified shape. Flower colors and quantities update while editing, before saving. Multiple named
colors (such as Purple and white) alternate between flowers; hex colors also work.
Counts accept numbers, one through twelve, and dozen. Undecided quantities show
six sample flowers; previews show up to 60 flowers with a note for larger requests.
Cancel restores the saved design. Inspiration photos, other decoration quantities,
and freeform notes remain instructions for the baker.
The preview is an illustration, not a guarantee of the finished cake.

## Object model

| Class | Responsibility |
| --- | --- |
| `CakeDraft` | Creates independent default cake draft objects. |
| `OrderRepository` | Loads and saves drafts and orders using browser storage. |
| `BakeryApp` | Owns application state, navigation, validation, and order actions. |
| `BakeryViews` | Builds the customer and owner screens from application state. |
| `VoiceInput` | Manages speech recognition, dictation, and undo. |
| `Utils` | Provides HTML escaping and date formatting. |

`js/main.js` creates the application and connects browser events. `index.html`
contains the shared page shell and dialogs; `css/styles.css` contains the styles.
The application composes the other classes. Views and voice input currently
refer to the single `app` instance; this keeps the project approachable and
preserves the original inline event handlers. A future multi-instance application
could inject the controller and use delegated event listeners.

The original storage keys remain compatible. Browser storage is tied to the
origin, so data from the Desktop file may not appear when served on localhost.
This remains a local demo with fictional customer details, shared customer/owner
views, and no backend, authentication, payment processing, or outbound messages.

## Verification

```powershell
node tests/workflow.test.cjs
```

The workflow test covers request submission, quoting, customer approval,
production status changes, persistence, and generated handler syntax using a
small DOM stub. It does not replace visual browser or microphone testing.

Fixed original defects: pickup date interpolation, dropdown IDs/change bindings,
and the live quote total display.

Tiered previews show three representative tiers. Top tier, Middle tier, and Bottom
tier placements put decorations on that tier's top surface. For a single-tier cake,
these placements use its single top surface.
