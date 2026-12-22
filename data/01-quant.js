/* Topic 1 — Quantitative Methods (2027 curriculum: rewritten, 11–14% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';

CFA.add({ id: 'qm', name: 'Quantitative Methods', short: 'Quant', w: [11, 14], s: 1,
note: 'Rewritten for 2027 and nearly doubled in weight. Ten of the eleven modules have new titles.',
mods: [

/* 1 */
{ t: 'Returns of Financial Assets and Instruments', tag: 'new',
gist: 'A return is the price of time and risk. Any required return can be built from a real risk-free rate plus a premium for inflation and for each risk the investor carries.',
pts: [
'An interest rate can be read three ways: a **required rate of return**, a **discount rate**, or an **opportunity cost**.',
'Nominal risk-free rate = real risk-free rate + expected inflation (exactly: (1 + real)(1 + inflation) − 1).',
'Add a premium for each risk: **default** (borrower may not pay), **liquidity** (hard to sell quickly at fair value), **maturity** (longer bonds are more price-sensitive to rates).',
'A T-bill carries only the real rate plus inflation. A long Treasury adds a maturity premium. A corporate bond adds default and liquidity premia on top.',
'Compare returns only on the same basis: same period, gross or net of fees, pre- or after-tax, nominal or real.'],
f: [['Required return', 'real risk-free + inflation premium + default + liquidity + maturity premia'],
['Real return', '(1 + nominal) ÷ (1 + inflation) − 1']],
ex: ['A 10-year corporate bond: real risk-free 1.0%, expected inflation 2.5%, maturity premium 0.8%, liquidity premium 0.5%, default premium 1.2%. What return do investors require, and what is the spread over a 10-year Treasury?',
'Nominal risk-free rate = 1.0% + 2.5% = 3.5%.',
'10-year Treasury adds only the maturity premium: 3.5% + 0.8% = 4.3%.',
'The corporate bond adds liquidity and default: 4.3% + 0.5% + 1.2% = 6.0%.',
'Spread over the Treasury = 6.0% − 4.3% = 1.7%, which is exactly the liquidity plus default premia.'],
trap: ['The maturity premium pays for interest-rate sensitivity, not for credit risk. Two bonds of the same issuer and maturity differ only by liquidity.',
'Subtracting inflation from the nominal return is an approximation. The exact real return divides.'],
qs: [
['Required return building blocks', 'Two bonds from the same issuer have the same maturity and coupon, but one trades far less often. The difference between their yields is best described as:', 'a liquidity premium', 'a maturity premium', 'a default risk premium', 'Same issuer means the same default risk, and the same maturity means the same maturity premium. What is left is compensation for the cost of turning the bond into cash quickly at a fair price: a liquidity premium.',
  ['Both bonds have the same maturity, so a maturity premium would be identical for the two and cannot explain the gap.', 'The issuer is the same, so both bonds carry the same default risk.']],
['Required return building blocks', 'An investor gives up a 4% bank deposit in order to fund a project. From her point of view, the 4% is best described as:', 'an opportunity cost', 'a maturity premium', 'a default risk premium', 'The 4% is the return she forgoes by choosing the project, which is the opportunity-cost reading of an interest rate. The same number is also the minimum return she should require from the project.',
  ['A maturity premium is extra yield for lending over a longer term. Nothing here concerns how long the money is tied up.', 'A default risk premium pays for the chance of not being repaid, which is not what the forgone deposit rate represents.']]],
st: [['Required return building blocks', [
'The nominal risk-free rate compensates for the real risk-free rate plus expected inflation.',
'A default risk premium compensates lenders for the chance that the borrower fails to pay as promised.',
'A maturity premium compensates for the greater price sensitivity of longer-dated debt to interest rate changes.'], [
['A liquidity premium compensates investors for expected inflation over the life of a bond.', 'That is the inflation premium. The liquidity premium pays for the risk of selling below fair value when cash is needed quickly.'],
['The yield on a short-term Treasury bill includes a large default risk premium.', 'T-bills are treated as default-free; their yield is essentially the real risk-free rate plus expected inflation.'],
['The real risk-free rate rises one-for-one with expected inflation.', 'The real rate reflects time preference for consumption. Inflation is a separate add-on in the nominal rate.']]]],
gen: [
['Required return building blocks', (R) => {
  const rf = R.step(0.5, 2, 0.25), inf = R.step(1.5, 4, 0.25), mat = R.step(0.5, 1.5, 0.25), liq = R.step(0.25, 1, 0.25), def = R.step(0.75, 2.5, 0.25);
  const tb = rf + inf, ty = tb + mat, co = ty + liq + def, k = R.int(0, 2);
  const what = ['a 3-month Treasury bill', 'a liquid 10-year Treasury bond', 'a thinly traded 10-year corporate bond'][k];
  return { q: `Market data: real risk-free rate ${P(rf)}, expected inflation ${P(inf)}, maturity premium for 10-year debt ${P(mat)}, liquidity premium ${P(liq)}, default risk premium ${P(def)}.\nUsing the additive approach, the required nominal return on ${what} is closest to:`,
    a: P([tb, ty, co][k]), w: [[ty, co], [tb, co], [ty, co - liq]][k].map(x => P(x)),
    e: [`Nominal risk-free rate = ${P(rf)} + ${P(inf)} = ${P(tb)}. Every instrument starts here.`,
      `A 10-year Treasury adds only the maturity premium: ${P(tb)} + ${P(mat)} = ${P(ty)}.`,
      `A thinly traded corporate bond also adds liquidity and default premia: ${P(ty)} + ${P(liq)} + ${P(def)} = ${P(co)}.`,
      `The question asks about ${what}, so the answer is ${P([tb, ty, co][k])}.`] };
}],
['Real versus nominal return', (R) => {
  const n = R.step(4, 12, 0.5) / 100, i = R.step(1.5, 6, 0.5) / 100, real = (1 + n) / (1 + i) - 1;
  return { q: `A portfolio earned a nominal return of ${F.pct(n, 1)} in a year when inflation was ${F.pct(i, 1)}. The real return is closest to:`,
    a: F.pct(real), w: [F.pct(n - i), F.pct((1 + n) * (1 + i) - 1)],
    e: ['Real return = (1 + nominal) ÷ (1 + inflation) − 1.',
      `= ${F.n(1 + n, 3)} ÷ ${F.n(1 + i, 3)} − 1 = ${F.pct(real)}.`,
      `Simple subtraction (${F.pct(n - i)}) is only an approximation, and multiplying the two factors compounds inflation on top instead of removing it.`] };
}]] },

