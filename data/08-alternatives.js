/* Topic 8 — Alternative Investments (6–9% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';
const N = x => F.n(x, 0), U = (x, d) => F.usd(x, d);

CFA.add({ id: 'ai', name: 'Alternative Investments', short: 'Alts', w: [6, 9], s: 2,
mods: [

/* 1 */
{ t: 'Alternative Investment Features, Methods, and Structures',
gist: 'Alternatives are everything outside plain long-only stocks, bonds and cash. They promise diversification and higher returns in exchange for illiquidity, complexity and fees that need careful reading.',
pts: [
'**Categories**: private capital (private equity and private debt), real assets (real estate, infrastructure, natural resources) and hedge funds.',
'**Common features**: specialist skill, low correlation with traditional assets, illiquidity and long horizons, large minimum investments, light regulation and limited transparency.',
'**Ways in**: **fund investing** (least control, most fees, most diversification), **co-investing** alongside a fund in a single deal (lower fees), and **direct investing** (most control, most work, no fund fees).',
'**Structure**: a limited partnership. The **general partner** runs the fund and bears unlimited liability; **limited partners** supply the capital and risk only that. The partnership agreement sets the terms.',
'**Fees**: a management fee plus a performance fee (carried interest) above a **hurdle rate**. A hard hurdle pays the fee only on returns above the hurdle; a soft hurdle pays it on all returns once the hurdle is met.',
'**Waterfall**: deal-by-deal (American) favors the manager; whole-of-fund (European) favors investors. A **clawback** lets investors recover excess performance fees; a **high-water mark** stops fees being paid twice on the same gains.'],
f: [['Hard hurdle fee', 'rate × (profit − hurdle return)'], ['Soft hurdle fee', 'rate × total profit, if the hurdle is met']],
trap: ['Co-investing is cheaper than fund investing, but the investor must judge the single deal herself.', 'In private equity the management fee is usually charged on committed capital, not on capital invested so far.'],
qs: [
['Alternative investment structures', 'An investor wants the greatest control over which assets are bought and wants to avoid paying fees to a fund manager. The most suitable method is:', 'direct investing', 'fund investing', 'co-investing', 'Direct investors choose and manage the assets themselves and pay no fund fees, at the cost of needing the most expertise and capital. Co-investors still rely on the fund manager to find the deal.',
  ['In a fund the manager chooses the assets, and the investor pays management and performance fees.', 'A co-investor invests alongside a fund in a deal the manager has found, so the choice of assets still rests with the manager.']],
['Alternative investment structures', 'A private equity fund distributes carried interest to its manager only after investors have received back all contributed capital plus the preferred return across the whole fund. This is best described as:', 'a whole-of-fund (European) waterfall', 'a deal-by-deal (American) waterfall', 'a soft hurdle', 'Calculating performance fees on the fund’s total result protects investors from paying on early winners that are later offset by losers. Deal-by-deal waterfalls pay the manager sooner.',
  ['A deal-by-deal waterfall pays carried interest on each profitable investment as it is sold, before the whole fund’s result is known.', 'A soft hurdle concerns how much of the profit the fee is charged on once the hurdle is passed, not the order of distributions.']]],
st: [['Alternative investment structures', [
'Limited partners in a fund have liability limited to the amount they have committed.',
'A high-water mark prevents a manager from earning a performance fee on gains that only recover earlier losses.',
'A clawback provision allows investors to recover performance fees that prove excessive over the life of the fund.'], [
['The general partner of a fund has limited liability and takes no part in managing it.', 'The general partner manages the fund and bears unlimited liability.'],
['With a hard hurdle, the performance fee is charged on the entire return once the hurdle is exceeded.', 'That is a soft hurdle; with a hard hurdle the fee applies only to the return above the hurdle.'],
['Fund investing gives the investor more control over individual holdings than direct investing.', 'Fund investors delegate decisions to the manager; direct investors have the most control.']]]],
gen: [
['Performance fees and hurdles', (R) => {
  const ret = R.step(0.1, 0.3, 0.02), h = R.pick([0.06, 0.08, 0.1]), soft = R.bool(), gain = 100 * ret, fee = soft ? gain * 0.2 : (gain - 100 * h) * 0.2;
  return { q: `A private equity fund with $100 million of invested capital earns a profit of $${F.n(gain, 0)} million in a year. The general partner receives 20% carried interest subject to a ${soft ? 'soft' : 'hard'} hurdle rate of ${F.pct(h, 0)}. Ignoring management fees and catch-up clauses, carried interest is closest to:`,
    a: `$${F.n(fee)} million`, w: [`$${F.n(soft ? (gain - 100 * h) * 0.2 : gain * 0.2)} million`, `$${F.n(100 * h * 0.2)} million`],
    e: [`The hurdle return is ${F.pct(h, 0)} × 100 = $${F.n(100 * h, 0)} million, and the profit of $${F.n(gain, 0)} million exceeds it.`, soft ? `With a soft hurdle the fee applies to the whole profit: 20% × ${F.n(gain, 0)} = $${F.n(fee)} million.` : `With a hard hurdle the fee applies only to the excess: 20% × (${F.n(gain, 0)} − ${F.n(100 * h, 0)}) = $${F.n(fee)} million.`, 'The type of hurdle changes the fee, not whether it is triggered.'] };
}]] },

