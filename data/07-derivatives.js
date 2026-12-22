/* Topic 7 — Derivatives and Risk Management (called Derivatives until 2026; 6–9% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';
const N = x => F.n(x, 0), pw = Math.pow, U = (x, d) => F.usd(x, d);

CFA.add({ id: 'dr', name: 'Derivatives and Risk Management', short: 'Deriv', w: [6, 9], s: 2,
note: 'Renamed from Derivatives for 2027. The ten modules are unchanged.',
mods: [

/* 1 */
{ t: 'Derivative Instrument and Derivative Market Features',
gist: 'A derivative is a contract whose value comes from something else. Start with what it refers to, whether it creates an obligation or a right, and where it trades.',
pts: [
'A **derivative** derives its value from an **underlying**: a share or index, a bond or interest rate, a currency, a commodity, credit, or something else such as weather.',
'Every contract specifies the underlying, the size, the price and the maturity.',
'**Forward commitments** (forwards, futures, swaps) oblige both sides to trade. **Contingent claims** (options) give one side a right.',
'**Exchange-traded** derivatives are standardized, margined, liquid and transparent, and a clearinghouse stands between buyer and seller.',
'**Over-the-counter** derivatives are customized contracts with dealers. They are less transparent and carry counterparty risk.',
'**Central clearing** now applies to many swaps: a central counterparty steps between the two sides, which cuts bilateral credit risk but concentrates risk in the clearer.'],
trap: ['Standardization is what makes exchange trading liquid; customization is the selling point of the dealer market.', 'Central clearing reduces counterparty risk between the two firms. It does not remove risk from the system.'],
qs: [
['Derivative market features', 'Compared with exchange-traded derivatives, over-the-counter derivatives are most likely:', 'more customized and subject to more counterparty risk', 'more standardized and more transparent', 'more liquid and always backed by a clearinghouse', 'Dealer-market contracts are tailored to the user’s needs and are private agreements, so each side depends on the other’s ability to perform.',
  ['Standard terms and publicly quoted prices describe exchange-traded contracts.', 'Tailored contracts are harder to trade out of, and many over-the-counter contracts are not centrally cleared.']],
['Derivative market features', 'When a central counterparty clears a swap, it most directly:', 'becomes the counterparty to each side, replacing their exposure to one another', 'guarantees that both sides will make a profit', 'removes the need for either side to post collateral', 'Through novation the clearer becomes buyer to the seller and seller to the buyer. Each side then faces the clearer and posts margin to it.',
  ['One side’s gain on a derivative is the other side’s loss. Clearing protects against default, not against losing money.', 'Clearing requires margin from both sides. That collateral is how the clearer protects itself.']]],
st: [['Derivative market features', [
'A forward commitment obliges both counterparties to transact at a future date.',
'An option is a contingent claim, because the holder chooses whether to exercise.',
'Exchange-traded derivatives have standardized contract terms.'], [
['Over-the-counter derivatives are more transparent than exchange-traded derivatives.', 'Dealer-market trades are private, so they are less transparent.'],
['Central clearing eliminates all risk in the derivatives market.', 'It reduces bilateral counterparty risk but concentrates risk in the central counterparty.'],
['A swap is a contingent claim because one party may choose not to pay.', 'A swap is a forward commitment: both parties are obliged to make their payments.']]]] },