/* 2 */
{ t: 'Types of Financial Returns', tag: 'new',
gist: 'The same investment can be described by several return numbers. Know which average, which compounding convention and which adjustments (fees, taxes, inflation, leverage) each number uses.',
pts: [
'**Holding period return** = (ending value − beginning value + income) ÷ beginning value.',
'**Arithmetic mean** estimates one period’s expected return. **Geometric mean** is the compound rate actually earned over several periods. Geometric ≤ arithmetic, and the gap widens with volatility.',
'**Harmonic mean** averages ratios, such as cost per share when equal amounts are invested each period. Harmonic ≤ geometric ≤ arithmetic.',
'Annualize by compounding: (1 + period return)^{periods per year} − 1. A **continuously compounded** return is ln(1 + HPR), and those returns add across periods.',
'**Gross** return is before management and administrative fees; **net** is after. **Real** return strips out inflation. **Leverage** magnifies both gains and losses on the investor’s own capital.'],
f: [['Holding period return', '(P_{1} − P_{0} + I_{1}) ÷ P_{0}'],
['Geometric mean', '[(1 + R_{1})(1 + R_{2})…(1 + R_{n})]^{1/n} − 1'],
['Harmonic mean', 'n ÷ Σ(1 ÷ X_{i})'],
['Annualized return', '(1 + R_{period})^{periods per year} − 1'],
['Continuously compounded', 'r = ln(P_{1} ÷ P_{0})'],
['Leveraged return', 'R_{L} = R + (Debt ÷ Equity) × (R − r_{debt})']],
ex: ['A fund returns +20%, −10% and +5% in three years. What is the arithmetic mean, and what compound annual return did an investor earn?',
'Arithmetic mean = (20 − 10 + 5) ÷ 3 = 5.00%.',
'Growth of 1 = 1.20 × 0.90 × 1.05 = 1.134.',
'Geometric mean = 1.134^{1/3} − 1 = 4.28%.',
'The investor compounded at 4.28%, below the 5.00% arithmetic mean, because losses and gains do not offset one-for-one.'],
trap: ['Past performance over several years calls for the geometric mean; a forecast for a single year uses the arithmetic mean.',
'Annualizing a short-period return assumes it can be repeated and reinvested all year.'],
qs: [
['Choosing the right mean', 'An analyst wants to report the average annual return an investor actually earned on a fund over the past ten years. The most appropriate measure is the:', 'geometric mean return', 'arithmetic mean return', 'harmonic mean return', 'Wealth compounds from year to year, so the rate that links beginning to ending wealth is the geometric mean. The arithmetic mean overstates what was earned whenever returns vary.',
  ['The arithmetic mean ignores compounding and overstates the return actually earned when yearly returns vary. It suits a forecast for a single period.', 'The harmonic mean averages ratios, such as the cost per share when equal amounts are invested. It is not a compound return.']],
['Choosing the right mean', 'For a set of positive values that are not all equal, the most accurate ordering of the three means is:', 'harmonic < geometric < arithmetic', 'arithmetic < geometric < harmonic', 'geometric < harmonic < arithmetic', 'Dispersion pulls the geometric mean below the arithmetic mean and the harmonic mean below both. The three are equal only when every value is the same.',
  ['This is the correct ranking reversed: the arithmetic mean is the largest of the three, not the smallest.', 'The harmonic mean is the smallest of the three, so it cannot lie above the geometric mean.']],
['Return measures', 'A fund reports a gross return of 9.0%. Compared with the net return, the gross return is calculated before deducting:', 'management and administrative fees', 'trading commissions paid on portfolio transactions', 'losses on securities that were sold', 'Gross return already reflects trading costs and realized losses, because they reduce the portfolio’s value. It is measured before management and administrative fees, which is why it is used to compare managers’ investment skill.',
  ['Trading costs reduce portfolio value before any return is measured, so a gross return is already net of them.', 'Realized losses are part of investment performance and reduce gross and net returns alike.']]],
st: [['Return measures', [
'A gross return is measured after trading costs but before management and administrative fees.',
'Continuously compounded returns for successive periods can be added to give the return for the whole period.',
'A leveraged position earns more than the unleveraged asset only when the asset’s return exceeds the cost of borrowing.'], [
['The geometric mean return is always greater than or equal to the arithmetic mean return.', 'It is the other way round: geometric ≤ arithmetic, with equality only when every return is identical.'],
['A real return is calculated by adding inflation to the nominal return.', 'Inflation is removed, not added: (1 + nominal) ÷ (1 + inflation) − 1.'],
['Net return is the right measure for comparing the investment skill of managers who charge different fees.', 'Gross return isolates investment skill. Net return is what the investor keeps after fees.']]]],
gen: [
['Holding period return', (R) => {
  const p0 = R.int(20, 80), p1 = +(p0 * (1 + R.step(-0.15, 0.25, 0.01))).toFixed(2), d = R.step(0.4, 2.4, 0.2), h = (p1 - p0 + d) / p0;
  return { q: `A share bought for ${F.usd(p0)} pays a ${F.usd(d)} dividend and is sold one year later for ${F.usd(p1)}. The holding period return is closest to:`,
    a: F.pct(h), w: [F.pct((p1 - p0) / p0), F.pct((p1 - p0 + d) / p1)],
    e: ['HPR = (ending price − beginning price + income) ÷ beginning price.',
      `= (${F.n(p1)} − ${F.n(p0)} + ${F.n(d)}) ÷ ${F.n(p0)} = ${F.pct(h)}.`,
      `Leaving out the dividend gives only the price return, ${F.pct((p1 - p0) / p0)}. Dividing by the ending price uses the wrong base.`] };
}],
['Choosing the right mean', (R) => {
  const r = [R.step(0.08, 0.3, 0.01), R.step(-0.25, -0.05, 0.01), R.step(0.02, 0.2, 0.01)], g = r.reduce((p, x) => p * (1 + x), 1);
  const gm = Math.cbrt(g) - 1, am = M.mean(r);
  return { q: `A fund returned ${F.pct(r[0], 0)}, ${F.pct(r[1], 0)} and ${F.pct(r[2], 0)} in three consecutive years. The compound annual return an investor earned is closest to:`,
    a: F.pct(gm), w: [F.pct(am), F.pct((g - 1) / 3)],
    e: [`Growth of 1 = ${F.n(1 + r[0])} × ${F.n(1 + r[1])} × ${F.n(1 + r[2])} = ${F.n(g, 4)}.`,
      `Geometric mean = ${F.n(g, 4)}^{1/3} − 1 = ${F.pct(gm)}.`,
      `The arithmetic mean, ${F.pct(am)}, is higher because it ignores compounding. Dividing the cumulative return by 3 also ignores compounding.`] };
}],
['Annualizing returns', (R) => {
  const d = R.pick([30, 45, 60, 73, 90]), h = R.step(0.02, 0.06, 0.002), a = Math.pow(1 + h, 365 / d) - 1;
  return { q: `An investment earns ${F.pct(h)} over ${d} days. Assuming the return can be repeated and compounded, the annualized return is closest to:`,
    a: F.pct(a), w: [F.pct(h * 365 / d), F.pct(Math.pow(1 + h, d / 365) - 1)],
    e: ['Annualized return = (1 + period return)^{365 ÷ days} − 1.',
      `= ${F.n(1 + h, 4)}^{${F.n(365 / d, 3)}} − 1 = ${F.pct(a)}.`,
      `${F.pct(h * 365 / d)} just multiplies and ignores compounding. Raising to the power days ÷ 365 shrinks the return instead of annualizing it.`] };
}],
['Continuously compounded return', (R) => {
  const p0 = R.int(40, 120), p1 = +(p0 * (1 + R.step(-0.2, 0.3, 0.01))).toFixed(2);
  if (Math.abs(p1 - p0) < 1) return null;
  const cc = Math.log(p1 / p0);
  return { q: `A stock moves from ${F.usd(p0)} to ${F.usd(p1)} over a year and pays no dividend. The continuously compounded return is closest to:`,
    a: F.pct(cc), w: [F.pct(p1 / p0 - 1), F.pct(Math.exp(p1 / p0 - 1) - 1)],
    e: ['Continuously compounded return = ln(ending price ÷ beginning price).',
      `= ln(${F.n(p1)} ÷ ${F.n(p0)}) = ln(${F.n(p1 / p0, 4)}) = ${F.pct(cc)}.`,
      `${F.pct(p1 / p0 - 1)} is the holding period return. For any price move, the continuously compounded figure is the smaller of the two numbers.`] };
}],
['Leveraged return', (R) => {
  const E = R.pick([40, 50, 60]), D = 100 - E, r = R.step(0.04, 0.14, 0.01), rd = R.step(0.03, 0.07, 0.01), rl = (100 * r - D * rd) / E;
  return { q: `An investor funds a $100,000 portfolio with $${E},000 of her own money and $${D},000 borrowed at ${F.pct(rd, 0)}. The portfolio earns ${F.pct(r, 0)} for the year. Her return on her own capital is closest to:`,
    a: F.pct(rl), w: [F.pct(r), F.pct(100 * r / E), F.pct(r - rd)],
    e: [`Profit on the whole portfolio: $100,000 × ${F.pct(r, 0)} = ${F.usd(100000 * r, 0)}.`,
      `Interest on the loan: $${D},000 × ${F.pct(rd, 0)} = ${F.usd(D * 1000 * rd, 0)}.`,
      `Return on equity = (${F.usd(100000 * r, 0)} − ${F.usd(D * 1000 * rd, 0)}) ÷ $${E},000 = ${F.pct(rl)}.`,
      'Check with the formula: R + (Debt ÷ Equity) × (R − cost of debt) gives the same number.'] };
}],
['Harmonic mean and cost averaging', (R) => {
  const a = R.int(8, 14) * 2, b = R.int(18, 26) * 2, hm = 2 / (1 / a + 1 / b), units = 6000 / a + 6000 / b;
  return { q: `An investor puts $6,000 into a fund in each of two months, buying at ${F.usd(a)} and then at ${F.usd(b)} per unit. Her average cost per unit is closest to:`,
    a: F.usd(hm), w: [F.usd((a + b) / 2), F.usd(Math.sqrt(a * b))],
    e: ['Equal amounts invested at different prices call for the harmonic mean of the prices.',
      `Units bought: 6,000 ÷ ${a} = ${F.n(6000 / a)} and 6,000 ÷ ${b} = ${F.n(6000 / b)}, a total of ${F.n(units)} units for $12,000.`,
      `Average cost = 12,000 ÷ ${F.n(units)} = ${F.usd(hm)}.`,
      `That is below the simple average of ${F.usd((a + b) / 2)} because more units are bought when the price is low.`] };
}]] },

/* 3 */
{ t: 'Benchmarking Returns', tag: 'new',
gist: 'Two questions sit behind every performance number: how well did the manager do (time-weighted) and how well did the investor do (money-weighted)? An index is a fair yardstick only if you know how it is weighted and maintained.',
pts: [
'**Money-weighted return** is the IRR of all cash flows. It depends on the size and timing of deposits and withdrawals, so it describes the investor’s experience.',
'**Time-weighted return** links sub-period returns between external cash flows. It is unaffected by those flows, so it is the standard for judging managers.',
'Money added before a strong period makes money-weighted > time-weighted; money added before a weak period does the opposite.',
'**Price-weighted**: high-priced shares dominate. **Equal-weighted**: small companies count as much as large ones and frequent rebalancing is needed. **Market-cap-weighted** (usually float-adjusted): largest companies dominate. **Fundamental-weighted**: tilts toward value.',
'**Rebalancing** resets weights; **reconstitution** changes the members. A **price return** index ignores income; a **total return** index includes it.'],
f: [['Time-weighted return', '(1 + r_{1})(1 + r_{2})…(1 + r_{n}) − 1, one sub-period per external cash flow'],
['Money-weighted return', 'the IRR that sets the PV of all cash flows to zero'],
['Price-weighted index', 'Σ prices ÷ divisor'],
['Market-cap weight', 'w_{i} = P_{i}Q_{i} ÷ Σ P_{j}Q_{j}']],
ex: ['A portfolio of 100 earns +10% in period 1. The client then adds 50, and the portfolio earns −5% in period 2. Compare the time-weighted and money-weighted returns.',
'After period 1: 100 × 1.10 = 110. After the deposit: 160. After period 2: 160 × 0.95 = 152.',
'Time-weighted (two periods): 1.10 × 0.95 − 1 = 4.50%.',
'Money-weighted: solve 100(1 + r)^{2} + 50(1 + r) = 152, which gives r = 0.80% per period.',
'Money-weighted is lower because more money was invested during the weak period. The manager’s skill (time-weighted) is the same either way.'],
trap: ['A stock split changes the divisor of a price-weighted index, not its level.',
'Do not “adjust” a time-weighted return for deposits. Removing their effect is the whole point.'],
qs: [
['Money- versus time-weighted return', 'A client adds a large sum to her account just before the manager’s best quarter of the year. Compared with the time-weighted return for the year, her money-weighted return is most likely:', 'higher', 'lower', 'the same', 'More of her capital was at work during the strongest period, so the IRR of her cash flows exceeds the time-weighted return, which ignores the size and timing of flows.',
  ['Lower would follow if she had added money just before a weak period. Here the larger balance met the best quarter.', 'The two measures match only when there are no external cash flows, or when every sub-period earns the same return.']],
['Index weighting', 'Which index weighting method requires the most frequent trading to keep its target weights?', 'Equal weighting', 'Market-capitalization weighting', 'Price weighting', 'As prices move, equal weights drift and must be traded back. Market-cap and price weights adjust automatically with prices, apart from corporate actions and changes in membership.',
  ['Market-capitalization weights move with prices by themselves, so the index largely rebalances without trading.', 'Price weights also follow prices automatically. Trades are needed mainly when membership or the divisor changes.']],
['Index weighting', 'An index starts the year at 2,000. Constituent prices rise 5% and dividends equal to 2% of the starting index value are paid. Ignoring reinvestment income, the year-end level of the total return index is closest to:', '2,140', '2,100', '2,040', 'Price return index: 2,000 × 1.05 = 2,100. The total return index adds the income of 2,000 × 2% = 40, giving 2,140.',
  ['2,100 is the price return index. It leaves out the dividend income of 40.', '2,040 adds only the dividend income and leaves out the 5% rise in prices.']]],
st: [['Index weighting', [
'A market-capitalization-weighted index gives its largest weights to the companies with the highest total market value.',
'Reconstitution changes which securities are in an index, while rebalancing resets the weights of existing members.',
'In a price-weighted index, a 10% move in the highest-priced stock moves the index more than a 10% move in the lowest-priced stock.'], [
['An equal-weighted index is dominated by its largest companies.', 'Equal weighting gives every member the same weight, so small companies have far more influence than in a cap-weighted index.'],
['A stock split by one constituent permanently lowers the level of a price-weighted index.', 'The divisor is adjusted at the split so the index level does not change.'],
['A price return index and a total return index on the same securities always show the same return.', 'The total return index also includes dividends or interest, so it is higher whenever income is paid.']]]],
gen: [
['Money- versus time-weighted return', (R) => {
  const v0 = R.int(8, 20) * 10, v1 = Math.round(v0 * (1 + R.step(-0.1, 0.2, 0.02))), c = R.int(2, 8) * 10, v2 = Math.round((v1 + c) * (1 + R.step(-0.08, 0.15, 0.01)));
  const h1 = v1 / v0 - 1, h2 = v2 / (v1 + c) - 1, tw = (1 + h1) * (1 + h2) - 1;
  return { q: `A portfolio starts the year at $${v0} million and is worth $${v1} million at mid-year, when the client adds $${c} million. It ends the year at $${v2} million. The time-weighted return for the year is closest to:`,
    a: F.pct(tw), w: [F.pct((v2 - v0 - c) / v0), F.pct(v2 / v0 - 1), F.pct((v2 - v0 - c) / (v0 + c))],
    e: [`Split the year at the cash flow. First half: ${v1} ÷ ${v0} − 1 = ${F.pct(h1)}.`,
      `The second half starts at ${v1} + ${c} = ${v1 + c}: ${v2} ÷ ${v1 + c} − 1 = ${F.pct(h2)}.`,
      `Link the two: ${F.n(1 + h1, 4)} × ${F.n(1 + h2, 4)} − 1 = ${F.pct(tw)}.`,
      'The deposit is not performance, so it must never be counted as a gain or mixed into a single growth calculation.'] };
}],
['Index weighting', (R) => {
  const p = [R.int(10, 30), R.int(40, 80), R.int(90, 150)], sh = [R.int(50, 200) * 10, R.int(20, 60) * 10, R.int(5, 20) * 10], r = [0, 0, 0].map(() => R.step(-0.1, 0.2, 0.05));
  const cap = p.map((x, i) => x * sh[i]), pw = M.sum(p.map((x, i) => x * r[i])) / M.sum(p), ew = M.mean(r), cw = M.sum(cap.map((x, i) => x * r[i])) / M.sum(cap);
  const k = R.int(0, 2), v = [pw, ew, cw], nm = ['price-weighted', 'equal-weighted', 'market-capitalization-weighted'][k];
  const how = [`Price-weighted: weight each return by its share price. (${p.map((x, i) => `${x} × ${F.pct(r[i], 0)}`).join(' + ')}) ÷ ${M.sum(p)} = ${F.pct(pw)}.`,
    `Equal-weighted: the simple average of the three returns = ${F.pct(ew)}.`,
    `Cap-weighted: market values in $ millions are ${cap.map(x => F.n(x, 0)).join(', ')} (total ${F.n(M.sum(cap), 0)}); weighting each return by its share of that total gives ${F.pct(cw)}.`];
  return { q: `An index holds three stocks:\nA: price $${p[0]}, ${F.n(sh[0], 0)} million shares, return ${F.pct(r[0], 0)}\nB: price $${p[1]}, ${F.n(sh[1], 0)} million shares, return ${F.pct(r[1], 0)}\nC: price $${p[2]}, ${F.n(sh[2], 0)} million shares, return ${F.pct(r[2], 0)}\nThe one-period return of a ${nm} index of these stocks is closest to:`,
    a: F.pct(v[k]), w: v.filter((_, i) => i !== k).map(x => F.pct(x)),
    e: [how[k], how[(k + 1) % 3], how[(k + 2) % 3], `The question asks for the ${nm} index: ${F.pct(v[k])}.`] };
}]] },