/* 2 */
{ t: 'Alternative Investment Performance and Returns',
gist: 'Reported returns on alternatives are hard to compare with public markets. Cash flows are irregular, valuations are estimates and fees are layered, so the measure and its basis matter.',
pts: [
'**Life cycle**: commitment, deployment and distribution. Early fees and costs with no realized gains produce negative returns at first, then gains as investments mature: the **J-curve**.',
'**IRR** is the standard measure for private funds, because the manager controls the timing of cash flows. **Multiple of invested capital** = (realized + unrealized value) ÷ capital invested; it ignores timing.',
'**Leverage** magnifies returns: leveraged return = r + (borrowed ÷ equity) × (r − borrowing cost).',
'**Valuation**: Level 1 uses quoted prices, Level 2 observable inputs, Level 3 models with unobservable inputs. Appraisal-based values **smooth** returns and understate volatility and correlation.',
'**Redemption terms**: lockup periods, notice periods and gates limit withdrawals.',
'**Fees**: “2 and 20” means a 2% management fee and a 20% incentive fee. Check whether the incentive fee is calculated net of the management fee and whether a hurdle or high-water mark applies. A fund of funds adds a second layer.'],
f: [['Multiple of invested capital', '(realized value + unrealized value) ÷ invested capital'],
['Leveraged return', 'r_{L} = r + (V_{b} ÷ V_{c}) × (r − r_{b})'],
['Net return', '(ending value − fees − beginning value) ÷ beginning value']],
ex: ['A fund starts with 100 and earns 20% gross. It charges a 2% management fee on year-end assets and a 20% incentive fee net of the management fee, with no hurdle. Find the investor’s net return.',
'Year-end assets before fees = 100 × 1.20 = 120.',
'Management fee = 2% × 120 = 2.40.',
'Gain net of the management fee = 120 − 100 − 2.40 = 17.60.',
'Incentive fee = 20% × 17.60 = 3.52.',
'Total fees = 5.92, so the investor has 114.08: a net return of 14.08% against 20% gross.'],
trap: ['A smoothed return series makes an illiquid asset look safer and less correlated than it is.', 'A multiple of 2.0x earned in four years is far better than the same multiple earned in ten; the multiple alone does not show it.'],
qs: [
['Alternative performance concepts', 'A private equity fund reports negative returns in its first two years and strongly positive returns afterward. This pattern is best described as:', 'the J-curve effect', 'survivorship bias', 'a high-water mark', 'Fees and set-up costs are paid from the start while gains come only as investments mature and are sold, giving the characteristic dip followed by a rise.',
  ['Survivorship bias is the overstatement of index returns that results when failed funds drop out of the data.', 'A high-water mark is a fee term: no performance fee is due until earlier losses have been recovered.']],
['Alternative performance concepts', 'A real estate fund values its properties by annual appraisal. Compared with the true economic risk, its reported return volatility is most likely:', 'understated', 'overstated', 'accurately stated', 'Appraisals change slowly and smooth the return series, which understates volatility and the correlation with other assets.',
  ['Overstated volatility would need valuations that swing more than true values. Appraisals do the opposite.', 'Accuracy would need frequent market prices. Yearly appraisals lag the market and smooth out its moves.']]],
st: [['Alternative performance concepts', [
'The internal rate of return reflects the timing and size of a fund’s cash flows.',
'A multiple of invested capital ignores how long it took to earn the return.',
'A gate limits the amount investors can withdraw from a fund in a given period.'], [
['Level 3 valuations are based on quoted prices in active markets.', 'Quoted prices are Level 1; Level 3 relies on models with unobservable inputs.'],
['Leverage reduces the variability of a fund’s returns to its investors.', 'Leverage magnifies both gains and losses.'],
['A fund of funds charges lower total fees than investing directly in the underlying funds.', 'It adds its own layer of fees on top of those of the underlying funds.']]]],
gen: [
['Fund fees and net return', (R) => {
  const beg = R.int(5, 50) * 10, gross = R.step(0.08, 0.3, 0.02), mf = R.pick([0.015, 0.02]), pf = R.pick([0.15, 0.2]), net = R.bool();
  const end = beg * (1 + gross), mg = end * mf, gain = end - beg, inc = (net ? gain - mg : gain) * pf, nr = (end - mg - inc - beg) / beg;
  return { q: `A hedge fund starts the year with $${N(beg)} million and earns ${F.pct(gross, 0)} before fees. It charges a ${F.pct(mf, 1)} management fee on year-end assets and a ${F.pct(pf, 0)} incentive fee calculated ${net ? 'net of' : 'independently of'} the management fee, with no hurdle. The investors’ return after fees is closest to:`,
    a: F.pct(nr), w: [F.pct(gross - mf), F.pct((end - mg - (net ? gain : gain - mg) * pf - beg) / beg), F.pct(gross * (1 - pf))],
    e: [`Year-end assets before fees = ${N(beg)} × ${F.n(1 + gross)} = ${F.n(end, 1)}. Management fee = ${F.pct(mf, 1)} × ${F.n(end, 1)} = ${F.n(mg)}.`, `Incentive fee = ${F.pct(pf, 0)} × ${net ? `(${F.n(gain, 1)} − ${F.n(mg)})` : F.n(gain, 1)} = ${F.n(inc)}.`, `Net return = (${F.n(end, 1)} − ${F.n(mg)} − ${F.n(inc)} − ${N(beg)}) ÷ ${N(beg)} = ${F.pct(nr)}.`] };
}],
['Multiple of invested capital', (R) => {
  const inv = R.int(2, 10) * 10, real = R.int(1, 12) * 10, un = R.int(2, 15) * 10;
  if (real === un) return null;
  return { q: `A private equity fund has invested $${inv} million. It has returned $${real} million to investors and its remaining holdings are valued at $${un} million. The fund’s multiple of invested capital is closest to:`,
    a: F.n((real + un) / inv) + 'x', w: [F.n(real / inv) + 'x', F.n(un / inv) + 'x', F.n((real + un - inv) / inv) + 'x'],
    e: ['Multiple = (realized value + unrealized value) ÷ invested capital.', `= (${real} + ${un}) ÷ ${inv} = ${F.n((real + un) / inv)}x.`, 'Counting only the cash returned so far gives the realized multiple, which understates the total.'] };
}]] },

