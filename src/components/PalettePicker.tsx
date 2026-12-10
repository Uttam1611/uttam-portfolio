"use client";
import { useState, useSyncExternalStore } from "react";
import { Palette, X } from "lucide-react";

/** Review-only switcher between colour versions. Rendered outside production so the owner can compare palettes. */
export const PALETTES = [
  { id: "signal", name: "Signal", swatch: ["#0b1f4b", "#ff4d8d", "#7cc4ff"] },
  { id: "ocean", name: "Ocean", swatch: ["#023047", "#fb8500", "#8ecae6"] },
  { id: "ember", name: "Ember", swatch: ["#003049", "#d62828", "#fcbf49"] },
  { id: "electric", name: "Electric", swatch: ["#1a0b3d", "#ff006e", "#3a86ff"] },
] as const;

const subscribe = (cb: () => void) => {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-palette"] });
  return () => obs.disconnect();
};

function pick(id: string) {
  document.documentElement.setAttribute("data-palette", id);
  try { localStorage.setItem("palette", id); } catch { /* storage unavailable */ }
}

export function PalettePicker() {
  const current = useSyncExternalStore(subscribe, () => document.documentElement.dataset.palette ?? "signal", () => "signal");
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-4 left-4 z-50 text-sm">
      {open ? (
        <div className="panel w-60 p-3" role="group" aria-label="Colour version">
          <div className="mb-2 flex items-center justify-between">
            <p className="font-semibold">Colour version</p>
            <button type="button" className="grid h-9 w-9 place-items-center rounded-full hover:bg-surface-2" aria-label="Close colour versions" onClick={() => setOpen(false)}><X size={16} aria-hidden /></button>
          </div>
          <ul className="space-y-1">
            {PALETTES.map((p) => (
              <li key={p.id}>
                <button type="button" aria-pressed={current === p.id} onClick={() => pick(p.id)} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-2 text-left hover:bg-surface-2 aria-pressed:bg-surface-2 aria-pressed:font-semibold">
                  <span aria-hidden className="flex overflow-hidden rounded-md ring-1 ring-line">{p.swatch.map((c) => <span key={c} className="h-6 w-5" style={{ background: c }} />)}</span>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">Preview only. Hidden on the live site.</p>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="btn btn-primary shadow-lg"><Palette size={17} aria-hidden /> Colours</button>
      )}
    </div>
  );
}