/* 4 */
{ t: 'The Time Value of Money in Finance',
gist: 'Every valuation is a present value: discount what you expect to receive at the return you require. Run the same equation backwards and a market price tells you the return, or the growth, that investors are assuming.',
pts: [
'**Discount (zero-coupon) bond**: PV = FV ÷ (1 + r)^{t}. **Coupon bond**: PV of the coupon annuity plus PV of principal. Price is below par when the coupon rate is below the discount rate.',
'**Level-payment loan** (mortgage): payment = r × PV ÷ [1 − (1 + r)^{−t}], using the periodic rate and the number of payments.',
'**Equity**: a preferred share or perpetuity is D ÷ r. With constant growth, value = D_{1} ÷ (r − g), which requires r > g.',
'**Implied return and growth**: a bond’s price implies its yield to maturity (an IRR). For a stock, r = D_{1} ÷ P_{0} + g, so g = r − D_{1} ÷ P_{0}.',
'**Cash flow additivity**: cash flows at the same date can be added, and two strategies with identical cash flows must have the same price. That no-arbitrage idea gives implied forward interest rates, forward exchange rates and option values.'],
f: [['Present value', 'PV = FV ÷ (1 + r)^{t}'],
['Level payment', 'A = r × PV ÷ [1 − (1 + r)^{−t}]'],
['Constant growth value', 'P_{0} = D_{1} ÷ (r − g), with D_{1} = D_{0}(1 + g)'],
['Implied required return', 'r = D_{1} ÷ P_{0} + g'],
['Implied forward rate', '(1 + z_{2})^{2} = (1 + z_{1})(1 + F_{1,1})'],
['Forward exchange rate', 'F = S × (1 + r_{price currency}) ÷ (1 + r_{base currency})']],
ex: ['Price a 3-year bond with a 5% annual coupon and par of 100 when the market discount rate is 6%.',
'Year 1 coupon: 5 ÷ 1.06 = 4.717.',
'Year 2 coupon: 5 ÷ 1.06^{2} = 4.450.',
'Year 3 coupon plus principal: 105 ÷ 1.06^{3} = 88.160.',
'Price = 4.717 + 4.450 + 88.160 = 97.327. It is below par because the 5% coupon is less than the 6% required.',
'Calculator: N = 3, I/Y = 6, PMT = 5, FV = 100, CPT PV = −97.327.'],
trap: ['The constant growth model uses next year’s dividend, D_{1}, not the dividend just paid.',
'Match the rate to the payment period: monthly payments need the annual rate ÷ 12 and years × 12.'],
qs: [
['Present value relationships', 'Strategy 1 invests for two years at the two-year spot rate. Strategy 2 invests for one year at the one-year spot rate and locks in, today, the rate for the second year. With no arbitrage, the two strategies must:', 'be worth the same amount at the end of two years', 'be worth the same only if interest rates do not change', 'differ by the liquidity premium on the two-year investment', 'Both strategies are risk-free and have the same initial outlay, so by cash flow additivity they must produce the same ending value. That equality is what defines the implied forward rate.',
  ['The second-year rate is locked in today, so later changes in interest rates affect neither strategy.', 'Any premium in the two-year rate is already reflected in the forward rate that makes the strategies equal. A remaining difference would be an arbitrage.']],
['Implied return and growth', 'A share’s price rises while its expected dividend and investors’ required return are unchanged. In the constant growth model, the growth rate implied by the price has most likely:', 'increased', 'decreased', 'stayed the same', 'Implied growth is g = r − D₁ ÷ P₀. A higher price lowers the dividend yield, so for the same required return the market must be assuming faster growth.',
  ['Lower implied growth would go with a lower price, because slower growth makes the same dividend stream worth less.', 'With the dividend and the required return fixed, growth is the only input left to explain a different price.']]],
st: [['Present value relationships', [
'For a given future cash flow, a higher discount rate produces a lower present value.',
'A perpetuity that pays a fixed amount each period is valued as the payment divided by the discount rate.',
'Under no arbitrage, two investments with identical future cash flows must sell for the same price today.'], [
['A bond whose coupon rate is above the market discount rate trades below par.', 'Its coupons are more generous than the market requires, so it trades at a premium, above par.'],
['In the constant growth dividend model, the numerator is the dividend that was just paid.', 'The model discounts next period’s dividend, D₁ = D₀(1 + g).'],
['The constant growth model gives a sensible value for any growth rate, including one above the required return.', 'It requires r > g; otherwise the result is undefined or negative.']]]],
gen: [
['Bond pricing', (R) => {
  const n = R.int(3, 6), c = R.step(2, 8, 0.5), y = R.step(0.02, 0.09, 0.005);
  if (Math.abs(c / 100 - y) < 0.004) return null;
  const an = M.ann(c, y, n), pr = M.pv(100, y, n), p = an + pr;
  return { q: `A ${n}-year bond pays an annual coupon of ${P(c, 1)} on par of 100. If the market discount rate is ${F.pct(y, 1)}, the bond’s price is closest to:`,
    a: F.n(p), w: [F.n(an + 100), F.n(100 + (c - 100 * y) * n), F.n(pr + c * n)],
    e: [`PV of the ${n} coupons of ${F.n(c, 1)}: ${F.n(c, 1)} × [1 − ${F.n(1 + y, 3)}^{−${n}}] ÷ ${F.n(y, 3)} = ${F.n(an, 3)}.`,
      `PV of principal: 100 ÷ ${F.n(1 + y, 3)}^{${n}} = ${F.n(pr, 3)}.`,
      `Price = ${F.n(an, 3)} + ${F.n(pr, 3)} = ${F.n(p)}, ${c / 100 > y ? 'above par because the coupon rate exceeds the discount rate' : 'below par because the coupon rate is under the discount rate'}.`,
      `Calculator: N = ${n}, I/Y = ${F.n(y * 100, 1)}, PMT = ${F.n(c, 1)}, FV = 100, CPT PV.`] };
}],
['Level loan payment', (R) => {
  const L = R.int(15, 60) * 10000, yrs = R.pick([15, 20, 25, 30]), r = R.step(0.03, 0.075, 0.0025), i = r / 12, n = yrs * 12, a = L * i / (1 - Math.pow(1 + i, -n));
  return { q: `A ${yrs}-year fully amortizing mortgage of ${F.usd(L, 0)} has a ${F.pct(r)} annual rate and monthly payments. The monthly payment is closest to:`,
    a: F.usd(a), w: [F.usd(L * r / (1 - Math.pow(1 + r, -yrs)) / 12), F.usd(L / n + L * i), F.usd(L * i)],
    e: [`Use the monthly rate and the number of months: r = ${F.pct(r)} ÷ 12 = ${F.pct(i, 4)}, N = ${yrs} × 12 = ${n}.`,
      `Payment = r × PV ÷ [1 − (1 + r)^{−N}] = ${F.n(i, 6)} × ${F.n(L, 0)} ÷ [1 − ${F.n(1 + i, 6)}^{−${n}}] = ${F.usd(a)}.`,
      `Calculator: N = ${n}, I/Y = ${F.n(i * 100, 4)}, PV = ${F.n(L, 0)}, FV = 0, CPT PMT.`,
      'Working out an annual payment and dividing by 12, or paying interest only, gives the wrong figure.'] };
}],
['Constant growth value', (R) => {
  const d0 = R.step(1, 4, 0.25), g = R.step(0.02, 0.05, 0.005), r = +(g + R.step(0.03, 0.06, 0.005)).toFixed(4), d1 = d0 * (1 + g), p = d1 / (r - g);
  return { q: `A company has just paid a dividend of ${F.usd(d0)} per share. Dividends are expected to grow ${F.pct(g, 1)} a year indefinitely and investors require ${F.pct(r, 1)}. The value of a share is closest to:`,
    a: F.usd(p), w: [F.usd(d0 / (r - g)), F.usd(d1 / r), F.usd(d0 / r)],
    e: [`Next year’s dividend: D_{1} = ${F.n(d0)} × ${F.n(1 + g, 3)} = ${F.n(d1, 4)}.`,
      `P_{0} = D_{1} ÷ (r − g) = ${F.n(d1, 4)} ÷ (${F.n(r, 3)} − ${F.n(g, 3)}) = ${F.usd(p)}.`,
      `Using the dividend just paid in the numerator is the classic slip and gives ${F.usd(d0 / (r - g))}.`] };
}],
['Implied return and growth', (R) => {
  const p = R.int(20, 90), d1 = +(p * R.step(0.015, 0.05, 0.005)).toFixed(2), g = R.step(0.02, 0.06, 0.005), dy = d1 / p, r = dy + g;
  if (Math.abs(dy - g) < 0.002) return null;
  return R.bool()
    ? { q: `A share trades at ${F.usd(p)}. Next year’s dividend is expected to be ${F.usd(d1)} and investors require a return of ${F.pct(r)}. The constant dividend growth rate implied by the price is closest to:`,
        a: F.pct(g), w: [F.pct(r + dy), F.pct(dy)],
        e: ['Rearrange P_{0} = D_{1} ÷ (r − g) to g = r − D_{1} ÷ P_{0}.', `Dividend yield = ${F.n(d1)} ÷ ${F.n(p)} = ${F.pct(dy)}.`, `g = ${F.pct(r)} − ${F.pct(dy)} = ${F.pct(g)}.`] }
    : { q: `A share trades at ${F.usd(p)}. Next year’s dividend is expected to be ${F.usd(d1)} and to grow ${F.pct(g, 1)} a year indefinitely. The required return implied by the price is closest to:`,
        a: F.pct(r), w: [F.pct(dy), F.pct(g - dy), F.pct(dy * g * 100)],
        e: ['Rearrange P_{0} = D_{1} ÷ (r − g) to r = D_{1} ÷ P_{0} + g.', `Dividend yield = ${F.n(d1)} ÷ ${F.n(p)} = ${F.pct(dy)}.`, `r = ${F.pct(dy)} + ${F.pct(g, 1)} = ${F.pct(r)}: income plus growth.`] };
}],
['Implied forward rate', (R) => {
  const z1 = R.step(0.01, 0.05, 0.0025), z2 = +(z1 + R.step(-0.01, 0.015, 0.0025)).toFixed(4);
  if (z2 < 0.005 || z2 === z1) return null;
  const f = Math.pow(1 + z2, 2) / (1 + z1) - 1;
  return { q: `The one-year spot rate is ${F.pct(z1)} and the two-year spot rate is ${F.pct(z2)}, both with annual compounding. The one-year rate, one year from now, implied by these rates is closest to:`,
    a: F.pct(f), w: [F.pct((z1 + z2) / 2), F.pct(Math.pow(1 + z1, 2) / (1 + z2) - 1), F.pct(z2)],
    e: ['No arbitrage: investing for two years must equal investing for one year and rolling into the forward rate. (1 + z_{2})^{2} = (1 + z_{1})(1 + F_{1,1}).',
      `F_{1,1} = ${F.n(1 + z2, 4)}^{2} ÷ ${F.n(1 + z1, 4)} − 1 = ${F.pct(f)}.`,
      `The forward rate is ${z2 > z1 ? 'above' : 'below'} both spot rates because the curve slopes ${z2 > z1 ? 'up' : 'down'}; it is not an average of them.`] };
}],
['Forward exchange rate', (R) => {
  const s = R.step(1.05, 1.35, 0.01), rp = R.step(0.01, 0.06, 0.005), rb = R.step(0.01, 0.06, 0.005);
  if (rp === rb) return null;
  const f = s * (1 + rp) / (1 + rb);
  return { q: `The spot exchange rate is ${F.n(s, 4)} USD/EUR (US dollars per euro). One-year risk-free rates are ${F.pct(rp, 1)} in USD and ${F.pct(rb, 1)} in EUR. The no-arbitrage one-year forward rate, in USD/EUR, is closest to:`,
    a: F.n(f, 4), w: [F.n(s * (1 + rb) / (1 + rp), 4), F.n(s, 4)],
    e: ['Forward = Spot × (1 + rate of the price currency) ÷ (1 + rate of the base currency). In USD/EUR, USD is the price currency and EUR is the base.',
      `F = ${F.n(s, 4)} × ${F.n(1 + rp, 3)} ÷ ${F.n(1 + rb, 3)} = ${F.n(f, 4)}.`,
      `The ${rp > rb ? 'dollar' : 'euro'} has the higher interest rate, so it trades at a forward discount: the euro is worth ${rp > rb ? 'more' : 'fewer'} dollars forward than spot.`] };
}]] },

