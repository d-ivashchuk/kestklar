"use client";

import { useState } from "react";

export function Verkaufsbeispiel() {
  const [price, setPrice] = useState(120);
  const gain = (price - 100) * 5;

  return (
    <section id="aktienverkauf" aria-labelledby="verkauf-title" className="scroll-mt-24 space-y-4">
      <h2 id="verkauf-title" className="font-serif text-xl text-foreground">
        Fünf Aktien verkauft. Was kommt in die E1kv?
      </h2>
      <p>
        Im März kaufst du zehn Aktien zu je 80 €, im September zehn weitere zu je
        120 €. Gleiche ISIN, gleiches Depot. Im Dezember verkaufst du fünf davon.
        Welcher Kaufpreis zählt?
      </p>
      <p>
        Für die 20 Aktien hast du insgesamt 2.000 € bezahlt. Damit liegt dein
        gleitender Durchschnittspreis bei 100 € pro Aktie. Die fünf verkauften
        Stück haben dich steuerlich also 500 € gekostet.
      </p>
      <div className="border border-border p-4 sm:p-6 text-foreground tabular-nums">
        <label htmlFor="verkaufspreis" className="flex items-baseline justify-between gap-2 font-medium">
          Verkaufspreis je Aktie <span className="text-xl whitespace-nowrap">{price} €</span>
        </label>
        <input
          id="verkaufspreis"
          type="range"
          min={60}
          max={140}
          step={5}
          value={price}
          aria-valuetext={price + " Euro je Aktie"}
          onChange={(event) => setPrice(event.currentTarget.valueAsNumber)}
          className="block h-11 w-full cursor-pointer accent-foreground"
        />
        <div className="grid grid-cols-3 gap-2">
          {[80, 100, 120].map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => setPrice(value)}
              aria-pressed={price === value}
              className="min-h-11 border border-border hover:underline aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {value} €
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-5 border-t border-border pt-4 space-y-1">
          <p className="text-muted-foreground">5 × {price} € = {price * 5} € Erlös. Davon ziehst du 500 € ab.</p>
          <p className="font-serif text-xl">
            {gain > 0 ? gain + " € Gewinn · KZ 994" : gain < 0 ? -gain + " € Verlust · KZ 892" : "0 € · Weder Gewinn noch Verlust"}
          </p>
          <p className="text-sm">
            {gain > 0
              ? "Nur der Gewinn aus dem Verkauf zählt für diese Kennzahl."
              : gain < 0
                ? "Erfasse den Verlust getrennt von deinen Gewinnen. Prüfe, ob du ihn verrechnen kannst."
                : "Für diesen Verkauf gibt es in KZ 994 und KZ 892 nichts einzutragen."}
          </p>
        </div>
      </div>
      <p className="text-xs">
        Beispiel für 2025 mit börsennotierten Aktien im Privatvermögen, ohne
        österreichischen KESt-Abzug, Gebühren oder Währungswechsel. Für die übrigen
        15 Aktien bleibt der Durchschnittspreis bei 100 €.
      </p>
    </section>
  );
}