/* 2 */
{ t: 'Forward Commitment and Contingent Claim Features and Instruments',
gist: 'Four building blocks cover the market: forwards, futures, swaps and options. Know who must do what, when cash changes hands and what each position is worth at expiration.',
pts: [
'**Forward**: a private agreement to trade later at a price fixed now. Long payoff = S_{T} − F_{0}(T); the short gets the opposite.',
'**Futures**: standardized forwards traded on an exchange and **marked to market daily**. If the balance falls below the maintenance margin, it must be topped up to the **initial** margin.',
'**Swap**: an exchange of a series of cash flows, typically fixed for floating on a notional amount. It is equivalent to a string of forwards.',
'**Option**: the buyer pays a premium for a right. Call payoff = max(0, S_{T} − X); put payoff = max(0, X − S_{T}). Profit is the payoff minus the premium; the seller’s result is the mirror image.',
'European options can be exercised only at expiration; American options at any time.',
'**Credit default swap**: the protection buyer pays a regular spread and is compensated if a credit event occurs.'],
f: [['Long forward payoff', 'S_{T} − F_{0}(T)'],
['Call payoff and profit', 'max(0, S_{T} − X); profit = payoff − premium'],
['Put payoff and profit', 'max(0, X − S_{T}); profit = payoff − premium']],
trap: ['After a margin call, the account is restored to the initial margin, not just to the maintenance level.', 'An option buyer can lose only the premium. An option seller’s loss can be much larger.'],
qs: [
['Derivative instruments', 'A trader’s futures margin account falls below the maintenance margin. The trader must deposit enough to bring the balance back to:', 'the initial margin', 'the maintenance margin', 'the settlement price of the contract', 'Variation margin restores the account to the initial margin. Topping up only to the maintenance level would leave the trader exposed to another call at the next small loss.',
  ['The maintenance margin is the level that triggers the call, not the level the account must be restored to.', 'The settlement price is used to work out the day’s gain or loss. It is not a margin level.']],
['Derivative instruments', 'The maximum loss for the buyer of a put option is:', 'the premium paid', 'the exercise price', 'unlimited', 'The buyer has a right, not an obligation, and will let the option lapse if exercising is not worthwhile. The most that can be lost is the premium.',
  ['The exercise price, less the premium, is the most the buyer can gain, which happens if the underlying falls to zero.', 'Unlimited loss is the position of someone who sells a call without owning the underlying, not of an option buyer.']]],
st: [['Derivative instruments', [
'The long side of a forward contract gains when the underlying price at expiration is above the forward price.',
'Futures contracts are marked to market, with gains and losses settled each day.',
'The seller of a call option has an obligation to deliver the underlying if the buyer exercises.'], [
['The buyer of a call option is obliged to buy the underlying at expiration.', 'The buyer has the right, not the obligation, to buy.'],
['An American option can be exercised only on its expiration date.', 'That describes a European option; an American option can be exercised at any time up to expiration.'],
['In a credit default swap, the protection seller makes regular payments to the protection buyer.', 'The protection buyer pays the regular spread; the seller pays only if a credit event occurs.']]]],
gen: [
['Option payoff and profit', (R) => {
  const x = R.int(40, 100), prem = R.step(2, 8, 0.5), st = x + R.pick([-15, -10, -5, 4, 8, 12, 18]), call = R.bool(), long = R.bool(), sg = long ? 1 : -1;
  const pay = call ? Math.max(0, st - x) : Math.max(0, x - st), prof = sg * (pay - prem);
  return { q: `An investor ${long ? 'buys' : 'sells'} a ${call ? 'call' : 'put'} option with an exercise price of $${x} for a premium of ${U(prem)}. At expiration the underlying trades at $${st}. The investor’s profit per unit is closest to:`,
    a: U(prof), w: [U(-prof), U(sg * pay), U(sg * (pay + prem))],
    e: [`Payoff to the option holder = max(0, ${call ? `${st} − ${x}` : `${x} − ${st}`}) = ${U(pay)}.`, `The buyer’s profit = payoff − premium = ${U(pay)} − ${U(prem)} = ${U(pay - prem)}.`, long ? 'This investor is the buyer.' : `The seller’s profit is the opposite: ${U(prof)}. The seller keeps the premium and pays any payoff.`] };
}],
['Forward payoff', (R) => {
  const f = R.int(40, 120), st = f + R.pick([-15, -10, -6, 5, 8, 12, 20]), n = R.int(1, 10) * 100, long = R.bool(), pay = (long ? 1 : -1) * (st - f) * n;
  return { q: `An investor is ${long ? 'long' : 'short'} a forward contract on ${N(n)} shares at a forward price of $${f}. At expiration the shares trade at $${st}. The payoff to the investor is closest to:`,
    a: U(pay, 0), w: [U(-pay, 0), U(st * n, 0)],
    e: [`Long payoff per share = S_{T} − F_{0}(T) = ${st} − ${f} = ${U(st - f)}.`, `On ${N(n)} shares the long side ${st > f ? 'gains' : 'loses'} ${U(Math.abs(st - f) * n, 0)}.`, `The investor is ${long ? 'long' : 'short, so the sign is reversed'}: ${U(pay, 0)}.`] };
}],
['Futures margin', (R) => {
  const init = R.int(4, 12) * 500, maint = init * 0.75, bal = maint - R.int(1, 8) * 100;
  return { q: `A futures trader posts initial margin of ${U(init, 0)} per contract. The maintenance margin is ${U(maint, 0)}. After several days of losses the account balance is ${U(bal, 0)}. The variation margin the trader must deposit is closest to:`,
    a: U(init - bal, 0), w: [U(maint - bal, 0), U(init - maint, 0)],
    e: [`The balance of ${U(bal, 0)} is below the maintenance margin of ${U(maint, 0)}, so there is a margin call.`, `The account must be restored to the initial margin: ${U(init, 0)} − ${U(bal, 0)} = ${U(init - bal, 0)}.`, 'Topping up only to the maintenance level is the common mistake.'] };
}]] },

/* 3 */
{ t: 'Derivative Benefits, Risks, and Issuer and Investor Uses',
gist: 'Derivatives move risk to whoever is most willing to hold it, cheaply and with leverage. The same features that make them useful make them dangerous when misused.',
pts: [
'**Benefits**: transferring and managing risk, price discovery (futures prices, implied volatility), lower transaction costs, leverage, easy short positions, and more efficient markets.',
'**Risks**: large losses from implicit leverage, lack of transparency, **basis risk** (the hedge does not move exactly with the exposure), liquidity risk from margin calls, counterparty credit risk and systemic risk.',
'**Issuers** mostly hedge. Hedge accounting lets the gain or loss on the derivative be reported alongside the item it hedges.',
'**Cash flow hedge**: fixes a variable cash flow, such as swapping floating-rate debt to fixed. **Fair value hedge**: offsets a change in the value of an asset or liability, such as swapping fixed-rate debt to floating. **Net investment hedge**: protects the value of a foreign subsidiary.',
'**Investors** use derivatives to replicate or adjust exposures, to hedge and to add income.'],
trap: ['Swapping floating-rate debt to fixed is a cash flow hedge; swapping fixed to floating is a fair value hedge.', 'Basis risk remains even in a well-designed hedge when the hedge instrument and the exposure differ.'],
qs: [
['Uses and risks of derivatives', 'A company with floating-rate debt enters a swap in which it pays a fixed rate and receives a floating rate. For hedge accounting, this is most likely designated as:', 'a cash flow hedge', 'a fair value hedge', 'a net investment hedge', 'The swap removes the variability of the company’s future interest payments, which is the definition of a cash flow hedge. A fair value hedge would protect the value of a fixed-rate item.',
  ['A fair value hedge protects the value of an existing item, such as fixed-rate debt whose price moves with interest rates.', 'A net investment hedge covers the currency risk of an investment in a foreign operation.']],
['Uses and risks of derivatives', 'An airline hedges its jet fuel purchases with crude oil futures, and the two prices do not move exactly together. The risk that remains is best described as:', 'basis risk', 'counterparty credit risk', 'systemic risk', 'When the hedging instrument differs from the exposure being hedged, their price changes can diverge. That mismatch is basis risk.',
  ['Futures are cleared through a clearinghouse, which keeps counterparty risk small. The problem here is that two prices do not match.', 'Systemic risk is the danger of failures spreading through the financial system, not an imperfect hedge at one company.']]],
st: [['Uses and risks of derivatives', [
'Derivatives allow investors to take a short position more easily than in the underlying cash market.',
'The implied volatility in option prices is an example of the price discovery function of derivatives.',
'A net investment hedge protects the value of a company’s investment in a foreign subsidiary against currency moves.'], [
['The leverage in derivatives reduces the size of potential losses relative to the capital committed.', 'Leverage magnifies both gains and losses relative to the capital committed.'],
['A fair value hedge is used to fix the variable cash flows of a floating-rate liability.', 'Fixing variable cash flows is a cash flow hedge; a fair value hedge offsets changes in the value of an existing item.'],
['Derivatives generally have higher transaction costs than trading the underlying assets.', 'One of their main advantages is lower transaction costs.']]]] },