/* 3 */
{ t: 'Investments in Private Capital: Equity and Debt',
gist: 'Private capital funds companies that are not listed, from start-ups to buyouts of mature firms, with equity or with loans. The stage of the company decides the strategy and the risk.',
pts: [
'**Leveraged buyouts** acquire established companies using a large amount of debt. In a management buyout the existing managers take part.',
'**Venture capital** funds young companies in stages: pre-seed and seed (idea and prototype), early stage (starting operations and sales), later stage (expansion) and mezzanine stage (preparing to list).',
'**Growth capital** takes minority stakes in established companies that need funds to expand.',
'**Exits**: trade sale to a strategic buyer, IPO, sale to another private equity firm, recapitalization (not a full exit) and write-off.',
'**Private debt**: direct lending (senior loans, usually floating rate), mezzanine debt (subordinated, often with equity features), venture debt and distressed debt.',
'Private equity sits highest on risk and return, mezzanine in the middle and senior direct lending lowest. Spreading commitments across **vintage years** diversifies timing risk.'],
trap: ['A recapitalization returns cash to the fund through new borrowing by the company; the fund still owns it.', 'Mezzanine-stage venture financing and mezzanine debt are different things.'],
qs: [
['Private capital concepts', 'A fund finances a company that has a working prototype but no commercial sales, to pay for product development and early marketing. This is best described as:', 'seed-stage venture capital', 'a leveraged buyout', 'mezzanine-stage financing', 'Funding at the prototype stage, before commercial sales, is seed capital. Buyouts target mature companies, and mezzanine-stage financing prepares a company for listing.',
  ['A leveraged buyout uses debt to acquire an established company with steady cash flow, not one without sales.', 'Mezzanine-stage financing comes late, to prepare a company that is already selling for a public offering.']],
['Private capital concepts', 'A private equity firm sells a portfolio company to a large competitor in the same industry. This exit is best described as:', 'a trade sale', 'a secondary sale', 'a recapitalization', 'A sale to a strategic buyer in the industry is a trade sale. A secondary sale goes to another financial buyer, and a recapitalization leaves ownership with the fund.',
  ['In a secondary sale the buyer is another private equity firm or financial investor, not a company in the industry.', 'In a recapitalization the company borrows to pay the fund a dividend and the fund keeps its ownership.']]],
st: [['Private capital concepts', [
'A leveraged buyout uses a high proportion of debt to acquire an established company.',
'Mezzanine debt ranks below senior debt and often includes warrants or conversion rights.',
'Diversifying across vintage years reduces the risk of committing all capital at an unfavorable point in the cycle.'], [
['Venture capital funds mainly invest in mature companies with stable cash flows.', 'Venture capital targets young companies with high growth potential and uncertain cash flows.'],
['A recapitalization is a complete exit in which the fund sells all of its shares.', 'The company borrows to pay the fund a dividend, and the fund keeps its ownership.'],
['Senior direct lending is expected to earn a higher return than private equity.', 'Senior loans carry less risk and a lower expected return than equity.']]]] },