/* 5 */
{ t: 'Statistical Characteristics of Asset Returns', tag: 'changed',
gist: 'Before modeling returns, describe them. Where is the center, how wide is the spread, is the distribution lopsided or fat-tailed, and how do two series move together?',
pts: [
'**Center**: the mean uses every observation and is pulled by outliers; the median is robust; the mode is the most frequent value. A **trimmed** mean drops the extremes, a **winsorized** mean replaces them.',
'**Quantiles**: the position of the y-th percentile is (n + 1) × y ÷ 100. The interquartile range is Q3 − Q1.',
'**Dispersion**: range, mean absolute deviation, variance and standard deviation (a sample divides by n − 1). **Target downside deviation** counts only returns below a target. **Coefficient of variation** = standard deviation ÷ mean, risk per unit of return.',
'**Skewness**: positive skew has a long right tail and mean > median > mode. Negative skew has a long left tail (frequent small gains, a few large losses) and mean < median < mode.',
'**Kurtosis**: a normal distribution has kurtosis of 3. Excess kurtosis above zero (leptokurtic) means fatter tails and more extreme outcomes.',
'**Correlation** = covariance ÷ (s_{X} × s_{Y}), from −1 to +1. It captures only linear association, is distorted by outliers and can be spurious.'],
f: [['Sample variance', 's^{2} = Σ(X_{i} − X̄)^{2} ÷ (n − 1)'],
['Coefficient of variation', 'CV = s ÷ X̄'],
['Target downside deviation', '√[ Σ_{X ≤ B}(X_{i} − B)^{2} ÷ (n − 1) ]'],
['Correlation', 'r = Cov(X, Y) ÷ (s_{X} × s_{Y})']],
ex: ['Returns over five years are 6%, −4%, 10%, −2% and 5%. Find the target downside deviation for a target of 0%.',
'Keep only the returns below the target: −4% and −2%.',
'Square their deviations from 0%: 16 and 4, which sum to 20.',
'Divide by n − 1 using all five observations: 20 ÷ 4 = 5.',
'Take the square root: √5 = 2.24%.'],
trap: ['Zero correlation means no linear relationship. The variables can still be related in a non-linear way.',
'Investors dislike negative skew: the mean sits below the median because of rare, large losses.'],
qs: [
['Describing a return distribution', 'A return distribution has a mean of 6%, a median of 8% and excess kurtosis of 2. Compared with a normal distribution, it most likely has:', 'a long left tail and fatter tails', 'a long right tail and fatter tails', 'a long left tail and thinner tails', 'A mean below the median signals negative skew, which means a long left tail. Positive excess kurtosis means fatter tails than the normal distribution.',
  ['A long right tail is positive skew, which pulls the mean above the median. Here the mean is below it.', 'Thinner tails go with negative excess kurtosis. An excess kurtosis of 2 means fatter tails.']],
['Describing a return distribution', 'An analyst wants a measure of central tendency for hedge fund returns that keeps every observation in the sample but limits the influence of a few extreme values. The most appropriate choice is the:', 'winsorized mean', 'trimmed mean', 'arithmetic mean', 'A winsorized mean replaces extreme values with the value at a chosen percentile, so nothing is discarded. A trimmed mean throws the extremes away, and the arithmetic mean gives them full influence.',
  ['A trimmed mean removes the most extreme observations, so it does not keep every observation in the sample.', 'The arithmetic mean keeps every observation but gives extreme values their full weight.']],
['Correlation', 'Two variables have a correlation of zero. The most accurate conclusion is that they:', 'have no linear relationship', 'are independent of each other', 'have no relationship of any kind', 'Correlation measures only linear association. Variables can have zero correlation and still be strongly related in a non-linear way, so independence does not follow.',
  ['Independence is a stronger condition. Independent variables have zero correlation, but zero correlation does not prove independence.', 'A strong non-linear relationship, such as y = x², can produce a correlation of zero.']]],
st: [['Describing a return distribution', [
'The coefficient of variation expresses standard deviation per unit of mean return, so it allows comparison across assets with different average returns.',
'Target downside deviation uses only the observations that fall below the chosen target return.',
'A leptokurtic distribution produces more returns far from the mean than a normal distribution with the same variance.'], [
['In a positively skewed distribution the mean is typically below the median.', 'Positive skew pulls the mean above the median: mean > median > mode.'],
['The sample variance divides the sum of squared deviations by the number of observations.', 'The sample variance divides by n − 1. Dividing by n gives the population variance.'],
['A correlation of +1 means the two assets always have the same return.', 'It means their returns lie on a perfect upward-sloping straight line, not that the returns are equal.']]]],
gen: [
['Standard deviation', (R) => {
  const x = [0, 0, 0, 0, 0].map(() => R.int(-8, 16)), m = M.mean(x), s = M.sd(x), ss = M.sum(x.map(v => (v - m) * (v - m)));
  return { q: `A fund’s annual returns over five years were ${x.map(v => P(v, 0)).join(', ')}. Treating these as a sample, the standard deviation is closest to:`,
    a: P(s), w: [P(M.sd(x, true)), P(M.mean(x.map(v => Math.abs(v - m))))],
    e: [`Mean = ${P(m)}.`, `Squared deviations from the mean sum to ${F.n(ss)}.`,
      `Sample variance divides by n − 1 = 4: ${F.n(ss / 4)}. Standard deviation = √${F.n(ss / 4)} = ${P(s)}.`,
      `Dividing by n = 5 gives the population figure, ${P(M.sd(x, true))}. The mean absolute deviation is a different measure.`] };
}],
['Coefficient of variation', (R) => {
  const m1 = R.step(4, 12, 0.5), s1 = R.step(6, 20, 0.5), m2 = R.step(4, 12, 0.5), s2 = R.step(6, 20, 0.5), c1 = s1 / m1, c2 = s2 / m2;
  if (Math.abs(c1 - c2) < 0.1) return null;
  const lo = c1 < c2 ? 'X' : 'Y', hi = c1 < c2 ? 'Y' : 'X';
  return { q: `Fund X has a mean annual return of ${P(m1, 1)} and a standard deviation of ${P(s1, 1)}. Fund Y has a mean of ${P(m2, 1)} and a standard deviation of ${P(s2, 1)}. Based on the coefficient of variation:`,
    a: `Fund ${lo} has less risk per unit of return, with a CV of ${F.n(Math.min(c1, c2))}`,
    w: [`Fund ${hi} has less risk per unit of return, with a CV of ${F.n(Math.max(c1, c2))}`, `Fund ${lo} has less risk per unit of return, with a CV of ${F.n(1 / Math.min(c1, c2))}`],
    e: ['CV = standard deviation ÷ mean. Lower is better: less risk for each unit of return.',
      `Fund X: ${F.n(s1, 1)} ÷ ${F.n(m1, 1)} = ${F.n(c1)}. Fund Y: ${F.n(s2, 1)} ÷ ${F.n(m2, 1)} = ${F.n(c2)}.`,
      `Fund ${lo} has the lower CV. Mean ÷ standard deviation is the ratio upside down.`] };
}],
['Correlation', (R) => {
  const s1 = R.int(8, 25), s2 = R.int(8, 25), rho = R.step(-0.6, 0.9, 0.05);
  if (Math.abs(rho) < 0.1 || s1 === s2) return null;
  const cov = rho * s1 * s2;
  return { q: `Two assets have return standard deviations of ${s1}% and ${s2}%. The covariance of their returns is ${F.n(cov, 1)} (in %²). The correlation of their returns is closest to:`,
    a: F.n(rho), w: [F.n(cov / (s1 * s1)), F.n(cov / (s2 * s2)), F.n(cov / (s1 + s2) / 10)],
    e: ['Correlation = covariance ÷ (standard deviation of X × standard deviation of Y).',
      `= ${F.n(cov, 1)} ÷ (${s1} × ${s2}) = ${F.n(cov, 1)} ÷ ${s1 * s2} = ${F.n(rho)}.`,
      'Dividing by one asset’s variance instead gives a regression slope, not a correlation.'] };
}]] },