/* 4 */
{ t: 'Arbitrage, Replication, and the Cost of Carry in Pricing Derivatives',
gist: 'A derivative’s price is pinned down by what it would cost to build the same payoff another way. If the two differ, arbitrageurs trade until they do not.',
pts: [
'**Arbitrage** is a riskless profit with no net investment. Identical future cash flows must have the same price today: the law of one price.',
'**Replication**: buying the asset with borrowed money gives the same result as a long forward. So the forward price is the spot price grown at the risk-free rate.',
'**Benefits** of holding the asset (dividends, coupons, convenience yield) lower the forward price. **Costs** of holding it (storage, insurance) raise it.',
'**Cost of carry** is the net of financing and storage costs over income. When it is positive the forward price is above the spot price.',
'For currencies, the forward rate reflects the interest rate differential between the two currencies.'],
f: [['No income or costs', 'F_{0}(T) = S_{0}(1 + r)^{T}'],
['With income and costs', 'F_{0}(T) = [S_{0} − PV(income) + PV(costs)] × (1 + r)^{T}'],
['Currency forward', 'F_{0,f/d}(T) = S_{0,f/d} × (1 + r_{f})^{T} ÷ (1 + r_{d})^{T}']],
ex: ['A share trades at 50 and will pay a dividend with a present value of 1.50 during the next year. The risk-free rate is 4%. Find the one-year forward price.',
'Holding the share earns the dividend, which a forward buyer does not receive, so take it off the spot price: 50 − 1.50 = 48.50.',
'Grow the result at the risk-free rate: 48.50 × 1.04 = 50.44.',
'The forward price is 50.44. Without the dividend it would be 50 × 1.04 = 52.00.',
'If the forward traded above 50.44, an arbitrageur would buy the share with borrowed money and sell the forward.'],
trap: ['Income is subtracted and storage costs are added before compounding at the risk-free rate.', 'The forward price is not a forecast of the future spot price; it is the no-arbitrage price.'],
qs: [
['Cost of carry concepts', 'All else equal, a higher dividend expected on the underlying share during the life of a forward contract will most likely make the forward price:', 'lower', 'higher', 'unchanged', 'The holder of the share receives the dividend, the forward buyer does not. The benefit of carrying the asset reduces the price at which the forward is set.',
  ['A higher forward price follows from costs of holding the asset, such as storage or interest. A dividend is a benefit.', 'Known income on the underlying enters the forward price directly: its present value is taken off the spot price.']],
['Cost of carry concepts', 'A forward on a commodity trades above the no-arbitrage price. An arbitrageur would most likely:', 'buy the commodity with borrowed funds and sell the forward', 'sell the commodity short and buy the forward', 'buy both the commodity and the forward', 'The forward is expensive, so sell it, and create the offsetting long position by buying the commodity now with borrowed money and carrying it to delivery.',
  ['Selling the commodity short and buying the forward is the trade when the forward is priced too low.', 'Buying both doubles the exposure to the commodity instead of locking in the price gap.']]],
st: [['Cost of carry concepts', [
'With no income or carrying costs, the forward price equals the spot price compounded at the risk-free rate.',
'Storage costs on a commodity increase its forward price.',
'Under the law of one price, two portfolios with identical future payoffs must cost the same today.'], [
['A convenience yield from holding a commodity raises its forward price.', 'A convenience yield is a benefit of holding the asset, so it lowers the forward price.'],
['Arbitrage requires taking on risk in return for an expected profit.', 'Arbitrage is riskless and requires no net investment.'],
['The forward price is the market’s best forecast of the spot price at expiration.', 'It is set by the cost of carrying the asset, not by forecasts.']]]],
gen: [
['Forward price', (R) => {
  const s = R.int(30, 150), r = R.step(0.02, 0.06, 0.005), T = R.pick([0.25, 0.5, 0.75, 1]), k = R.int(0, 2), adj = R.step(0.5, 3, 0.25), g = pw(1 + r, T);
  const base = k === 1 ? s - adj : k === 2 ? s + adj : s, f = base * g, tm = T === 1 ? 'one-year' : T * 12 + '-month';
  const what = ['A share that pays no dividends', `A share that will pay dividends with a present value of ${U(adj)} during the contract`, `A commodity with storage costs that have a present value of ${U(adj)} over the contract`][k];
  return { q: `${what} trades at $${s}. The risk-free rate is ${F.pct(r, 1)} a year. The no-arbitrage price of a ${tm} forward contract is closest to:`,
    a: U(f), w: k === 0 ? [U(s * (1 + r)), U(s / g), U(s * pw(1 + r, 2 * T))] : [U(s * g), U((k === 1 ? s + adj : s - adj) * g)],
    e: [k === 0 ? 'With no income or costs, the forward price is the spot price compounded at the risk-free rate.' : `Adjust the spot price for the ${k === 1 ? 'income the forward buyer gives up' : 'cost the forward buyer avoids'}: ${s} ${k === 1 ? '−' : '+'} ${F.n(adj)} = ${F.n(base)}.`,
      `Compound for ${T === 1 ? 'one year' : T * 12 + ' months'}: ${F.n(base)} × ${F.n(1 + r, 3)}^{${T}} = ${U(f)}.`, k === 1 ? 'Dividends lower the forward price.' : k === 2 ? 'Storage costs raise the forward price.' : 'Any other price would allow a riskless profit.'] };
}]] },

