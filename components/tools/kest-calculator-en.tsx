"use client";

import { useId, useState } from "react";
import { estimateKest } from "@/lib/kest-estimate";

function amount(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function KestCalculator() {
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
        <h2 className="font-serif text-xl text-foreground mb-4">Inputs</h2>

        <InputField
          label="Dividends received"
          value={dividends}
          onChange={setDividends}
          placeholder="e.g. 1200"
          info="Gross dividends received during the calendar year, before any withholding tax deduction. You can find this in your broker's annual report under 'Dividends' or 'Income'."
        />
        <InputField
          label="Realised capital gains"
          value={gains}
          onChange={setGains}
          placeholder="e.g. 3000"
          info="Gains from selling securities (stocks, ETFs, bonds). Calculated as sale price minus acquisition cost (moving average price). Only realised gains count — unrealised paper gains are not taxable."
        />
        <InputField
          label="Realised capital losses"
          value={losses}
          onChange={setLosses}
          placeholder="e.g. 500"
          info="Losses from selling securities in the same calendar year. These are automatically netted against gains, dividends, and AgE (loss netting per §27 Abs 8 EStG). No carry-forward to future years is possible."
        />
        <InputField
          label="Deemed distributions (AgE)"
          value={age}
          onChange={setAge}
          placeholder="e.g. 200"
          info="Annual deemed distributions reported by the OeKB for accumulating (Meldefonds) ETFs. These are not paid out but are still taxable. You can find the amounts on my.oekb.at under your ISIN. Only applies to ETFs registered as Meldefonds."
        />
        <InputField
          label="Foreign withholding tax paid"
          value={foreignTax}
          onChange={setForeignTax}
          placeholder="e.g. 180"
          info="Foreign tax actually withheld on the dividends entered above. This calculator does not model tax already credited in Austria or withholding on other income."
        />
        {hasForeignTax && (
          <fieldset className="space-y-3 border border-border p-3">
            <legend className="px-1 text-sm font-medium">Foreign withholding details</legend>
            <label className="flex items-start gap-2 text-sm leading-relaxed">
              <input
                type="checkbox"
                checked={uniformForeignDividends}
                onChange={(e) => setUniformForeignDividends(e.target.checked)}
                className="mt-1"
              />
              All dividends entered come from the same foreign country and share the same
              withholding rate and treaty cap. The tax has not already been credited in Austria.
            </label>
            {uniformForeignDividends && (
              <InputField
                label="Treaty credit cap (%)"
                value={treatyRate}
                onChange={setTreatyRate}
                placeholder="e.g. 15"
                unit="%"
                max={100}
                info="Enter the tax treaty cap that applies to these dividends. Leave it blank if you do not know it."
              />
            )}
          </fieldset>
        )}
      </div>

      {/* Results */}
      <div className="bg-foreground text-background p-6 sm:p-8 space-y-4">
        <h2 className="font-serif text-xl mb-6">Result</h2>

        <ResultRow
          label="Taxable base"
          value={`€ ${fmt(taxableBase)}`}
          info="Your taxable capital income after loss netting. Calculated as: (Dividends + Capital Gains + AgE) minus Capital Losses."
        />
        <ResultRow
          label="KESt gross (27.5%)"
          value={`€ ${fmt(grossKest)}`}
          info="The calculator estimates Austrian tax on the income covered here at 27.5%, before foreign tax credits or Austrian tax already paid."
        />
        {netKest === null || foreignCredit === null ? (
          <p role="status" className="border-t border-background/20 pt-4 text-sm leading-relaxed">
            These inputs are not enough to estimate the foreign tax credit reliably. Different
            withholding rates, or losses combined with other income, need a separate calculation.
            The Austrian tax above is shown before any credit.
          </p>
        ) : (
          <>
            <ResultRow
              label="Foreign tax credit (estimated)"
              value={`− € ${fmt(foreignCredit)}`}
              info="Limited by actual withholding attributable to the dividends remaining after losses, the treaty cap entered, and the Austrian tax on those dividends."
            />
            <div className="border-t border-background/20 pt-4 mt-4">
              <ResultRow label="Net Austrian tax (estimated)" value={`€ ${fmt(netKest)}`} highlight />
            </div>
            <ResultRow
              label="Effective tax rate (estimated)"
              value={`${fmt(effectiveRate)} %`}
              info="Estimated Austrian tax after credit as a percentage of gross capital income before losses."
            />
          </>
        )}

        <div className="mt-6 pt-4 border-t border-background/20 text-xs opacity-70 space-y-1">
          <p>Loss netting per §27 Abs 8 EStG applied.</p>
          <p>Simplified calculation — not tax advice.</p>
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