/* 6 */
{ t: 'Statistical Distributions for Financial Asset Prices and Returns', tag: 'changed',
gist: 'Probabilities turn scenarios into expected values and variances, new information updates those probabilities, and a handful of standard distributions describe how prices and returns behave.',
pts: [
'**Expected value** E(X) = ΣP(x)x. **Variance** = ΣP(x)[x − E(X)]^{2}. Covariance from a joint table weights each pair of deviations by its joint probability.',
'**Conditional expectation** E(X | S) uses the probabilities that apply once S is known. **Total probability rule**: E(X) = ΣE(X | S_{i})P(S_{i}). A probability tree lays this out.',
'**Bayes’ formula** updates a prior: P(Event | Info) = P(Info | Event) × P(Event) ÷ P(Info).',
'**Normal**: symmetric, skewness 0, kurtosis 3, fully described by mean and variance. About 68%, 90%, 95% and 99% of outcomes lie within 1, 1.65, 1.96 and 2.58 standard deviations.',
'**Lognormal**: bounded below by zero and skewed right, so it suits asset prices. Continuously compounded returns are modeled as normal.',
'**Student’s t**: symmetric with fatter tails, approaching the normal as degrees of freedom rise. **Chi-square** and **F**: non-negative and right-skewed, used in variance tests.'],
f: [['Expected value', 'E(X) = Σ P(x_{i}) × x_{i}'],
['Variance', 'σ^{2} = Σ P(x_{i}) × [x_{i} − E(X)]^{2}'],
['Total probability rule', 'E(X) = E(X | S)P(S) + E(X | S^{c})P(S^{c})'],
['Bayes’ formula', 'P(E | I) = P(I | E) × P(E) ÷ P(I)']],
ex: ['There is a 60% chance of a rate cut. With a cut, EPS is 2.50 (probability 0.75) or 2.00 (0.25). Without a cut, EPS is 2.00 or 1.60 with equal probability. What is expected EPS?',
'Conditional on a cut: 0.75 × 2.50 + 0.25 × 2.00 = 2.375.',
'Conditional on no cut: 0.50 × 2.00 + 0.50 × 1.60 = 1.80.',
'Weight by the scenario probabilities: 0.60 × 2.375 + 0.40 × 1.80 = 2.145.'],
trap: ['P(A | B) is not P(B | A). Bayes’ formula exists to convert one into the other.',
'Lognormal for prices, normal for continuously compounded returns.'],
qs: [
['Distributions and probability rules', 'An analyst needs a probability distribution for the price of a stock one year from now. The most appropriate choice is the:', 'lognormal distribution, because prices cannot fall below zero', 'normal distribution, because prices are symmetric around their mean', 'Student’s t-distribution, because prices have thin tails', 'A price cannot be negative and has unlimited upside, which matches the lognormal distribution: bounded at zero and skewed to the right. The normal distribution allows negative values, and the t-distribution has fatter, not thinner, tails.',
  ['A normal distribution extends below zero, which a price cannot do, and prices are skewed to the right, not symmetric.', 'The t-distribution has fatter tails than the normal, not thinner, and it also allows negative values.']],
['Distributions and probability rules', 'As degrees of freedom increase, Student’s t-distribution most likely:', 'converges toward the standard normal distribution', 'develops fatter tails', 'becomes more skewed to the right', 'With few degrees of freedom the t-distribution has fat tails. As the sample grows, the tails thin and the distribution approaches the standard normal. It is symmetric throughout.',
  ['The tails are fattest when degrees of freedom are few. They thin as degrees of freedom rise.', 'The t-distribution is symmetric around zero for any number of degrees of freedom.']]],
st: [['Distributions and probability rules', [
'The unconditional expected value equals the probability-weighted average of the conditional expected values.',
'Bayes’ formula converts a prior probability into a posterior probability after new information arrives.',
'A normal distribution is completely described by its mean and its variance.'], [
['The probability of A given B always equals the probability of B given A.', 'They differ unless P(A) = P(B); Bayes’ formula links the two.'],
['A lognormal distribution is symmetric around its mean.', 'It is skewed to the right and bounded below by zero.'],
['About 95% of a normal distribution lies within one standard deviation of the mean.', 'About 68% lies within one standard deviation; about 95% lies within 1.96.']]]],
gen: [
['Expected value and variance', (R) => {
  const p = R.pick([[0.2, 0.5, 0.3], [0.25, 0.5, 0.25], [0.3, 0.4, 0.3], [0.1, 0.6, 0.3]]), x = [R.int(-20, -4), R.int(4, 12), R.int(14, 30)];
  const ev = M.sum(p.map((q, i) => q * x[i])), v = M.sum(p.map((q, i) => q * (x[i] - ev) * (x[i] - ev))), sd = Math.sqrt(v);
  const stem = `An analyst assigns these one-year return scenarios to a stock:\nRecession (probability ${p[0]}): ${P(x[0], 0)}\nNormal (${p[1]}): ${P(x[1], 0)}\nBoom (${p[2]}): ${P(x[2], 0)}\n`;
  const s1 = `Expected return = ${p.map((q, i) => `${q} × ${F.n(x[i], 0)}`).join(' + ')} = ${P(ev)}.`;
  return R.bool()
    ? { q: stem + 'The expected return is closest to:', a: P(ev), w: [P(M.mean(x)), P(x[1])], e: [s1, `The simple average of the three outcomes (${P(M.mean(x))}) ignores the probabilities.`] }
    : { q: stem + 'The standard deviation of the return is closest to:', a: P(sd), w: [P(M.sd(x)), P(M.sum(p.map((q, i) => q * Math.abs(x[i] - ev))))],
        e: [s1, `Variance = ${p.map((q, i) => `${q} × (${F.n(x[i], 0)} − ${F.n(ev)})^{2}`).join(' + ')} = ${F.n(v)}.`, `Standard deviation = √${F.n(v)} = ${P(sd)}.`, 'The deviations must be squared and probability-weighted; an unweighted sample formula does not apply to a probability model.'] };
}],
['Total probability rule', (R) => {
  const p = R.step(0.2, 0.8, 0.05), a = R.step(2.4, 5, 0.1), b = R.step(1, 2.2, 0.1);
  if (Math.abs(p - 0.5) < 0.01) return null;
  const ev = p * a + (1 - p) * b;
  return { q: `An analyst assigns a probability of ${F.pct(p, 0)} to a central bank rate cut. She expects a company’s EPS to be ${F.usd(a)} if rates are cut and ${F.usd(b)} if they are not. The unconditional expected EPS is closest to:`,
    a: F.usd(ev), w: [F.usd((a + b) / 2), F.usd((1 - p) * a + p * b)],
    e: ['Total probability rule: weight each conditional expectation by the probability of its scenario.',
      `E(EPS) = ${F.n(p)} × ${F.n(a)} + ${F.n(1 - p)} × ${F.n(b)} = ${F.usd(ev)}.`,
      'A simple average would be right only if the two scenarios were equally likely.'] };
}],
['Bayes’ formula', (R) => {
  const pb = R.step(0.3, 0.7, 0.05), gb = R.step(0.6, 0.9, 0.05), gm = R.step(0.1, 0.4, 0.05), pg = gb * pb + gm * (1 - pb), post = gb * pb / pg;
  return { q: `Historically ${F.pct(pb, 0)} of the companies an analyst covers beat consensus earnings. Of those that beat, ${F.pct(gb, 0)} had issued upbeat guidance beforehand; of those that did not beat, ${F.pct(gm, 0)} had. A company has just issued upbeat guidance. The updated probability that it beats consensus is closest to:`,
    a: F.pct(post, 1), w: [F.pct(gb * pb, 1), F.pct(gb, 1), F.pct(pb, 1)],
    e: ['Bayes: P(beat | upbeat) = P(upbeat | beat) × P(beat) ÷ P(upbeat).',
      `P(upbeat) = ${F.n(gb)} × ${F.n(pb)} + ${F.n(gm)} × ${F.n(1 - pb)} = ${F.n(pg, 4)}.`,
      `P(beat | upbeat) = ${F.n(gb * pb, 4)} ÷ ${F.n(pg, 4)} = ${F.pct(post, 1)}.`,
      `The guidance is more common among companies that beat, so the probability rises above the ${F.pct(pb, 0)} prior.`] };
}],
['Normal distribution ranges', (R) => {
  const mu = R.step(4, 12, 0.5), sd = R.step(8, 22, 1), zs = [[68, 1], [90, 1.645], [95, 1.96], [99, 2.576]], k = R.int(0, 3);
  const rng = z => `${P(mu - z * sd)} to ${P(mu + z * sd)}`, others = zs.filter((_, i) => i !== k);
  return { q: `A portfolio’s annual return is normally distributed with a mean of ${P(mu, 1)} and a standard deviation of ${P(sd, 0)}. The range expected to contain about ${zs[k][0]}% of annual returns is closest to:`,
    a: rng(zs[k][1]), w: R.sample(others, 2).map(o => rng(o[1])),
    e: [`About ${zs[k][0]}% of a normal distribution lies within ${zs[k][1]} standard deviations of the mean.`,
      `${F.n(mu, 1)} ± ${zs[k][1]} × ${F.n(sd, 0)} = ${F.n(mu, 1)} ± ${F.n(zs[k][1] * sd)}, which is ${rng(zs[k][1])}.`,
      'Memorize the pairs: 68% → 1, 90% → 1.65, 95% → 1.96, 99% → 2.58.'] };
}]] },