/* 5 */
{ t: 'Pricing and Valuation of Forward Contracts and for an Underlying with Varying Maturities',
gist: 'Price and value are different things. The forward price is agreed once; the value of the contract starts at zero and then moves with the market.',
pts: [
'At inception the forward **price** is set so that the contract’s **value** is zero to both sides.',
'During its life, the value to the long is the spot price minus the present value of the forward price: V_{t} = S_{t} − F_{0}(T)(1 + r)^{−(T − t)}. The short’s value is the negative.',
'At expiration the value is S_{T} − F_{0}(T).',
'A **forward rate agreement** fixes an interest rate for a future period. The long pays fixed and receives floating, so the long gains when rates rise.',
'A forward rate agreement settles at the start of the period, so the payment is discounted: notional × (reference rate − fixed rate) × period ÷ (1 + reference rate × period).',
'Implied forward rates come from spot rates of different maturities.'],
f: [['Value of a long forward', 'V_{t} = S_{t} − F_{0}(T) ÷ (1 + r)^{T − t}'],
['FRA settlement', 'notional × (MRR − fixed) × period ÷ (1 + MRR × period)']],
trap: ['A rise in the underlying price benefits the long; do not confuse the forward price with the value.', 'Borrowers hedge by going long a forward rate agreement: it pays off when rates rise.'],
qs: [
['Forward valuation concepts', 'At the moment a forward contract is agreed, with no cash changing hands, its value to the long party is:', 'zero', 'equal to the forward price', 'equal to the spot price of the underlying', 'The forward price is set at the no-arbitrage level, so neither side has an advantage and the contract is worth nothing to either at inception.',
  ['The forward price is the price agreed for later delivery. It is not what the contract itself is worth.', 'The spot price is the value of the underlying asset. The contract only commits the long to buy it later at a fair price.']],
['Forward valuation concepts', 'A company plans to borrow in three months and fears that interest rates will rise. To hedge, it should most likely:', 'take a long position in a forward rate agreement', 'take a short position in a forward rate agreement', 'sell an interest rate call option', 'The long side pays the fixed rate and receives the floating rate, so it receives a payment if rates rise. That payment offsets the company’s higher borrowing cost.',
  ['The short side gains when rates fall, so it would add to the company’s loss if rates rise.', 'Selling a call brings in a premium but obliges the company to pay out when rates rise, the opposite of protection.']]],
st: [['Forward valuation concepts', [
'The value of a long forward position rises when the price of the underlying rises, all else equal.',
'At expiration, the value of a long forward equals the spot price minus the forward price.',
'The party that is long a forward rate agreement benefits when the reference rate ends above the agreed rate.'], [
['The forward price changes each day during the life of a forward contract.', 'The forward price is fixed at inception; it is the value that changes.'],
['A gain for the long side of a forward is also a gain for the short side.', 'A forward is zero-sum: the short’s value is the negative of the long’s.'],
['A forward rate agreement is settled at the end of the interest period with no discounting.', 'It is settled at the start of the period, so the payment is discounted.']]]],
gen: [
['Value of a forward', (R) => {
  const f0 = R.int(50, 150), r = R.step(0.02, 0.06, 0.005), rem = R.pick([0.25, 0.5, 0.75]), st = f0 + R.pick([-12, -8, -5, 4, 7, 10, 15]), long = R.bool(), sg = long ? 1 : -1, pv = f0 / pw(1 + r, rem), v = st - pv;
  return { q: `An investor entered a ${long ? 'long' : 'short'} forward contract on a non-dividend-paying share at a forward price of $${f0}. With ${rem * 12} months left, the share trades at $${st} and the risk-free rate is ${F.pct(r, 1)}. The value of the investor’s position per share is closest to:`,
    a: U(sg * v), w: [U(sg * (st - f0)), U(-sg * v), U(sg * (st / pw(1 + r, rem) - f0))],
    e: [`Present value of the forward price = ${f0} ÷ ${F.n(1 + r, 3)}^{${rem}} = ${F.n(pv, 3)}.`, `Value to the long = ${st} − ${F.n(pv, 3)} = ${U(v)}.`, long ? 'The investor is long, so that is the answer.' : `The investor is short, so the value is ${U(-v)}.`] };
}],
['FRA settlement', (R) => {
  const nt = R.int(1, 10) * 10, fra = R.step(0.02, 0.06, 0.0025), mrr = +(fra + R.pick([-0.01, -0.0075, -0.005, 0.005, 0.0075, 0.01])).toFixed(4), m = R.pick([3, 6]), per = m / 12, raw = nt * 1e6 * (mrr - fra) * per, pay = raw / (1 + mrr * per);
  return { q: `A company is long a forward rate agreement with a notional of $${nt} million and a fixed rate of ${F.pct(fra)} on a ${m}-month reference rate. At settlement the reference rate is ${F.pct(mrr)}. The company’s settlement amount (a negative number is a payment by the company) is closest to:`,
    a: U(pay, 0), w: [U(raw, 0), U(-pay, 0), U(nt * 1e6 * (mrr - fra), 0)],
    e: [`Interest difference for the period = ${nt},000,000 × (${F.pct(mrr)} − ${F.pct(fra)}) × ${m} ÷ 12 = ${U(raw, 0)}.`, `Settlement is at the start of the period, so discount it: ${U(raw, 0)} ÷ (1 + ${F.n(mrr, 4)} × ${m} ÷ 12) = ${U(pay, 0)}.`, `Rates ended ${mrr > fra ? 'above' : 'below'} the fixed rate, so the long ${mrr > fra ? 'receives' : 'pays'}.`] };
}]] },