/* 4 */
{ t: 'Real Estate and Infrastructure',
gist: 'Real assets produce income from physical property and essential services. Returns come from rent or tolls plus changes in value, and the route into the asset class shapes liquidity and control.',
pts: [
'**Real estate** can be held as equity or debt, privately or publicly. Direct ownership gives control and tax benefits but is illiquid and lumpy.',
'**REITs** are listed companies that own property or mortgages, pay out most of their income, and offer liquidity and diversification.',
'**Strategies**, by rising risk: core (stable, leased properties), core-plus, value-add (refurbishment or re-letting) and opportunistic (development, distressed assets).',
'**Valuation**: value = net operating income ÷ capitalization rate. A lower cap rate means a higher price.',
'**Infrastructure**: long-lived assets with stable, often regulated cash flows. Economic infrastructure covers transport, utilities and energy; social infrastructure covers schools and hospitals.',
'**Brownfield** investments are operating assets with predictable income. **Greenfield** investments have to be built and carry construction and demand risk.'],
f: [['Property value', 'net operating income ÷ capitalization rate']],
trap: ['Net operating income is before financing costs and income tax.', 'Listed REIT prices move with the stock market in the short run, even though the properties are the same.'],
qs: [
['Real asset concepts', 'A fund buys an operating toll road that has ten years of traffic history. This investment is best described as:', 'a brownfield investment in economic infrastructure', 'a greenfield investment in economic infrastructure', 'a brownfield investment in social infrastructure', 'The asset already exists and generates cash, so it is brownfield. Transport assets are economic infrastructure; social infrastructure covers facilities such as schools and hospitals.',
  ['A greenfield investment is an asset still to be built, with construction risk and no operating history.', 'Social infrastructure means facilities such as schools, hospitals and prisons. A toll road is a transport asset.']],
['Real asset concepts', 'A real estate fund buys land and constructs new office buildings to sell on completion. Its strategy is best described as:', 'opportunistic', 'core', 'core-plus', 'Development carries construction, leasing and market risk, the highest on the risk scale. Core strategies hold stable, fully leased properties for income.',
  ['Core strategies own finished, well-leased buildings in prime locations for steady income.', 'Core-plus adds modest risk to a core property, such as light renovation or re-leasing, not development from bare land.']]],
st: [['Real asset concepts', [
'A lower capitalization rate implies a higher value for a property with a given net operating income.',
'Publicly traded REITs offer more liquidity than direct ownership of property.',
'Greenfield infrastructure investments carry construction risk.'], [
['Core real estate strategies focus on development projects and distressed properties.', 'Those are opportunistic strategies; core strategies hold stable, income-producing properties.'],
['Net operating income is calculated after deducting interest on the property’s mortgage.', 'It is calculated before financing costs.'],
['Hospitals and schools are examples of economic infrastructure.', 'They are social infrastructure; economic infrastructure includes transport, utilities and energy.']]]],
gen: [
['Property valuation', (R) => {
  const noi = R.int(10, 80) / 10, cap = R.step(0.04, 0.08, 0.005), v = noi / cap;
  return { q: `An office building is expected to produce net operating income of $${F.n(noi, 1)} million next year. Comparable properties sell at a capitalization rate of ${F.pct(cap, 1)}. The estimated value of the building is closest to:`,
    a: `$${F.n(v, 1)} million`, w: [`$${F.n(noi / (1 + cap), 1)} million`, `$${F.n(noi * (1 + cap) * 10, 1)} million`],
    e: ['Value = net operating income ÷ capitalization rate.', `= ${F.n(noi, 1)} ÷ ${F.n(cap, 3)} = $${F.n(v, 1)} million.`, 'If cap rates rise, the same income is worth less.'] };
}]] },