/* 7 */
{ t: 'Estimation and Hypothesis Testing', tag: 'changed',
gist: 'A sample is all you ever get. Estimation says how far the sample mean might be from the truth. Hypothesis testing asks whether the evidence is strong enough to reject a stated claim.',
pts: [
'**Sampling**: simple random, stratified random (used in bond indexing), cluster, and the non-probability methods, convenience and judgmental. Sampling error is the statistic minus the true parameter.',
'**Central limit theorem**: for large samples (n ≥ 30) the sample mean is approximately normal with standard error σ ÷ √n, whatever the shape of the population.',
'**Confidence interval** = point estimate ± reliability factor × standard error. It widens with more confidence and narrows with a larger sample.',
'**Test steps**: state H_{0} (it contains the equals sign) and H_{a}, choose the test statistic and significance level, state the decision rule, calculate, decide.',
'**Type I error**: rejecting a true null (probability α). **Type II**: failing to reject a false null. **Power** = 1 − P(Type II). Reject when the statistic is beyond the critical value or when the p-value is below α.',
'**Which test**: a mean uses t (z if variance is known); paired data use the paired t; one variance uses chi-square; two variances use F; a correlation uses t with n − 2 degrees of freedom. **Non-parametric** tests such as Spearman rank correlation fit ranked data, outliers or failed distribution assumptions.'],
f: [['Standard error of the mean', 's_{X̄} = s ÷ √n'],
['Confidence interval', 'X̄ ± reliability factor × s ÷ √n'],
['t-statistic for a mean', 't = (X̄ − μ_{0}) ÷ (s ÷ √n), df = n − 1'],
['t-statistic for a correlation', 't = r√(n − 2) ÷ √(1 − r^{2}), df = n − 2']],
ex: ['A sample of 36 monthly returns has a mean of 1.5% and a standard deviation of 3%. Test whether the true mean is zero at the 5% level (critical t = ±2.03).',
'H_{0}: μ = 0, H_{a}: μ ≠ 0.',
'Standard error = 3 ÷ √36 = 0.5.',
't = (1.5 − 0) ÷ 0.5 = 3.0.',
'3.0 is beyond 2.03, so reject the null: the mean return is significantly different from zero.'],
trap: ['“Fail to reject” is not “accept”. The evidence was simply not strong enough.',
'A lower significance level cuts Type I risk but raises Type II risk unless the sample grows.'],
qs: [
['Estimation and testing concepts', 'A researcher lowers the significance level of a test from 5% to 1% without changing the sample. The most likely effect is that the probability of a:', 'Type II error increases', 'Type I error increases', 'Type II error decreases', 'A stricter significance level makes it harder to reject the null, which lowers the chance of rejecting a true null (Type I) but raises the chance of failing to reject a false one (Type II). Power falls.',
  ['The significance level is the probability of a Type I error, so cutting it from 5% to 1% lowers that probability.', 'Lowering the chance of a Type II error at the same time would need a larger sample. A stricter test alone makes it more likely.']],
['Estimation and testing concepts', 'A test of whether a fund’s mean excess return is zero produces a p-value of 0.03. At a 5% significance level the analyst should:', 'reject the null hypothesis', 'fail to reject the null hypothesis', 'conclude that the test has no power', 'The p-value is the smallest significance level at which the null can be rejected. Because 0.03 is below 0.05, the null is rejected at the 5% level. It would not be rejected at 1%.',
  ['Failing to reject would be right only if the p-value were above the 5% significance level.', 'Power is the probability of rejecting a false null. A p-value does not measure it, and this test did reject.']],
['Estimation and testing concepts', 'An analyst wants to test whether the variance of a fund’s returns differs between two independent, normally distributed sub-periods. The appropriate test statistic follows:', 'an F-distribution', 'a chi-square distribution', 'a Student’s t-distribution', 'Comparing two variances uses the ratio of the sample variances, which follows an F-distribution. Chi-square tests a single variance against a stated value, and t-tests concern means.',
  ['The chi-square test compares one variance with a hypothesized value, not two sample variances with each other.', 'The t-distribution is used for tests about means and single coefficients, not for variances.']]],
st: [['Estimation and testing concepts', [
'Stratified random sampling divides the population into subgroups and samples from each in proportion to its size.',
'Holding everything else constant, a larger sample produces a narrower confidence interval.',
'The central limit theorem lets the sample mean be treated as approximately normal for large samples even when the population is not normal.'], [
['A 99% confidence interval is narrower than a 95% confidence interval built from the same sample.', 'More confidence needs a larger reliability factor and so a wider interval.'],
['The power of a test is the probability of rejecting a true null hypothesis.', 'That is a Type I error. Power is the probability of correctly rejecting a false null.'],
['Non-parametric tests are preferred whenever the sample is large and normally distributed.', 'That is where parametric tests work best. Non-parametric tests are for ranked data, outliers or failed distribution assumptions.']]]],
gen: [
['Standard error and confidence intervals', (R) => {
  const n = R.pick([36, 49, 64, 100, 144]), m = R.step(0.4, 1.6, 0.1), s = R.step(2, 6, 0.5), z = R.pick([[90, 1.645], [95, 1.96], [99, 2.576]]), se = s / Math.sqrt(n);
  const rng = h => `${P(m - h)} to ${P(m + h)}`;
  return { q: `A sample of ${n} monthly returns has a mean of ${P(m, 1)} and a standard deviation of ${P(s, 1)}. Using a reliability factor of ${z[1]}, the ${z[0]}% confidence interval for the population mean is closest to:`,
    a: rng(z[1] * se), w: [rng(z[1] * s), rng(se)],
    e: [`Standard error = s ÷ √n = ${F.n(s, 1)} ÷ ${Math.sqrt(n)} = ${F.n(se, 4)}.`,
      `Margin = ${z[1]} × ${F.n(se, 4)} = ${F.n(z[1] * se, 4)}.`,
      `Interval = ${F.n(m, 1)} ± ${F.n(z[1] * se, 4)}, which is ${rng(z[1] * se)}.`,
      'Using the standard deviation instead of the standard error gives a range for single observations, not for the mean.'] };
}],
['Hypothesis test for a mean', (R) => {
  const tab = { 16: 2.131, 25: 2.064, 36: 2.030, 49: 2.011, 64: 1.998 }, n = R.pick([16, 25, 36, 49, 64]), xb = R.step(0.5, 2.5, 0.1), s = R.step(2, 6, 0.5);
  const se = s / Math.sqrt(n), t = xb / se, c = tab[n];
  if (Math.abs(t - c) < 0.2) return null;
  const dec = x => x ? 'reject the null hypothesis' : 'fail to reject the null hypothesis';
  return { q: `A sample of ${n} monthly excess returns has a mean of ${P(xb, 1)} and a standard deviation of ${P(s, 1)}. The analyst tests H_{0}: mean = 0 against a two-sided alternative at the 5% level; the critical values are ±${F.n(c, 3)}. The test statistic and decision are:`,
    a: `t = ${F.n(t)}; ${dec(t > c)}`, w: [`t = ${F.n(t)}; ${dec(!(t > c))}`, `t = ${F.n(xb / s)}; ${dec(false)}`],
    e: [`Standard error = ${F.n(s, 1)} ÷ √${n} = ${F.n(se, 4)}.`,
      `t = (${F.n(xb, 1)} − 0) ÷ ${F.n(se, 4)} = ${F.n(t)}.`,
      `${F.n(t)} is ${t > c ? 'beyond' : 'inside'} the critical value of ${F.n(c, 3)}, so ${dec(t > c)}.`,
      'Dividing by the standard deviation instead of the standard error understates the statistic.'] };
}],
['Test of a correlation', (R) => {
  const n = R.pick([12, 18, 27, 38, 52]), r = R.step(0.15, 0.6, 0.05), t = r * Math.sqrt(n - 2) / Math.sqrt(1 - r * r);
  return { q: `The sample correlation between two return series is ${F.n(r)}, based on ${n} paired observations. The t-statistic for testing whether the population correlation is zero is closest to:`,
    a: F.n(t), w: [F.n(r / Math.sqrt(1 - r * r)), F.n(r * (n - 2))],
    e: ['t = r√(n − 2) ÷ √(1 − r²), with n − 2 degrees of freedom.',
      `Numerator: ${F.n(r)} × √${n - 2} = ${F.n(r * Math.sqrt(n - 2), 4)}. Denominator: √(1 − ${F.n(r * r, 4)}) = ${F.n(Math.sqrt(1 - r * r), 4)}.`,
      `t = ${F.n(t)}. The same correlation becomes more significant as the sample grows.`] };
}]] },

/* 8 */
{ t: 'The Return and Risk of a Financial Portfolio', tag: 'changed',
gist: 'Combining assets is not averaging their risks. Portfolio return is a weighted average, but portfolio risk depends on how the pieces move together. Diversification, the efficient frontier and the capital market line all follow from that.',
pts: [
'Portfolio expected return is the weighted average of the holdings’ expected returns. Portfolio variance also needs every pairwise covariance, where Cov = ρσ_{1}σ_{2}.',
'When correlation is below +1, portfolio standard deviation is less than the weighted average of the holdings’ standard deviations. The lower the correlation, the larger the benefit.',
'The **minimum-variance frontier** has the lowest risk for each return. Its leftmost point is the **global minimum-variance portfolio**; the part above it is the **efficient frontier**.',
'**Utility** U = E(R) − ½Aσ^{2}. A risk-averse investor has A > 0 and upward-sloping indifference curves, steeper when risk aversion is higher.',
'Adding a risk-free asset gives a straight **capital allocation line**. The best one is tangent to the efficient frontier. With identical expectations the tangency portfolio is the **market portfolio** and the line is the **capital market line**.',
'Every investor holds the same risky portfolio and differs only in the split between it and the risk-free asset. More risk-averse investors hold more of the risk-free asset.'],
f: [['Portfolio expected return', 'E(R_{p}) = Σ w_{i}E(R_{i})'],
['Two-asset variance', 'σ_{p}^{2} = w_{1}^{2}σ_{1}^{2} + w_{2}^{2}σ_{2}^{2} + 2w_{1}w_{2}ρσ_{1}σ_{2}'],
['Utility', 'U = E(R) − ½Aσ^{2} (returns as decimals)'],
['Capital market line', 'E(R_{p}) = R_{f} + [(E(R_{m}) − R_{f}) ÷ σ_{m}] × σ_{p}']],
ex: ['A portfolio is 60% in a stock fund (σ = 20%) and 40% in a bond fund (σ = 8%). Their correlation is 0.2. Find the portfolio standard deviation.',
'Stock term: 0.6^{2} × 20^{2} = 144.',
'Bond term: 0.4^{2} × 8^{2} = 10.24.',
'Covariance term: 2 × 0.6 × 0.4 × 0.2 × 20 × 8 = 15.36.',
'Variance = 144 + 10.24 + 15.36 = 169.6, so σ = √169.6 = 13.02%.',
'The weighted average of the two standard deviations is 15.2%. Diversification removed about 2.2 points of risk.'],
trap: ['Portfolio standard deviation equals the weighted average only when correlation is exactly +1.',
'The capital market line uses total risk (σ) and holds only for efficient portfolios. The security market line uses beta and holds for any asset.'],
qs: [
['Diversification', 'Two risky assets have the same expected return and the same standard deviation. An equal-weighted combination has a lower standard deviation than either asset unless their correlation is:', '+1', '0', '−1', 'With correlation of +1 the assets move in lockstep and portfolio risk is just the weighted average. Any lower correlation, including zero, reduces portfolio risk, and −1 can remove it entirely.',
  ['With zero correlation the covariance term disappears and portfolio standard deviation falls below that of either asset.', 'A correlation of −1 gives the largest reduction: an equal-weighted mix of these two assets would have no risk at all.']],
['Capital market line', 'Two investors with the same expectations face the same capital allocation line. The more risk-averse investor will most likely hold:', 'a larger share of her wealth in the risk-free asset', 'a different mix of risky assets within the risky portfolio', 'a portfolio that lies above the capital allocation line', 'Both hold the same optimal risky portfolio. Risk aversion changes only the split between that portfolio and the risk-free asset. Nothing is attainable above the line.',
  ['With the same expectations both investors hold the same optimal risky portfolio. Risk aversion does not change what is in it.', 'Points above the capital allocation line are not attainable by any investor.']]],
st: [['Portfolio risk concepts', [
'The expected return of a portfolio is the weighted average of the expected returns of its holdings.',
'The global minimum-variance portfolio is the leftmost point of the minimum-variance frontier.',
'A steeper indifference curve belongs to an investor who demands more extra return for each unit of added risk.'], [
['Portfolio standard deviation always equals the weighted average of the holdings’ standard deviations.', 'That holds only when correlation is +1; otherwise portfolio risk is lower.'],
['Every portfolio on the minimum-variance frontier is efficient.', 'Only portfolios at or above the global minimum-variance portfolio are efficient; the lower half is dominated.'],
['On the capital market line, risk is measured by beta.', 'The capital market line uses total risk, standard deviation. The security market line uses beta.']]]],
gen: [
['Diversification', (R) => {
  const w1 = R.step(0.3, 0.7, 0.1), w2 = +(1 - w1).toFixed(1), s1 = R.step(12, 30, 2), s2 = R.step(6, 18, 2), rho = R.step(-0.4, 0.8, 0.1);
  if (Math.abs(rho) < 0.05) return null;
  const t1 = w1 * w1 * s1 * s1, t2 = w2 * w2 * s2 * s2, t3 = 2 * w1 * w2 * rho * s1 * s2, sd = Math.sqrt(t1 + t2 + t3);
  return { q: `A portfolio holds ${F.pct(w1, 0)} in Asset A (standard deviation ${s1}%) and ${F.pct(w2, 0)} in Asset B (standard deviation ${s2}%). The correlation of their returns is ${F.n(rho, 1)}. The portfolio’s standard deviation is closest to:`,
    a: P(sd), w: [P(w1 * s1 + w2 * s2), P(Math.sqrt(t1 + t2)), P(Math.sqrt(w1 * s1 * s1 + w2 * s2 * s2))],
    e: [`First term: ${F.n(w1, 1)}^{2} × ${s1}^{2} = ${F.n(t1)}. Second term: ${F.n(w2, 1)}^{2} × ${s2}^{2} = ${F.n(t2)}.`,
      `Covariance term: 2 × ${F.n(w1, 1)} × ${F.n(w2, 1)} × ${F.n(rho, 1)} × ${s1} × ${s2} = ${F.n(t3)}.`,
      `Variance = ${F.n(t1 + t2 + t3)}, so standard deviation = ${P(sd)}.`,
      `The weighted average of the two standard deviations, ${P(w1 * s1 + w2 * s2)}, would be right only with a correlation of +1.`] };
}],
['Utility and risk aversion', (R) => {
  const A = R.int(2, 6), pf = [[R.step(6, 9, 0.5), R.int(8, 12)], [R.step(9, 12, 0.5), R.int(14, 20)], [R.step(12, 16, 0.5), R.int(22, 30)]];
  const U = pf.map(x => x[0] / 100 - 0.5 * A * Math.pow(x[1] / 100, 2)), b = U.indexOf(Math.max(...U)), sorted = U.slice().sort((x, y) => y - x);
  if (sorted[0] - sorted[1] < 0.003) return null;
  return { q: `An investor with a risk aversion coefficient of ${A} ranks portfolios with U = E(R) − ½Aσ^{2}.\nPortfolio 1: expected return ${P(pf[0][0], 1)}, standard deviation ${pf[0][1]}%\nPortfolio 2: expected return ${P(pf[1][0], 1)}, standard deviation ${pf[1][1]}%\nPortfolio 3: expected return ${P(pf[2][0], 1)}, standard deviation ${pf[2][1]}%\nThe portfolio with the highest utility is:`,
    a: `Portfolio ${b + 1}`, w: [0, 1, 2].filter(i => i !== b).map(i => `Portfolio ${i + 1}`),
    e: pf.map((x, i) => `Portfolio ${i + 1}: ${F.n(x[0] / 100, 3)} − 0.5 × ${A} × ${F.n(x[1] / 100, 2)}^{2} = ${F.n(U[i], 4)}.`).concat([`Portfolio ${b + 1} has the highest utility. Use decimals for both return and standard deviation, and remember that a higher A penalizes risk more heavily.`]) };
}],
['Capital market line', (R) => {
  const rf = R.step(1, 4, 0.5), rm = rf + R.step(4, 8, 0.5), sm = R.int(14, 22), sp = R.step(6, 30, 2);
  if (sp === sm) return null;
  const sl = (rm - rf) / sm, e = rf + sl * sp;
  return { q: `The risk-free rate is ${P(rf, 1)}. The market portfolio has an expected return of ${P(rm, 1)} and a standard deviation of ${sm}%. An efficient portfolio on the capital market line with a standard deviation of ${sp}% has an expected return closest to:`,
    a: P(e), w: [P(rm / sm * sp), P(sl * sp), P(rf + rm / sm * sp)],
    e: [`Slope of the line = market Sharpe ratio = (${F.n(rm, 1)} − ${F.n(rf, 1)}) ÷ ${sm} = ${F.n(sl, 4)}.`,
      `E(R_{p}) = ${F.n(rf, 1)} + ${F.n(sl, 4)} × ${sp} = ${P(e)}.`,
      sp > sm ? 'Risk above the market’s means the investor borrows at the risk-free rate and holds more than 100% in the market portfolio.' : 'Risk below the market’s means part of the money is lent at the risk-free rate.'] };
}]] },