/* 6 */
{ t: 'Pricing and Valuation of Futures Contracts',
gist: 'A futures contract is a forward that settles up every day. That daily settlement is the source of the few differences between the two.',
pts: [
'A futures price is set by the same cost-of-carry logic as a forward price.',
'**Daily settlement** pays out gains and collects losses, so the value of a futures position returns to zero after each mark to market.',
'Futures and forward prices are equal when interest rates are constant or uncorrelated with the futures price.',
'If futures prices are **positively correlated** with interest rates, futures are worth more than forwards: gains arrive when they can be reinvested at higher rates. Negative correlation reverses this.',
'**Interest rate futures** are quoted as 100 − the annualized rate. The price falls when rates rise.',
'**Basis point value** of an interest rate future = notional × 0.01% × (months ÷ 12).'],
f: [['Interest rate futures price', '100 − (100 × reference rate)'], ['Basis point value', 'notional × 0.0001 × period in years']],
trap: ['A long position in interest rate futures gains when rates fall.', 'A forward builds up value until expiration; a futures position is reset to zero every day.'],
qs: [
['Futures concepts', 'Interest rates and the futures price of an asset are positively correlated. Compared with an otherwise identical forward, the futures price will most likely be:', 'higher', 'lower', 'the same', 'When the long gains, rates are high and the cash received can be reinvested at better rates; when the long loses, financing is cheap. That advantage makes the futures contract worth more.',
  ['A lower futures price goes with negative correlation, when daily gains would be reinvested at low rates.', 'The two prices match when interest rates are constant or unrelated to the futures price.']],
['Futures concepts', 'Immediately after the daily mark to market, the value of a futures position is:', 'zero', 'equal to the day’s gain or loss', 'equal to the initial margin', 'Gains and losses are settled in cash through the margin account each day, which resets the contract’s value to zero.',
  ['The day’s gain or loss has just been paid through the margin account, so it is no longer part of the contract’s value.', 'Margin is collateral held in the account. It is not the value of the contract.']]],
st: [['Futures concepts', [
'Daily settlement means that a futures position’s gains and losses are realized each day.',
'An interest rate futures contract priced at 96.00 implies an annualized rate of 4.00%.',
'When interest rates are constant, futures and forward prices are the same.'], [
['The price of an interest rate futures contract rises when the reference rate rises.', 'It is quoted as 100 minus the rate, so the price falls when the rate rises.'],
['A futures contract accumulates value over its life and settles only at expiration.', 'That describes a forward; a futures contract settles its gains and losses daily.'],
['Futures prices exceed forward prices when futures prices are negatively correlated with interest rates.', 'Negative correlation makes futures less attractive, so their price is lower.']]]],
gen: [
['Interest rate futures', (R) => {
  const rate = R.step(1.5, 6, 0.05), nt = R.pick([1, 2, 5, 10]), m = R.pick([1, 3]), bpv = nt * 1e6 * 0.0001 * m / 12, k = R.bool();
  return k
    ? { q: `A ${m}-month interest rate futures contract is quoted at ${F.n(100 - rate)}. The annualized reference rate implied by this price is closest to:`, a: P(rate), w: [P(rate * m / 12), P(100 - rate)],
        e: ['Interest rate futures are quoted as 100 minus the annualized rate.', `Implied rate = 100 − ${F.n(100 - rate)} = ${P(rate)}.`, 'The rate is already annualized; do not scale it by the length of the period.'] }
    : { q: `A ${m}-month interest rate futures contract has a notional amount of $${nt} million. The contract’s basis point value is closest to:`, a: U(bpv), w: [U(nt * 1e6 * 0.0001), U(nt * 1e6 * 0.01 * m / 12)],
        e: ['Basis point value = notional × 0.0001 × period in years.', `= ${N(nt * 1e6)} × 0.0001 × ${m} ÷ 12 = ${U(bpv)}.`, 'Each one-basis-point move in the rate changes the value of one contract by this amount.'] };
}]] },

/* 7 */
{ t: 'Pricing and Valuation of Interest Rate and Other Swaps',
gist: 'A swap is a strip of forward contracts agreed at one fixed rate. That fixed rate is chosen so the swap starts at zero value, and afterwards its value follows interest rates.',
pts: [
'An interest rate swap exchanges fixed payments for floating payments on a notional amount. Only the net amount changes hands.',
'A swap is equivalent to a **series of forward rate agreements**, all at the same fixed rate. Each one taken alone is off-market, but together they are worth zero at the start.',
'The **swap rate** (par swap rate) makes the present value of the fixed leg equal to that of the floating leg.',
'After inception, the **fixed-rate payer** gains when rates rise and loses when they fall. The fixed-rate receiver is the reverse.',
'Net payment for a period = (floating rate − fixed rate) × notional × period, received by the fixed-rate payer when positive.'],
f: [['Par swap rate', '(1 − d_{N}) ÷ (d_{1} + d_{2} + … + d_{N})'],
['Net payment to the fixed payer', '(MRR − fixed rate) × notional × period']],
trap: ['The notional amount is not exchanged in an interest rate swap.', 'Paying fixed is like being short a bond: the position gains when rates rise.'],
qs: [
['Swap concepts', 'Shortly after a company enters a swap as the fixed-rate payer, market interest rates rise at all maturities. The value of the swap to the company is most likely:', 'positive', 'negative', 'zero', 'The company pays the old, lower fixed rate while receiving floating payments that are now expected to be higher. A new swap would require a higher fixed rate, so the existing one is an asset.',
  ['Negative value would follow a fall in rates, when the company would be paying a fixed rate above the market.', 'A swap is worth zero when it is agreed. Once rates move, one side gains and the other loses.']],
['Swap concepts', 'An interest rate swap is most accurately described as equivalent to:', 'a series of forward rate agreements at a single fixed rate', 'a series of options on interest rates', 'a single forward contract that settles at maturity', 'Each exchange of fixed for floating is like one forward rate agreement. The swap packages them at one common fixed rate.',
  ['Options give a right without an obligation. Both parties to a swap are obliged to make every payment.', 'A swap has an exchange on every payment date, not one settlement at the end.']]],
st: [['Swap concepts', [
'At inception, the fixed rate on a swap is set so that the swap has zero value.',
'In an interest rate swap, only the net difference between the fixed and floating payments is exchanged.',
'A fixed-rate receiver benefits when market interest rates fall after the swap is agreed.'], [
['The notional principal of an interest rate swap is exchanged at the start and at maturity.', 'The notional is used only to calculate payments; it is not exchanged.'],
['A fixed-rate payer loses when interest rates rise after inception.', 'The fixed-rate payer gains, because it receives higher floating payments while paying the same fixed rate.'],
['The swap rate is the average of the current and expected inflation rates.', 'It is the fixed rate that equates the present values of the fixed and floating legs.']]]],
gen: [
['Swap rate', (R) => {
  const z1 = R.step(1.5, 4, 0.25), z2 = z1 + R.step(0.25, 1, 0.25), z3 = z2 + R.step(0.25, 1, 0.25), d = [1 / (1 + z1 / 100), 1 / pw(1 + z2 / 100, 2), 1 / pw(1 + z3 / 100, 3)], sr = (1 - d[2]) / M.sum(d) * 100;
  return { q: `Annual spot rates are ${P(z1)} for one year, ${P(z2)} for two years and ${P(z3)} for three years. The fixed rate on a three-year interest rate swap with annual payments is closest to:`,
    a: P(sr, 3), w: [P((z1 + z2 + z3) / 3, 3), P(z3, 3)],
    e: [`Discount factors: ${d.map(x => F.n(x, 5)).join(', ')}; their sum is ${F.n(M.sum(d), 5)}.`, `Swap rate = (1 − ${F.n(d[2], 5)}) ÷ ${F.n(M.sum(d), 5)} = ${P(sr, 3)}.`, 'It lies just below the three-year spot rate and is not a simple average of the three rates.'] };
}],
['Swap payments', (R) => {
  const nt = R.int(1, 20) * 5, fx = R.step(2, 6, 0.25), fl = fx + R.pick([-1.5, -1, -0.5, 0.5, 1, 1.5]), m = R.pick([3, 6, 12]), amt = nt * 1e6 * Math.abs(fl - fx) / 100 * m / 12, rec = fl > fx;
  return { q: `A company pays a fixed rate of ${P(fx)} and receives the ${m === 12 ? 'one-year' : m + '-month'} reference rate on a swap with a notional of $${nt} million. Payments are exchanged every ${m} months. For a period in which the reference rate was set at ${P(fl)}, the net payment is closest to:`,
    a: `${U(amt, 0)} ${rec ? 'received by' : 'paid by'} the company`, w: [`${U(amt, 0)} ${rec ? 'paid by' : 'received by'} the company`, `${U(nt * 1e6 * Math.abs(fl - fx) / 100 * (m === 12 ? 0.5 : 1), 0)} ${rec ? 'received by' : 'paid by'} the company`],
    e: [`Rate difference = ${P(fl)} − ${P(fx)} = ${P(fl - fx)} a year.`, `For ${m} months on $${nt} million: ${N(nt * 1e6)} × ${F.n(Math.abs(fl - fx) / 100, 4)} × ${m} ÷ 12 = ${U(amt, 0)}.`, `The floating rate is ${rec ? 'above' : 'below'} the fixed rate, so the fixed-rate payer ${rec ? 'receives' : 'pays'} the difference.`] };
}]] },

