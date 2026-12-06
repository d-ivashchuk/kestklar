const KEST_RATE = 0.275;

type EstimateInput = {
  dividends: number;
  gains: number;
  losses: number;
  deemedDistributions: number;
  foreignTax: number;
  uniformForeignDividends: boolean;
  treatyRatePercent: number | null;
};

export function estimateKest({
  dividends,
  gains,
  losses,
  deemedDistributions,
  foreignTax,
  uniformForeignDividends,
  treatyRatePercent,
}: EstimateInput) {
  const otherIncome = gains + deemedDistributions;
  const grossIncome = dividends + otherIncome;
  const taxableBase = Math.max(0, grossIncome - losses);
  const grossKest = taxableBase * KEST_RATE;
  let foreignCredit: number | null = 0;

  if (foreignTax > 0 && taxableBase > 0) {
    // These totals do not identify which income absorbed losses or which dividends share a rate.
    if (
      !uniformForeignDividends ||
      dividends <= 0 ||
      treatyRatePercent === null ||
      !Number.isFinite(treatyRatePercent) ||
      treatyRatePercent < 0 ||
      treatyRatePercent > 100 ||
      (losses > 0 && otherIncome > 0)
    ) {
      foreignCredit = null;
    } else {
      const remainingDividends = Math.min(dividends, taxableBase);
      // BMF EStR 7752h–7752j: only the withholding attributable to remaining income is creditable.
      foreignCredit = Math.min(
        foreignTax * (remainingDividends / dividends),
        remainingDividends * (treatyRatePercent / 100),
        remainingDividends * KEST_RATE,
      );
    }
  }

  return {
    grossIncome,
    taxableBase,
    grossKest,
    foreignCredit,
    netKest: foreignCredit === null ? null : Math.max(0, grossKest - foreignCredit),
  };
}
