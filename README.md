# FeelDX — Frontend

React-based UI for the FeelDX Room Specification Assistant. Allows users to select a room type, pick materials and furniture finishes, view a live specification summary, and generate an AI-powered design analysis.

> **Note:** The frontend fetches all room and material data from the backend API. Make sure the backend is running before starting the frontend. See the [FeelDX Backend](https://github.com/morales088/FeelDX-Backend) for setup instructions.

---

## Technologies

- [React 19](https://react.dev/) — UI framework
- [Vite](https://vitejs.dev/) — build tool and dev server
- JavaScript (ES modules)
- CSS custom properties — theming and dark mode
- OpenRouter (via backend) — AI analysis engine

---

## Project Structure

```
src/
├── components/
│   ├── RoomSelector.jsx     — room type sidebar
│   ├── MaterialsPanel.jsx   — material swatch grid
│   ├── SelectionCard.jsx    — individual material card
│   └── AISummaryPanel.jsx   — spec summary + AI analysis output
├── data/
│   ├── plans.jsx            — SVG floor plan icons
│   └── rooms.js             — fallback static data (used if backend is down)
├── services/
│   └── api.js               — API calls to backend
├── utils/
│   └── aiSummary.js         — local rule-based AI fallback engine
├── styles/
│   └── app.css              — all styles, light + dark mode
├── App.jsx                  — root component, global state
└── main.jsx                 — app entry point
```

---

## Prerequisites

- Node.js 18+
- npm
- **Backend must be running** on `http://localhost:3000`

### Setting up the backend first

Clone and run the backend from [FeelDX-Backend](https://github.com/morales088/FeelDX-Backend):

```bash
git clone https://github.com/morales088/FeelDX-Backend.git
cd FeelDX-Backend
npm install
npm run start:dev
```

---

## Setup

### Install dependencies

```bash
npm install
```

### Configure environment

Create a `.env` file in the `frontend/` root:

```env
VITE_API_URL=http://localhost:3000
VITE_API_SECRET_KEY=feeldx-dev-secret-2026
```

Make sure `VITE_API_SECRET_KEY` matches `API_SECRET_KEY` in the backend `.env`.

---

## Running Locally

```bash
npm run dev
```

App runs at `http://localhost:5173` by default.

---

## How It Works

1. On load, the app calls `GET /api/rooms` to fetch all room types, categories, and material options from the backend.
2. The user selects a room and picks materials from the swatch grid.
3. The specification summary updates in real time as selections are made.
4. Clicking **Generate AI Analysis** calls `POST /api/summary` on the backend, which returns a cost estimate, compatibility notes, missing selections, and recommended actions.
5. If the backend is unavailable, the app falls back to a local rule-based engine so the UI remains functional.

---

## Testing

### Manual testing

1. Start the backend (`npm run start:dev` in `../backend`)
2. Start the frontend (`npm run dev`)
3. Open `http://localhost:5173`
4. Select a room — material options should load from the backend
5. Pick several materials and click **Generate AI Analysis**
6. Verify the AI panel shows cost estimate, compatibility notes, and recommendations
7. To test the fallback: stop the backend and click Generate again — the app should still return a result using the local engine

### Build check

```bash
npm run build
```

---

## Assumptions

- All room and material data is sourced from the backend — the local `src/data/rooms.js` file is a fallback only and is not the source of truth.
- The AI analysis falls back to a client-side rule-based engine if the backend is unreachable, so the core feature always works.
- Dark mode follows the system preference via `prefers-color-scheme`.

---

## Limitations & Improvements

- No persistent storage — selections reset on page refresh.
- The local fallback engine applies simpler rules than the OpenRouter AI engine.
- Mobile layout is functional but could be further refined for smaller screens.
- Adding a loading skeleton during the initial data fetch would improve perceived performance.