/* 8 */
{ t: 'Pricing and Valuation of Options',
gist: 'An option’s price has two parts: what it would be worth if exercised now, and what the remaining time is worth. Six factors move that price, each in a known direction.',
pts: [
'**Exercise value**: max(0, S − X) for a call, max(0, X − S) for a put. **Time value** = premium − exercise value, and it decays to zero at expiration.',
'**Moneyness**: in the money when exercise would pay, at the money when S = X, out of the money otherwise.',
'**Lower bounds** (European, no income): call ≥ max(0, S − PV(X)); put ≥ max(0, PV(X) − S).',
'**Upper bounds**: a call cannot be worth more than the underlying; a put cannot be worth more than the exercise price.',
'**Value drivers**: a higher underlying price helps calls and hurts puts; a higher exercise price does the opposite; higher **volatility** helps both; a higher risk-free rate helps calls and hurts puts; income on the underlying hurts calls and helps puts.',
'More time to expiration raises the value of calls and usually of puts.'],
f: [['Call lower bound', 'max(0, S_{t} − X(1 + r)^{−(T − t)})'],
['Put lower bound', 'max(0, X(1 + r)^{−(T − t)} − S_{t})'],
['Time value', 'option premium − exercise value']],
trap: ['Volatility raises the value of both calls and puts: the holder gains from big moves and cannot lose more than the premium.', 'A European call on a non-dividend share is worth at least S − PV(X), which is more than S − X.'],
qs: [
['Option value concepts', 'An increase in the volatility of the underlying, with everything else unchanged, will most likely:', 'increase the value of both call and put options', 'increase the value of calls and decrease the value of puts', 'decrease the value of both call and put options', 'The option holder benefits from large moves in the favorable direction and is protected in the other, so more volatility makes any option more valuable.',
  ['Calls rising while puts fall is the effect of a higher price of the underlying, not of higher volatility.', 'Lower values for both would follow from lower volatility.']],
['Option value concepts', 'A higher risk-free interest rate, with everything else unchanged, will most likely:', 'increase the value of a call and decrease the value of a put', 'decrease the value of a call and increase the value of a put', 'increase the value of both a call and a put', 'A higher rate lowers the present value of the exercise price. That helps the call holder, who pays it later, and hurts the put holder, who receives it later.',
  ['That is the effect of a lower interest rate, or of a higher dividend on the underlying.', 'Both options gain from higher volatility. A higher interest rate moves them in opposite directions.']]],
st: [['Option value concepts', [
'A call option is in the money when the price of the underlying is above the exercise price.',
'An option’s time value falls to zero at expiration.',
'A dividend paid on the underlying during the option’s life lowers the value of a call option.'], [
['The exercise value of an out-of-the-money put is negative.', 'Exercise value cannot be negative; for an out-of-the-money option it is zero.'],
['A call option can be worth more than the underlying asset.', 'The underlying’s price is the upper bound on a call’s value.'],
['A higher exercise price increases the value of a call option.', 'A higher exercise price makes a call less valuable and a put more valuable.']]]],
gen: [
['Exercise value and time value', (R) => {
  const call = R.bool(), x = R.int(40, 100), s = x + R.pick([-12, -8, -4, 3, 6, 10, 15]), ev = Math.max(0, call ? s - x : x - s), tv = R.step(0.5, 5, 0.25), prem = ev + tv;
  return { q: `A ${call ? 'call' : 'put'} option with an exercise price of $${x} trades at a premium of ${U(prem)} when the underlying is at $${s}. The option’s exercise value and time value are:`,
    a: `exercise value ${U(ev)}, time value ${U(tv)}`, w: [`exercise value ${U(tv)}, time value ${U(ev)}`, `exercise value ${U(prem)}, time value ${U(0)}`, `exercise value ${U(Math.abs(s - x))}, time value ${U(prem)}`],
    e: [`Exercise value = max(0, ${call ? `${s} − ${x}` : `${x} − ${s}`}) = ${U(ev)}.`, `Time value = premium − exercise value = ${U(prem)} − ${U(ev)} = ${U(tv)}.`, `The option is ${ev > 0 ? 'in' : 'out of'} the money${ev > 0 ? '' : ', so its entire price is time value'}.`] };
}],
['Option price bounds', (R) => {
  const call = R.bool(), s = R.int(40, 120), x = s + (call ? -1 : 1) * R.pick([8, 10, 15, 20]), r = R.step(0.02, 0.06, 0.01), T = R.pick([0.5, 1]), pv = x / pw(1 + r, T), lb = call ? s - pv : pv - s;
  if (lb < 1) return null;
  return { q: `A European ${call ? 'call' : 'put'} on a share that pays no dividends has an exercise price of $${x} and ${T === 1 ? 'one year' : 'six months'} to expiration. The share trades at $${s} and the risk-free rate is ${F.pct(r, 0)}. The lowest price at which the option should trade is closest to:`,
    a: U(lb), w: [U(Math.abs(s - x)), U(0), U(Math.abs(call ? s - x * pw(1 + r, T) : x * pw(1 + r, T) - s))],
    e: [`Present value of the exercise price = ${x} ÷ ${F.n(1 + r)}^{${T}} = ${F.n(pv, 3)}.`, `Lower bound = max(0, ${call ? `${s} − ${F.n(pv, 3)}` : `${F.n(pv, 3)} − ${s}`}) = ${U(lb)}.`, call ? `This is above the exercise value of ${U(s - x)}, because the call holder pays the exercise price later.` : `This is below the exercise value of ${U(x - s)}, because a European put holder receives the exercise price only at expiration.`] };
}]] },