/* 5 */
{ t: 'Natural Resources',
gist: 'Commodities, farmland and timberland are valued for inflation protection and diversification. Commodity exposure usually comes through futures, so the shape of the futures curve drives much of the return.',
pts: [
'**Commodities** are hard (metals, energy) or soft (agricultural). They pay no income; returns come from price changes.',
'**Futures return** = spot price return + roll yield + collateral yield.',
'**Backwardation** (futures below spot) gives a positive roll yield; **contango** (futures above spot) gives a negative one.',
'**Futures price** ≈ spot × (1 + r) + storage costs − convenience yield. A high convenience yield, when inventories are scarce, produces backwardation.',
'**Timberland** earns from tree growth, and harvests can be delayed when prices are low. **Farmland** earns from crops or rent and has little such flexibility.',
'Natural resources tend to do well when inflation is high and have low correlation with stocks and bonds.'],
f: [['Commodity futures price', 'F ≈ S × (1 + r) + storage costs − convenience yield'], ['Futures return', 'spot return + roll yield + collateral yield']],
trap: ['Contango costs the long investor at each roll, even if the spot price does not move.', 'The convenience yield is a benefit of holding the physical commodity, so it lowers the futures price.'],
qs: [
['Natural resource concepts', 'A commodity’s futures prices are below its spot price. An investor who holds long futures and rolls them forward will most likely earn a roll yield that is:', 'positive', 'negative', 'zero', 'In backwardation the investor sells the expiring contract at a higher price than she pays for the next one, so each roll adds to return.',
  ['A negative roll yield comes from contango, where futures prices are above the spot price.', 'The roll yield would be zero only if futures and spot prices were the same.']],
['Natural resource concepts', 'Compared with farmland, a distinctive advantage of timberland is that:', 'the harvest can be delayed while the trees continue to grow', 'the land pays a contractual fixed coupon', 'its returns are unaffected by commodity prices', 'Timber can be stored “on the stump”: if prices are low, the owner waits and the trees gain volume. Crops must be harvested when they are ready.',
  ['Timberland income comes from selling wood and from the land’s value. None of it is contractual or fixed.', 'Timber prices drive its returns, so it is exposed to commodity prices just as farmland is.']]],
st: [['Natural resource concepts', [
'Collateral yield is the interest earned on the cash posted to support a futures position.',
'A high convenience yield tends to push a commodity market into backwardation.',
'Commodity investments have historically offered some protection against unexpected inflation.'], [
['When a market is in contango, long futures investors earn a positive roll yield.', 'In contango the next contract costs more than the expiring one, so the roll yield is negative.'],
['Storage costs reduce the futures price of a commodity.', 'Storage costs are a cost of carry and raise the futures price.'],
['Physical commodities provide investors with regular income payments.', 'They pay no income; returns come from price changes.']]]],
gen: [
['Commodity futures pricing', (R) => {
  const s = R.int(40, 120), r = R.step(0.02, 0.06, 0.005), st = R.step(0.5, 4, 0.5), cy = R.step(0.5, 6, 0.5), f = s * (1 + r) + st - cy;
  if (st === cy) return null;
  return { q: `A commodity’s spot price is $${s}. The one-year risk-free rate is ${F.pct(r, 1)}. Storage costs payable at the end of the year are ${U(st)}, and the convenience yield is worth ${U(cy)} at the end of the year. The one-year futures price is closest to:`,
    a: U(f), w: [U(s * (1 + r) - st + cy), U(s * (1 + r)), U(s + st - cy)],
    e: [`Financing: ${s} × ${F.n(1 + r, 3)} = ${F.n(s * (1 + r))}.`, `Add storage costs and subtract the convenience yield: ${F.n(s * (1 + r))} + ${F.n(st)} − ${F.n(cy)} = ${U(f)}.`, `The futures price is ${f < s ? 'below spot, so the market is in backwardation' : 'above spot, so the market is in contango'}.`] };
}],
['Commodity futures returns', (R) => {
  const sp = R.int(-6, 10), roll = R.pick([-5, -4, -3, -2, 2, 3, 4]), col = R.step(1, 5, 0.5);
  return { q: `Over a year, a commodity’s spot price changes by ${P(sp, 1)}, rolling the futures position contributes ${P(roll, 1)}, and the cash collateral earns ${P(col, 1)}. The total return on the fully collateralized futures position is closest to:`,
    a: P(sp + roll + col, 1), w: [P(sp + col, 1), P(sp - roll + col, 1), P(sp + roll, 1)],
    e: ['Total return = spot return + roll yield + collateral yield.', `= ${F.n(sp, 1)} + (${F.n(roll, 1)}) + ${F.n(col, 1)} = ${P(sp + roll + col, 1)}.`, `The ${roll < 0 ? 'negative roll yield shows a market in contango' : 'positive roll yield shows a market in backwardation'}.`] };
}]] },