/* 9 */
{ t: 'Simulation of Financial Asset Prices and Returns', tag: 'changed',
gist: 'When no formula gives the answer, simulate. Replay history, resample your own data, or draw thousands of random scenarios from assumed distributions, then read the answer off the distribution of results.',
pts: [
'**Historical simulation** reuses actual past changes in risk factors. It assumes no distribution, but it can only reproduce what happened in the sample window.',
'**Bootstrap** draws many resamples, with replacement, from the observed sample (each the same size as the original) to estimate the sampling distribution of a statistic, such as its standard error.',
'**Monte Carlo**: specify the model and the probability distributions of the risk factors, draw random values, compute the outcome, repeat thousands of times, then summarize. It handles complex and path-dependent payoffs and “what if” questions.',
'Monte Carlo is only as good as its model and distribution assumptions. It gives statistical estimates, not exact answers, and no insight into cause and effect.',
'Prices are modeled through continuously compounded returns: if those returns are normal, prices are lognormal. With independent returns, variance grows with time and volatility with the square root of time.'],
f: [['Price from a continuously compounded return', 'P_{T} = P_{0} × e^{r}'],
['Equivalent holding period return', 'HPR = e^{r} − 1'],
['Scaling volatility', 'σ_{annual} = σ_{period} × √(periods per year)']],
trap: ['Bootstrap resamples the data you observed. Monte Carlo draws from a distribution you assumed.',
'Volatility scales with the square root of time, not with time.'],
qs: [
['Simulation methods', 'A risk manager wants to estimate potential losses on an option portfolio under market conditions that do not appear in the available data. The most appropriate technique is:', 'Monte Carlo simulation', 'historical simulation', 'bootstrap resampling', 'Historical simulation and bootstrapping can only reuse observations that exist in the sample. Monte Carlo draws from distributions the analyst specifies, so it can generate conditions that history never produced.',
  ['Historical simulation replays past observations, so it cannot produce conditions the data do not contain.', 'Bootstrap resampling draws repeatedly from the existing sample, so it too is limited to what has been observed.']],
['Simulation methods', 'In bootstrap resampling, each resample is most accurately described as drawn:', 'with replacement from the original sample, with the same number of observations', 'without replacement from the original sample, with half the observations', 'from a normal distribution fitted to the original sample', 'Bootstrap treats the observed sample as the population and repeatedly draws samples of the same size with replacement. Fitting a distribution and drawing from it would be a Monte Carlo approach.',
  ['Drawing without replacement would stop an observation appearing twice, and a bootstrap resample keeps the original sample size.', 'Drawing from a fitted distribution is a Monte Carlo approach. Bootstrap assumes no distribution.']]],
st: [['Simulation methods', [
'Historical simulation makes no assumption about the shape of the return distribution.',
'Monte Carlo simulation requires the analyst to specify probability distributions for the risk factors.',
'If continuously compounded returns are normally distributed, the future asset price is lognormally distributed.'], [
['Monte Carlo simulation gives an exact analytical value for a security.', 'It gives a statistical estimate whose precision depends on the number of trials and on the model assumptions.'],
['Bootstrap resampling draws observations without replacement, so no observation can repeat.', 'Bootstrap draws with replacement, so the same observation can appear more than once in a resample.'],
['Historical simulation can readily produce outcomes more extreme than anything in the data sample.', 'It can only replay what occurred in the sample period.']]]],
gen: [
['Continuous compounding in simulation', (R) => {
  const r = R.step(0.06, 0.2, 0.01), h = Math.exp(r) - 1;
  return { q: `A Monte Carlo model draws a continuously compounded annual return of ${F.pct(r, 0)} for a stock. The equivalent holding period return for the year is closest to:`,
    a: F.pct(h), w: [F.pct(Math.log(1 + r)), F.pct(r)],
    e: ['A continuously compounded return r turns into a price relative of e^{r}.',
      `HPR = e^{${F.n(r)}} − 1 = ${F.n(Math.exp(r), 4)} − 1 = ${F.pct(h)}.`,
      `Taking ln(1 + ${F.n(r)}) = ${F.pct(Math.log(1 + r))} runs the conversion in the wrong direction.`] };
}],
['Scaling volatility', (R) => {
  const k = R.pick([['monthly', 12, 'months'], ['weekly', 52, 'weeks'], ['daily', 250, 'trading days']]), s = k[1] === 250 ? R.step(0.8, 2, 0.1) : k[1] === 52 ? R.step(1.5, 4, 0.25) : R.step(3, 8, 0.5), a = s * Math.sqrt(k[1]);
  return { q: `A simulation assumes that ${k[0]} continuously compounded returns are independent, with a standard deviation of ${P(s)}. Using ${k[1]} ${k[2]} a year, the annualized standard deviation is closest to:`,
    a: P(a), w: [P(s * k[1]), P(s)],
    e: ['With independent returns, variance adds up across periods, so standard deviation grows with the square root of time.',
      `Annualized σ = ${F.n(s)} × √${k[1]} = ${F.n(s)} × ${F.n(Math.sqrt(k[1]), 3)} = ${P(a)}.`,
      `Multiplying by ${k[1]} would be right for variance or for the mean return, not for standard deviation.`] };
}]] },