/* 9 */
{ t: 'Option Replication Using Put–Call Parity',
gist: 'A call, a put, the underlying and a risk-free bond are tied together by one equation. Know any three prices and the fourth is fixed.',
pts: [
'**Protective put** (share + put) and **fiduciary call** (call + risk-free bond paying X) have identical payoffs at expiration, so they must cost the same.',
'**Put–call parity**: S_{0} + p_{0} = c_{0} + X(1 + r)^{−T}, for European options with the same exercise price and expiration.',
'Rearranging gives **synthetic** positions: a synthetic call is a long put, a long share and a short bond; a synthetic put is a long call, a short share and a long bond.',
'**Put–call forward parity** replaces the share with a long forward plus a bond: F_{0}(T)(1 + r)^{−T} + p_{0} = c_{0} + X(1 + r)^{−T}.',
'**Firm value**: shareholders hold a call on the firm’s assets with an exercise price equal to the face value of debt. Lenders hold a risk-free bond and have sold a put on the assets.'],
f: [['Put–call parity', 'S_{0} + p_{0} = c_{0} + X(1 + r)^{−T}'],
['Synthetic call', 'c_{0} = p_{0} + S_{0} − X(1 + r)^{−T}'],
['Synthetic put', 'p_{0} = c_{0} − S_{0} + X(1 + r)^{−T}']],
trap: ['Parity holds for European options with the same exercise price and expiration date.', 'In a formula, a minus sign means sell or borrow: “− PV(X)” is borrowing the present value of the exercise price.'],
qs: [
['Put–call parity concepts', 'According to put–call parity, a long position in a European call can be replicated by:', 'buying the put, buying the underlying and borrowing the present value of the exercise price', 'selling the put, buying the underlying and lending the present value of the exercise price', 'buying the put, selling the underlying short and lending the present value of the exercise price', 'Rearranging parity gives c = p + S − PV(X). Positive terms are bought and the negative term is borrowed.',
  ['A sold put loses when the price falls, so this position has no floor on its losses. A call’s loss is limited to the premium.', 'A short position in the underlying gains when the price falls. A call gains when the price rises.']],
['Put–call parity concepts', 'In the option view of a company, shareholders’ equity is best described as:', 'a call option on the company’s assets, with an exercise price equal to the face value of its debt', 'a put option on the company’s assets, sold to the lenders', 'a risk-free bond plus a call option on the company’s debt', 'Shareholders receive whatever the assets are worth above the debt at maturity and nothing otherwise, which is the payoff of a call. Limited liability gives them the right to walk away.',
  ['The put sits on the lenders’ side: risky debt is a risk-free bond less a put on the assets, which lenders have in effect sold to shareholders.', 'Shareholders hold no risk-free bond. They are paid only if the assets are worth more than the debt.']]],
st: [['Put–call parity concepts', [
'A protective put combines a long position in the underlying with a long put.',
'A fiduciary call combines a long call with a risk-free bond that pays the exercise price at expiration.',
'Lenders to a company can be viewed as holding a risk-free bond and having sold a put option on the company’s assets.'], [
['Put–call parity applies to American options with different exercise prices.', 'It applies to European options with the same exercise price and expiration.'],
['A synthetic put consists of a long call, a long position in the underlying and a short bond.', 'A synthetic put is a long call, a short position in the underlying and a long bond.'],
['If put–call parity is violated, no riskless profit is available.', 'A violation allows arbitrage: buy the cheap side and sell the expensive side.']]]],
gen: [
['Put–call parity', (R) => {
  const s = R.int(40, 120), x = s + R.pick([-10, -5, 0, 5, 10]), r = R.step(0.02, 0.06, 0.01), T = R.pick([0.5, 1]), pv = x / pw(1 + r, T), c = +(Math.max(s - pv, 0) + R.step(2, 8, 0.5)).toFixed(2), p = c + pv - s, askPut = R.bool();
  return { q: `A share that pays no dividends trades at $${s}. A European ${askPut ? 'call' : 'put'} with an exercise price of $${x} and ${T === 1 ? 'one year' : 'six months'} to expiration is priced at ${U(askPut ? c : p)}. The risk-free rate is ${F.pct(r, 0)}. By put–call parity, the price of the ${askPut ? 'put' : 'call'} with the same terms is closest to:`,
    a: U(askPut ? p : c), w: askPut ? [U(c + x - s), U(c - pv + s), U(c + pv)] : [U(p + s - x), U(p + pv), U(p + s)],
    e: [`Present value of the exercise price = ${x} ÷ ${F.n(1 + r)}^{${T}} = ${F.n(pv, 3)}.`, askPut ? `p = c − S + PV(X) = ${F.n(c)} − ${s} + ${F.n(pv, 3)} = ${U(p)}.` : `c = p + S − PV(X) = ${F.n(p)} + ${s} − ${F.n(pv, 3)} = ${U(c)}.`, 'Use the discounted exercise price, not the exercise price itself.'] };
}]] },