/* 6 */
{ t: 'Hedge Funds',
gist: 'Hedge funds are private pools free to use leverage, short selling and derivatives. What defines each one is its strategy, and the terms on which investors can get their money back.',
pts: [
'**Equity hedge**: long/short equity, market neutral, short bias and fundamental strategies. Returns come from stock selection.',
'**Event-driven**: merger arbitrage (typically long the target and short the acquirer), distressed and restructuring, activist, and special situations.',
'**Relative value**: convertible arbitrage, fixed-income arbitrage and volatility strategies that exploit pricing gaps between related securities.',
'**Opportunistic**: global macro and managed futures take top-down views across markets.',
'**Multi-manager**: funds of funds and multi-strategy funds diversify across strategies, at the cost of extra fees for funds of funds.',
'**Structure and terms**: a **master–feeder** structure pools onshore and offshore investors into one portfolio. Lockups, notice periods and gates restrict redemptions. Hedge fund indexes suffer from survivorship and backfill bias.'],
trap: ['Market neutral means little net exposure to the market, not no risk.', 'Index returns for hedge funds are biased upward because failed funds drop out and successful ones backfill their history.'],
qs: [
['Hedge fund concepts', 'After a takeover is announced, a hedge fund buys shares of the target company and sells short shares of the acquirer. This strategy is best described as:', 'merger arbitrage', 'convertible arbitrage', 'global macro', 'The fund aims to capture the gap between the target’s market price and the offer value, a classic event-driven strategy. Its main risk is that the deal fails.',
  ['Convertible arbitrage buys a convertible bond and sells short the same company’s shares.', 'Global macro takes positions on economies, interest rates and currencies, not on one announced deal.']],
['Hedge fund concepts', 'A hedge fund sets up one onshore fund and one offshore fund that both invest all their assets in a single trading vehicle. This arrangement is best described as:', 'a master–feeder structure', 'a fund of funds', 'a deal-by-deal waterfall', 'The feeder funds accept different types of investor for tax and regulatory reasons, and the master fund holds the combined portfolio, which gives economies of scale.',
  ['A fund of funds invests in several hedge funds run by different managers, not in one trading vehicle of its own.', 'A waterfall sets the order in which profits are shared between investors and the manager. It is not a legal structure.']]],
st: [['Hedge fund concepts', [
'A market-neutral equity strategy aims to have little net exposure to overall market moves.',
'Global macro funds take positions based on views about economies, interest rates and currencies.',
'A lockup period is a time after investing during which withdrawals are not allowed.'], [
['Convertible arbitrage is an event-driven strategy based on announced mergers.', 'It is a relative value strategy; merger arbitrage is the event-driven one.'],
['Survivorship bias causes hedge fund index returns to be understated.', 'Poor performers leave the index, so the returns of the survivors overstate typical results.'],
['Hedge funds are generally more heavily regulated than mutual funds.', 'They are lightly regulated private vehicles open only to qualified investors.']]]] },

