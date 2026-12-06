"use client";

import { useId, useState } from "react";
import { estimateKest } from "@/lib/kest-estimate";

function amount(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function KestRechner() {
  const [dividends, setDividends] = useState("");
  const [gains, setGains] = useState("");
  const [losses, setLosses] = useState("");
  const [age, setAge] = useState("");
  const [foreignTax, setForeignTax] = useState("");

  const [uniformForeignDividends, setUniformForeignDividends] = useState(false);
  const [treatyRate, setTreatyRate] = useState("");
  const foreignTaxNum = amount(foreignTax);
  const hasForeignTax = foreignTaxNum > 0;

  const { grossIncome, taxableBase, grossKest, foreignCredit, netKest } = estimateKest({
    dividends: amount(dividends),
    gains: amount(gains),
    losses: amount(losses),
    deemedDistributions: amount(age),
    foreignTax: foreignTaxNum,
    uniformForeignDividends,
    treatyRatePercent: treatyRate.trim() ? Number(treatyRate) : null,
  });
  const effectiveRate = netKest !== null && grossIncome > 0 ? (netKest / grossIncome) * 100 : 0;

  const fmt = (n: number) =>
    n.toLocaleString("de-AT", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Inputs */}
      <div className="space-y-5">
        <h2 className="font-serif text-xl text-foreground mb-4">Eingaben</h2>

        <InputField
          label="Dividenden erhalten"
          value={dividends}
          onChange={setDividends}
          placeholder="z.B. 1200"
          info="Brutto-Dividenden die du im Kalenderjahr erhalten hast, vor Abzug von Quellensteuer. Findest du im Jahresbericht deines Brokers unter 'Dividends' oder 'Erträge'."
        />
        <InputField
          label="Realisierte Kursgewinne"
          value={gains}
          onChange={setGains}
          placeholder="z.B. 3000"
          info="Gewinne aus dem Verkauf von Wertpapieren (Aktien, ETFs, Anleihen). Berechnet als Verkaufspreis minus Anschaffungskosten (gleitender Durchschnittspreis). Nur realisierte Gewinne zählen — unrealisierte Buchgewinne sind nicht steuerpflichtig."
        />
        <InputField
          label="Realisierte Kursverluste"
          value={losses}
          onChange={setLosses}
          placeholder="z.B. 500"
          info="Verluste aus dem Verkauf von Wertpapieren im selben Kalenderjahr. Diese werden automatisch mit Gewinnen, Dividenden und AgE verrechnet (Verlustausgleich nach §27 Abs 8 EStG). Kein Verlustvortrag in Folgejahre möglich."
        />
        <InputField
          label="Ausschüttungsgleiche Erträge (AgE)"
          value={age}
          onChange={setAge}
          placeholder="z.B. 200"
          info="Jährlich von der OeKB gemeldete Erträge thesaurierender (Meldefonds-)ETFs, die nicht ausgeschüttet werden aber trotzdem steuerpflichtig sind. Du findest die Beträge auf my.oekb.at unter deiner ISIN. Betrifft nur ETFs die als Meldefonds registriert sind."
        />
        <InputField
          label="Ausländische Quellensteuer bezahlt"
          value={foreignTax}
          onChange={setForeignTax}
          placeholder="z.B. 180"
          info="Tatsächlich einbehaltene ausländische Quellensteuer auf die eingegebenen Dividenden. Bereits in Österreich angerechnete Steuer sowie Quellensteuer auf andere Erträge sind mit diesem Rechner nicht abbildbar."
        />
        {hasForeignTax && (
          <fieldset className="space-y-3 border border-border p-3">
            <legend className="px-1 text-sm font-medium">Angaben zur Quellensteuer</legend>
            <label className="flex items-start gap-2 text-sm leading-relaxed">
              <input
                type="checkbox"
                checked={uniformForeignDividends}
                onChange={(e) => setUniformForeignDividends(e.target.checked)}
                className="mt-1"
              />
              Alle eingegebenen Dividenden stammen aus demselben ausländischen Staat und haben denselben
              Quellensteuersatz und Anrechnungshöchstsatz. Die Steuer wurde noch nicht in
              Österreich angerechnet.
            </label>
            {uniformForeignDividends && (
              <InputField
                label="Anrechnungshöchstsatz laut DBA (%)"
                value={treatyRate}
                onChange={setTreatyRate}
                placeholder="z.B. 15"
                unit="%"
                max={100}
                info="Trage nur den für diese Dividenden geltenden Höchstsatz laut Doppelbesteuerungsabkommen (DBA) ein. Lass das Feld frei, wenn du ihn nicht kennst."
              />
            )}
          </fieldset>
        )}
      </div>

      {/* Results */}
      <div className="bg-foreground text-background p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-xl mb-6">Ergebnis</h2>

        <ResultRow
          label="Steuerbemessungsgrundlage"
          value={`€ ${fmt(taxableBase)}`}
          info="Deine steuerpflichtigen Kapitalerträge nach Verlustausgleich. Berechnet als: (Dividenden + Kursgewinne + AgE) minus Kursverluste."
        />
        <ResultRow
          label="KESt brutto (27,5%)"
          value={`€ ${fmt(grossKest)}`}
          info="Für die hier berücksichtigten Erträge schätzt der Rechner die österreichische Steuer mit 27,5%, vor Anrechnung ausländischer Quellensteuer oder bereits gezahlter österreichischer KESt."
        />
        {netKest === null || foreignCredit === null ? (
          <p role="status" className="border-t border-background/20 pt-4 text-sm leading-relaxed">
            Die Quellensteuer-Anrechnung lässt sich mit diesen Angaben nicht verlässlich schätzen.
            Bei mehreren Quellensteuersätzen oder bei Verlusten und weiteren Erträgen ist eine
            getrennte Berechnung nötig. Oben siehst du die österreichische Steuer vor Anrechnung.
          </p>
        ) : (
          <>
            <ResultRow
              label="Quellensteuer-Anrechnung (geschätzt)"
              value={`− € ${fmt(foreignCredit)}`}
              info="Begrenzt durch die gezahlte Quellensteuer auf die nach dem Verlustausgleich verbleibenden Dividenden, den eingegebenen DBA-Höchstsatz und die österreichische Steuer auf diese Dividenden."
            />
            <div className="border-t border-background/20 pt-4 mt-4">
              <ResultRow label="KESt netto (geschätzt)" value={`€ ${fmt(netKest)}`} highlight />
            </div>
            <ResultRow
              label="Effektiver Steuersatz (geschätzt)"
              value={`${fmt(effectiveRate)} %`}
              info="Geschätzte österreichische Steuer nach Anrechnung, bezogen auf die Brutto-Kapitalerträge vor dem Verlustausgleich."
            />
          </>
        )}

        <div className="mt-6 pt-4 border-t border-background/20 text-xs opacity-70 space-y-1">
          <p>Verlustausgleich nach §27 Abs 8 EStG angewandt.</p>
          <p>Vereinfachte Berechnung — keine Steuerberatung.</p>
        </div>
      </div>
    </div>
  );
}