/* 10 */
{ t: 'Applications of Simple Linear Regression in Finance', tag: 'changed',
gist: 'Regression draws the best straight line through paired data. How much does Y move when X moves, how much of Y’s variation does that explain, and how sure can we be? Its best-known use in finance is estimating beta.',
pts: [
'Y = b_{0} + b_{1}X + ε. Least squares minimizes the sum of squared residuals. Slope b_{1} = Cov(X, Y) ÷ Var(X); intercept b_{0} = Ȳ − b_{1}X̄, so the line passes through the two means.',
'**Assumptions**: a linear relationship, errors with constant variance (homoskedasticity), independent errors, normally distributed errors. Residual plots reveal violations.',
'**ANOVA**: total variation SST = SSR (explained) + SSE (unexplained). R^{2} = SSR ÷ SST. Standard error of the estimate = √[SSE ÷ (n − 2)]. F = SSR ÷ [SSE ÷ (n − 2)].',
'**Slope test**: t = (estimate − hypothesized value) ÷ standard error, with n − 2 degrees of freedom. **Prediction**: Ŷ = b_{0} + b_{1}X_{f}, with a wider interval the further X_{f} lies from X̄.',
'**Functional forms**: log-lin (ln Y on X: slope is the relative change in Y per unit of X), lin-log, and log-log (slope is an elasticity).',
'**CAPM estimates**: regress a stock’s excess return on the market’s excess return. The slope is **beta** and the intercept is **alpha**.'],
f: [['Slope', 'b_{1} = Cov(X, Y) ÷ Var(X)'],
['Intercept', 'b_{0} = Ȳ − b_{1}X̄'],
['Coefficient of determination', 'R^{2} = SSR ÷ SST = 1 − SSE ÷ SST'],
['Standard error of the estimate', 'SEE = √[SSE ÷ (n − 2)]'],
['F-statistic', 'F = MSR ÷ MSE = (SSR ÷ 1) ÷ [SSE ÷ (n − 2)]']],
ex: ['A regression on 32 observations has SSR = 180 and SSE = 120. Find R², the standard error of the estimate and the F-statistic.',
'SST = 180 + 120 = 300.',
'R² = 180 ÷ 300 = 0.60: the regression explains 60% of the variation in Y.',
'MSE = 120 ÷ (32 − 2) = 4, so SEE = √4 = 2.0.',
'F = MSR ÷ MSE = 180 ÷ 4 = 45.'],
trap: ['R² measures fit. It does not show that X causes Y or that the slope is large.',
'SEE and the F-statistic use n − 2 degrees of freedom, not n.'],
qs: [
['Regression concepts', 'A plot of regression residuals against the independent variable fans out as X increases. This pattern most likely indicates a violation of:', 'homoskedasticity', 'linearity', 'normality of the residuals', 'A fan shape means the variance of the residuals changes with X, which is heteroskedasticity. A curved pattern would suggest non-linearity.',
  ['A violation of linearity shows as a curved pattern in the residuals, not as a spread that widens.', 'Normality concerns the shape of the residuals’ distribution. It is checked with a histogram or a normal probability plot, not by a fan shape.']],
['Regression concepts', 'An analyst regresses the natural log of a company’s sales on time in years and estimates a slope of 0.08. The slope is best interpreted as sales growing by about:', '8% per year', '0.08 currency units per year', '8% for every 1% increase in time', 'In a log-lin model the slope is the relative change in Y for a one-unit change in X, so sales grow roughly 8% a year. A percentage response to a percentage change would need a log-log model.',
  ['A change in currency units per year is the slope of a model in which sales are not logged.', 'A percentage response to a percentage change is an elasticity, which is the slope of a log-log model.']],
['Beta from a regression', 'In a regression of a stock’s excess returns on the market’s excess returns, the slope coefficient is best interpreted as the stock’s:', 'beta', 'alpha', 'total risk', 'The slope measures how much the stock’s excess return moves for each 1% move in the market’s excess return, which is beta. The intercept is alpha, and total risk is the standard deviation of returns.',
  ['Alpha is the intercept of this regression: the excess return when the market’s excess return is zero.', 'Total risk is the standard deviation of the stock’s returns. The slope captures only the market-related part.']]],
st: [['Regression concepts', [
'In a simple linear regression, the coefficient of determination equals the squared correlation between X and Y.',
'The fitted regression line always passes through the point defined by the means of X and Y.',
'A prediction interval is wider when the forecast value of X is far from the sample mean of X.'], [
['The total sum of squares equals the regression sum of squares minus the sum of squared errors.', 'SST = SSR + SSE: total variation is the explained part plus the unexplained part.'],
['A high R² proves that changes in X cause changes in Y.', 'R² measures how well the line fits. It says nothing about causation.'],
['The standard error of the estimate rises as the regression fits the data more closely.', 'A closer fit means smaller residuals and therefore a lower standard error of the estimate.']]]],
gen: [
['Beta from a regression', (R) => {
  const cov = R.step(20, 90, 5), vx = R.step(40, 120, 10), mx = R.step(0.5, 2, 0.1), my = R.step(0.5, 2.5, 0.1);
  if (cov === vx) return null;
  const b1 = cov / vx, b0 = my - b1 * mx;
  return { q: `An analyst regresses a stock’s monthly excess returns (Y) on the market’s excess returns (X). Cov(X, Y) = ${F.n(cov, 0)}, Var(X) = ${F.n(vx, 0)}, mean of X = ${P(mx, 1)}, mean of Y = ${P(my, 1)}. The estimated slope and intercept are closest to:`,
    a: `slope ${F.n(b1)}, intercept ${P(b0)}`, w: [`slope ${F.n(vx / cov)}, intercept ${P(my - vx / cov * mx)}`, `slope ${F.n(b1)}, intercept ${P(mx - b1 * my)}`],
    e: [`Slope = Cov(X, Y) ÷ Var(X) = ${F.n(cov, 0)} ÷ ${F.n(vx, 0)} = ${F.n(b1)}. This is the stock’s beta.`,
      `Intercept = Ȳ − slope × X̄ = ${F.n(my, 1)} − ${F.n(b1)} × ${F.n(mx, 1)} = ${P(b0)}. This is the stock’s alpha.`,
      'Dividing the variance by the covariance turns the slope upside down.'] };
}],
['Regression statistics', (R) => {
  const n = R.pick([22, 32, 42, 62]), sst = R.int(20, 60) * 10, ssr = Math.round(sst * R.step(0.2, 0.8, 0.05)), sse = sst - ssr, mse = sse / (n - 2), k = R.int(0, 2);
  const base = `A simple linear regression on ${n} observations reports a regression sum of squares of ${ssr} and a sum of squared errors of ${sse}. `;
  const steps = [`SST = ${ssr} + ${sse} = ${sst}, so R² = ${ssr} ÷ ${sst} = ${F.n(ssr / sst, 3)}.`, `MSE = ${sse} ÷ (${n} − 2) = ${F.n(mse, 3)}, so SEE = √${F.n(mse, 3)} = ${F.n(Math.sqrt(mse), 3)}.`, `F = MSR ÷ MSE = ${ssr} ÷ ${F.n(mse, 3)} = ${F.n(ssr / mse)}.`];
  return [
    { q: base + 'The coefficient of determination is closest to:', a: F.n(ssr / sst, 3), w: [F.n(sse / sst, 3), F.n(Math.sqrt(ssr / sst), 3)], e: steps },
    { q: base + 'The standard error of the estimate is closest to:', a: F.n(Math.sqrt(mse), 3), w: [F.n(mse, 3), F.n(Math.sqrt(ssr / (n - 2)), 3)], e: steps },
    { q: base + 'The F-statistic is closest to:', a: F.n(ssr / mse), w: [F.n(ssr / sse), F.n(ssr / (sst / (n - 1)))], e: steps }][k];
}],
['Prediction and slope tests', (R) => {
  const b0 = R.step(-1, 2, 0.25), b1 = R.step(0.6, 1.8, 0.1), x = R.step(-4, 6, 0.5);
  if (x === 0 || b0 === 0) return null;
  return { q: `A regression of a fund’s monthly return on its benchmark’s monthly return gives an intercept of ${P(b0)} and a slope of ${F.n(b1, 1)}. If the benchmark returns ${P(x, 1)} next month, the predicted fund return is closest to:`,
    a: P(b0 + b1 * x), w: [P(b1 * x), P((b0 + b1) * x), P(b0 * x + b1)],
    e: ['Predicted Y = intercept + slope × forecast X.', `= ${F.n(b0)} + ${F.n(b1, 1)} × ${F.n(x, 1)} = ${P(b0 + b1 * x)}.`, 'Leaving out the intercept gives only the part of the return explained by the benchmark.'] };
}],
['Prediction and slope tests', (R) => {
  const b = R.step(0.5, 1.6, 0.05), se = R.step(0.1, 0.45, 0.05), h0 = R.pick([0, 1]), t = (b - h0) / se;
  if (Math.abs(t) < 0.3) return null;
  return { q: `A regression slope is estimated at ${F.n(b)} with a standard error of ${F.n(se)}. To test the null hypothesis that the true slope equals ${h0}, the t-statistic is closest to:`,
    a: F.n(t), w: [F.n(b / se), F.n((b - h0) * se), F.n(se / (b - h0))],
    e: ['t = (estimated slope − hypothesized slope) ÷ standard error of the slope.', `= (${F.n(b)} − ${h0}) ÷ ${F.n(se)} = ${F.n(t)}.`, 'Compare it with the critical t-value for n − 2 degrees of freedom. Testing against 1 asks whether the stock’s beta differs from the market’s.'] };
}]] },

/* 11 */
{ t: 'Introduction to Financial Data Science', tag: 'new',
gist: 'Finance now runs on data too big and too messy for a spreadsheet. Know the vocabulary: what makes data “big”, how machines learn from it, what large language models do, and where each can help or mislead an investor.',
pts: [
'**Big data** is defined by volume, velocity and variety (structured, semi-structured, unstructured), with veracity as a fourth concern. **Alternative data** comes from individuals (social posts, reviews, searches), business processes (card transactions, point-of-sale records) and sensors (satellites, geolocation, connected devices).',
'**Machine learning** finds patterns without explicit rules. **Supervised** learning uses labeled data to predict a target. **Unsupervised** learning has no labels and looks for structure, such as clusters. **Deep learning** uses neural networks with many hidden layers.',
'**Overfitting**: the model learns noise, so it looks excellent in-sample and fails out of sample. Guard against it with separate training, validation and test data. **Underfitting**: the model is too simple to capture the pattern.',
'**Natural language processing** turns text and speech into signals, for example sentiment from filings, earnings calls and news.',
'**Large language models** are generative AI trained on vast text to predict the next token. They summarize, draft and write code well. Their risks are fabricated statements, bias, opacity and the leaking of confidential inputs.',
'Applications include robo-advice, algorithmic trading, risk and fraud monitoring, and research automation. Human judgment still has to check the data and the output.'],
trap: ['More data is not automatically better data. Biased or dirty inputs produce confident wrong answers.',
'Supervised learning needs a labeled outcome. Clustering has none.'],
qs: [
['Data science concepts', 'A model is trained on ten years of loans, each tagged as repaid or defaulted, to predict whether new applicants will default. This is best described as:', 'supervised learning', 'unsupervised learning', 'reinforcement learning', 'The training data carries a label (repaid or defaulted) and the model learns to predict that label for new cases. Unsupervised learning has no labels, and reinforcement learning learns from rewards for actions.',
  ['Unsupervised learning works on data with no labels and looks for structure, such as clusters.', 'Reinforcement learning has an agent learn from rewards by trial and error, with no labeled outcomes to learn from.']],
['Data science concepts', 'A stock-selection model explains 95% of the variation in returns in its training data but does no better than chance on new data. The most likely problem is:', 'overfitting', 'underfitting', 'too little model complexity', 'Excellent in-sample fit with poor out-of-sample results is the signature of overfitting: the model has learned noise specific to the training data. Underfitting would show poor results on the training data as well.',
  ['An underfitted model is too simple and would fit the training data poorly as well.', 'Too little complexity causes underfitting. A 95% fit in training that fails on new data points to too much complexity.']],
['Data science concepts', 'Satellite images of retailers’ parking lots, used to forecast quarterly sales, are best classified as alternative data generated by:', 'sensors', 'individuals', 'business processes', 'Satellites, geolocation devices and connected equipment are sensor sources. Data from individuals includes social media and reviews; business-process data includes transaction records.',
  ['Data generated by individuals includes social media posts, reviews and web searches, not images taken by satellites.', 'Business-process data comes from company records such as transactions and point-of-sale systems.']],
['Data science concepts', 'An analyst asks a large language model to summarize a 200-page filing. The risk most specific to this tool that she should check for is:', 'fluent statements that do not appear in the source document', 'an inability to process unstructured text', 'output that is limited to numerical tables', 'Language models are built for unstructured text and produce prose, so the other two are not real limits. Their characteristic failure is generating plausible content that is not supported by the source, so the summary must be checked against the filing.',
  ['Processing unstructured text is what large language models are built to do.', 'These models produce prose as readily as tables, so this is not a limit of the tool.']]],
st: [['Data science concepts', [
'Unstructured data, such as text, audio and images, does not fit neatly into rows and columns.',
'Unsupervised learning looks for structure in data that has no labeled target variable.',
'Deep learning uses neural networks with many hidden layers.'], [
['Velocity refers to the range of formats in which data arrives.', 'That is variety. Velocity is the speed at which data is generated and must be processed.'],
['An overfitted model performs poorly on training data but well on new data.', 'It is the reverse: excellent on training data and poor out of sample.'],
['Because large language models are trained on vast amounts of text, their output can be relied on without verification.', 'They can produce fluent but false statements, so output must be checked against sources.']]]] }

] });
})();
