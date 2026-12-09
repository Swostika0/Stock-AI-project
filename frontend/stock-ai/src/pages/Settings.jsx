import PageTitle from "../components/common/PageTitle.jsx";
import { predictionSymbols } from "../data/mockData.js";
import { DEFAULT_SETTINGS, useSettings } from "../hooks/useLocalStorage.js";

const FORECAST_OPTIONS = [3, 5, 7];

export default function Settings() {
  const [settings, setSettings] = useSettings();
  const set = (patch) => setSettings({ ...settings, ...patch });

  function resetData() {
    if (!window.confirm("Reset your portfolio, watchlist and settings to the sample data?")) return;
    ["nepse-portfolio", "nepse-watchlist", "nepse-settings"].forEach((k) => localStorage.removeItem(k));
    window.location.reload();
  }

  return (
    <>
      <PageTitle
        eyebrow="WORKSPACE"
        title="Settings"
        subtitle="Choose your defaults. Changes are saved automatically."
        badge="SAVED IN THIS BROWSER"
      />

      <div className="card st">
        <h3>Profile</h3>
        <label className="st-field">
          <span>Display name</span>
          <input
            value={settings.displayName}
            onChange={(e) => set({ displayName: e.target.value })}
            placeholder="Your name"
          />
        </label>
      </div>

      <div className="card st">
        <h3>Defaults</h3>
        <label className="st-field">
          <span>Default stock (Prediction and Technical analysis)</span>
          <select
            value={settings.defaultStock}
            onChange={(e) => set({ defaultStock: e.target.value })}
          >
            {predictionSymbols.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <div className="st-field">
          <span>Default forecast length (Prediction)</span>
          <div className="st-seg">
            {FORECAST_OPTIONS.map((d) => (
              <button
                key={d}
                className={d === settings.defaultForecastDays ? "on" : ""}
                onClick={() => set({ defaultForecastDays: d })}
              >
                {d} days
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card st">
        <h3>Notifications</h3>
        <p className="st-hint">These are saved now and start working once alerts are connected to a backend.</p>

        <label className="st-check">
          <input
            type="checkbox"
            checked={settings.priceAlerts}
            onChange={(e) => set({ priceAlerts: e.target.checked })}
          />
          Price alerts for my watchlist
        </label>
        <label className="st-check">
          <input
            type="checkbox"
            checked={settings.weeklyDigest}
            onChange={(e) => set({ weeklyDigest: e.target.checked })}
          />
          Weekly market digest
        </label>
      </div>

      <div className="card st">
        <h3>Data</h3>
        <p className="st-hint">Clears your portfolio, watchlist and settings from this browser.</p>
        <button className="st-danger" onClick={resetData}>Reset to sample data</button>
        <button className="st-link" onClick={() => setSettings(DEFAULT_SETTINGS)}>
          Reset settings only
        </button>
      </div>

      <style>{`
        .st { display: flex; flex-direction: column; gap: 14px; max-width: 640px; }
        .st h3 { margin: 0; }
        .st-field { display: flex; flex-direction: column; gap: 6px; }
        .st-field > span { font-size: 9px; font-weight: 600; letter-spacing: .06em; color: var(--muted); text-transform: uppercase; }
        .st-field input, .st-field select {
          background: var(--row); color: var(--text); border: 1px solid var(--border);
          border-radius: 6px; padding: 9px 12px; font-size: 12px; outline: 0; max-width: 320px;
        }
        .st-seg { display: flex; gap: 4px; }
        .st-seg button {
          background: var(--row); color: var(--muted); border: 1px solid var(--border);
          border-radius: 6px; padding: 7px 14px; font-size: 11px; font-weight: 600;
        }
        .st-seg button.on { background: var(--accent-soft); color: #a9c7ff; border-color: rgba(79,140,255,.5); }
        .st-hint { font-size: 10px; color: var(--muted); }
        .st-check { display: flex; align-items: center; gap: 10px; font-size: 12px; }
        .st-danger {
          align-self: flex-start; background: rgba(242,107,114,.14); color: var(--red);
          border: 1px solid rgba(242,107,114,.4); border-radius: 6px; padding: 8px 14px; font-size: 11px; font-weight: 600;
        }
        .st-link { align-self: flex-start; background: none; border: 0; color: #8db4ff; font-size: 11px; padding: 0; }
      `}</style>
    </>
  );
}