function InfoTooltip({ text }: { text: string }) {
  const [open, setOpen] = useState(false);

  return (
    <span className="relative inline-flex ml-1.5 align-middle">
      <button
        type="button"
        aria-label="Info"
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
        className="w-4 h-4 rounded-full border border-current opacity-50 hover:opacity-100 transition-opacity inline-flex items-center justify-center text-[10px] leading-none font-medium"
      >
        i
      </button>
      {open && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-foreground text-background text-xs leading-relaxed border border-border shadow-lg z-50">
          {text}
          <span className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-foreground rotate-45 -mt-1" />
        </span>
      )}
    </span>
  );
}

function InputField({
  label,
  value,
  onChange,
  placeholder,
  info,
  unit = "€",
  max,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  info?: string;
  unit?: string;
  max?: number;
}) {
  const id = useId();
  return (
    <div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5">
        <label htmlFor={id}>{label}</label>
        {info && <InfoTooltip text={info} />}
      </div>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">€</span>
        <input
          id={id}
          type="number"
          min={0}
          max={max}
          step="any"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-8 pr-3 py-2.5 border border-border bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-1 focus:ring-foreground placeholder:text-muted-foreground/50"
        />
      </div>
    </div>
  );
}

function ResultRow({
  label,
  value,
  highlight,
  info,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  info?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className={`text-sm ${highlight ? "font-medium" : "opacity-80"}`}>
        {label}
        {info && <InfoTooltip text={info} />}
      </span>
      <span className={`font-mono text-sm ${highlight ? "text-lg font-medium" : ""}`}>{value}</span>
    </div>
  );
}