/* 7 */
{ t: 'Introduction to Digital Assets',
gist: 'Digital assets live on distributed ledgers instead of on an intermediary’s books. Know how the ledger reaches agreement, the main kinds of asset, how to get exposure and why the risks are unusual.',
pts: [
'**Distributed ledger technology**: a database shared across a network. In a **blockchain**, transactions are grouped into blocks that are cryptographically linked.',
'**Consensus**: proof of work relies on miners solving energy-intensive puzzles; proof of stake relies on validators who pledge their own coins.',
'**Permissionless** networks are open to anyone; **permissioned** networks restrict who can take part.',
'**Cryptocurrencies**: Bitcoin and altcoins such as Ether, which supports **smart contracts**. **Stablecoins** aim to hold a fixed value. **Central bank digital currencies** are issued by central banks.',
'**Tokens**: non-fungible tokens are unique; security tokens represent ownership of assets; utility tokens pay for network services; governance tokens carry votes.',
'**Exposure**: direct ownership through a wallet and an exchange, or indirect through trusts, futures, exchange-traded products and related shares.',
'**Risks**: extreme volatility, fraud and theft, lost keys, uncertain regulation, and no cash flows on which to base a valuation.'],
trap: ['Bitcoin has a capped supply; many other digital assets do not.', 'A stablecoin is only as stable as the reserves or mechanism behind it.'],
qs: [
['Digital asset concepts', 'On a blockchain, participants must lock up their own coins as collateral to earn the right to validate transactions. The consensus mechanism is best described as:', 'proof of stake', 'proof of work', 'a permissioned ledger', 'Validators who pledge coins and can lose them for dishonest behavior describe proof of stake. Proof of work uses computing power to solve puzzles.',
  ['Proof of work has miners compete with computing power to solve a puzzle. They do not pledge coins.', 'A permissioned ledger restricts who may take part. That is a matter of access, not a way of reaching consensus.']],
['Digital asset concepts', 'An investor wants exposure to Bitcoin without holding private keys or using a crypto exchange. The most suitable approach is:', 'buying an exchange-traded product that holds or tracks Bitcoin', 'opening a wallet on a decentralized exchange', 'becoming a validator on the Bitcoin network', 'Indirect vehicles give price exposure through ordinary brokerage accounts and avoid custody of keys. A wallet and exchange account are direct ownership.',
  ['A wallet means holding private keys and owning the asset directly, which is what the investor wants to avoid.', 'Bitcoin uses proof of work, so taking part means mining with specialized equipment, a direct and technical involvement.']]],
st: [['Digital asset concepts', [
'A smart contract is a program on a blockchain that executes automatically when its conditions are met.',
'A non-fungible token represents a unique asset and is not interchangeable with another token.',
'Proof of work requires far more energy than proof of stake.'], [
['A permissionless blockchain restricts participation to approved members.', 'A permissionless network is open to anyone; restricted networks are permissioned.'],
['Stablecoins are designed to have higher price volatility than other cryptocurrencies.', 'They are designed to keep a stable value, usually by reference to a currency.'],
['Cryptocurrencies are valued by discounting the cash flows they pay to holders.', 'Most pay no cash flows, which is why valuing them is so difficult.']]]] }

] });
})();