/* 10 */
{ t: 'Valuing a Derivative Using a One-Period Binomial Model',
gist: 'Let the underlying go to one of two prices. A portfolio of the underlying and the option can be made riskless, and that pins down the option’s value without knowing the true probabilities.',
pts: [
'The underlying moves from S_{0} to S_{0} × u or S_{0} × d. The option’s payoff in each state is known.',
'**Hedge ratio**: h = (c^{u} − c^{d}) ÷ (S^{u} − S^{d}). Holding h units of the underlying against one short call gives the same value in both states.',
'A riskless portfolio must earn the risk-free rate, which fixes the option’s price.',
'**Risk-neutral probability** of an up move: π = (1 + r − d) ÷ (u − d). Option value = [π × payoff^{u} + (1 − π) × payoff^{d}] ÷ (1 + r).',
'The actual probability of an up move and the underlying’s expected return do **not** affect the value. What matters is how far apart the two outcomes are, which is volatility.'],
f: [['Risk-neutral probability', 'π = (1 + r − R^{d}) ÷ (R^{u} − R^{d})'],
['Option value', 'c_{0} = [π × c^{u} + (1 − π) × c^{d}] ÷ (1 + r)'],
['Hedge ratio', 'h = (c^{u} − c^{d}) ÷ (S^{u} − S^{d})']],
ex: ['A share is at 50 and will be 60 or 45 in a year. The risk-free rate is 5%. Value a one-year call with an exercise price of 50.',
'Up factor = 60 ÷ 50 = 1.20; down factor = 45 ÷ 50 = 0.90.',
'Call payoffs: max(0, 60 − 50) = 10 in the up state and 0 in the down state.',
'Risk-neutral probability = (1.05 − 0.90) ÷ (1.20 − 0.90) = 0.50.',
'Value = (0.50 × 10 + 0.50 × 0) ÷ 1.05 = 4.76.',
'Check with the hedge ratio: h = (10 − 0) ÷ (60 − 45) = 0.667 shares for each call sold.'],
trap: ['Risk-neutral probabilities are a pricing device, not a forecast.', 'Discount the expected payoff at the risk-free rate, not at the share’s expected return.'],
qs: [
['Binomial model concepts', 'In a one-period binomial model, an analyst raises her estimate of the true probability that the share price will rise. The model value of a call option on the share will most likely:', 'be unchanged', 'increase', 'decrease', 'The option is priced by arbitrage against a hedged portfolio, using risk-neutral probabilities that depend only on the up and down factors and the risk-free rate. Real-world probabilities do not enter.',
  ['The option is valued from the share price, the up and down moves and the risk-free rate. Her probability estimate is not an input.', 'No input to the model has changed, so nothing pushes the value down either.']],
['Binomial model concepts', 'In the binomial model, the hedge ratio is best described as the number of units of the underlying that:', 'makes a portfolio combined with one short option riskless', 'the option holder receives on exercise', 'equals the risk-neutral probability of an up move', 'Holding h units of the underlying against one written option produces the same portfolio value in the up and down states.',
  ['Exercise delivers the whole underlying for each option. The hedge ratio is a fraction, used only to build the riskless portfolio.', 'The risk-neutral probability weights the two payoffs in the pricing formula. It is a different quantity from the hedge ratio.']]],
st: [['Binomial model concepts', [
'In the binomial model, the option value is the expected payoff under risk-neutral probabilities, discounted at the risk-free rate.',
'A wider gap between the up and down prices of the underlying increases the value of an option.',
'A portfolio that has the same value in both states must earn the risk-free rate if there is no arbitrage.'], [
['The value of an option in the binomial model depends on the actual probability of an up move.', 'Only the risk-neutral probability is used; the actual probability is irrelevant.'],
['The expected payoff of the option is discounted at the underlying’s expected return.', 'Under risk-neutral pricing the discount rate is the risk-free rate.'],
['The risk-neutral probability of an up move rises when the up factor increases, all else equal.', 'π = (1 + r − d) ÷ (u − d), so a larger up factor lowers it.']]]],
gen: [
['Binomial option value', (R) => {
  const s = R.int(4, 10) * 10, u = R.pick([1.1, 1.15, 1.2, 1.25]), d = R.pick([0.8, 0.85, 0.9]), r = R.step(0.02, 0.05, 0.01), x = s + R.pick([-5, 0, 0, 5]), call = R.bool();
  const su = s * u, sd = s * d, pu = Math.max(0, call ? su - x : x - su), pd = Math.max(0, call ? sd - x : x - sd), pi = (1 + r - d) / (u - d), v = (pi * pu + (1 - pi) * pd) / (1 + r), k = R.int(0, 2);
  if (pu + pd === 0 || Math.abs(pi - 0.5) < 0.06) return null;
  const stem = `A share trades at $${s}. In one year it will be either ${U(su)} or ${U(sd)}. The risk-free rate is ${F.pct(r, 0)}. `;
  const steps = [`Up factor = ${F.n(u)}, down factor = ${F.n(d)}. Risk-neutral probability = (${F.n(1 + r)} − ${F.n(d)}) ÷ (${F.n(u)} − ${F.n(d)}) = ${F.n(pi, 4)}.`, `Payoffs of the ${call ? 'call' : 'put'} with exercise price ${x}: ${U(pu)} if up, ${U(pd)} if down.`, `Value = (${F.n(pi, 4)} × ${F.n(pu)} + ${F.n(1 - pi, 4)} × ${F.n(pd)}) ÷ ${F.n(1 + r)} = ${U(v)}.`];
  return k === 0
    ? { q: stem + 'The risk-neutral probability of the up move is closest to:', a: F.n(pi, 3), w: [F.n(1 - pi, 3), F.n((1 - d) / (u - d), 3), '0.500'], e: steps }
    : { q: stem + `Using a one-period binomial model, the value of a one-year European ${call ? 'call' : 'put'} with an exercise price of $${x} is closest to:`, a: U(v), w: [U((0.5 * pu + 0.5 * pd) / (1 + r)), U(pi * pu + (1 - pi) * pd), U(((1 - pi) * pu + pi * pd) / (1 + r))], e: steps };
}]] }

] });
})();
