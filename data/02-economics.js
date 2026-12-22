/* Topic 2 — Economics (6–9% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';

CFA.add({ id: 'ec', name: 'Economics', short: 'Econ', w: [6, 9], s: 1,
mods: [

/* 1 */
{ t: 'The Firm and Market Structures',
gist: 'How many sellers there are, how similar their products are and how hard it is to enter decide a firm’s pricing power, from none in perfect competition to full control in monopoly.',
pts: [
'**Breakeven** is where price equals average total cost. **Shutdown** in the short run is where price falls below average variable cost. In between, the firm operates now and exits in the long run.',
'Every firm maximizes profit where **marginal revenue = marginal cost**. In perfect competition price = MR = MC and long-run economic profit is zero.',
'**Monopolistic competition**: many firms, differentiated products, downward-sloping demand, heavy advertising, zero economic profit in the long run.',
'**Oligopoly**: a few interdependent firms. Models: kinked demand (rivals match price cuts, not rises), Cournot (firms choose quantities), Stackelberg (a leader moves first), Nash equilibrium. Collusion pays, but each member is tempted to cheat.',
'**Monopoly**: one seller behind high barriers, price above marginal cost. Price discrimination raises profit further.',
'**Concentration**: the N-firm ratio adds the largest firms’ shares; the **HHI** adds their squared shares and rises when large firms merge. Neither measures barriers to entry.'],
f: [['Profit maximization', 'MR = MC'], ['Herfindahl–Hirschman Index', 'HHI = Σ (market share_{i})^{2}']],
trap: ['Zero economic profit still means a normal accounting profit.', 'A merger among the top firms can leave the concentration ratio unchanged while the HHI jumps.'],
qs: [
['Market structure concepts', 'A firm’s price is above its average variable cost but below its average total cost. The firm should most likely:', 'keep operating in the short run and exit in the long run', 'shut down immediately', 'keep operating in both the short run and the long run', 'Revenue covers variable cost and part of fixed cost, so operating loses less than shutting down in the short run. In the long run all costs are variable, and a price below average total cost means exit.',
  ['Shutting down is right only when price is below average variable cost. Here revenue still covers variable cost and part of fixed cost.', 'In the long run every cost can be avoided, so a price that stays below average total cost means leaving the industry.']],
['Market structure concepts', 'An industry has a few large firms selling similar products. Each believes rivals will match a price cut but will not follow a price increase. This is best described by:', 'the kinked demand curve model of oligopoly', 'the Cournot model of oligopoly', 'monopolistic competition', 'Asymmetric reactions (cuts matched, increases ignored) give a demand curve with a kink at the current price, which explains sticky prices. Cournot firms compete on quantity, and monopolistic competition has many firms.',
  ['Cournot firms choose quantities and take rivals’ output as given. The model says nothing about matching price cuts.', 'Monopolistic competition has many small firms with differentiated products, each too small for rivals to react to.']]],
st: [['Market structure concepts', [
'In perfect competition, each firm faces a horizontal demand curve and price equals marginal revenue.',
'In the long run, firms in monopolistic competition earn zero economic profit.',
'A profit-maximizing monopolist produces the quantity at which marginal revenue equals marginal cost.'], [
['A firm should shut down in the short run whenever price is below average total cost.', 'The shutdown point is average variable cost. Between the two, operating still covers part of fixed cost.'],
['The Herfindahl–Hirschman Index is unchanged when two of the largest firms merge.', 'Shares are squared, so the HHI rises on a merger. It is the concentration ratio that can miss mergers among the top firms.'],
['Under monopolistic competition, firms sell identical products.', 'Their products are differentiated. Identical products describe perfect competition.']]]],
gen: [
['Concentration measures', (R) => {
  const s = [R.int(22, 34), R.int(16, 21), R.int(10, 15), R.int(5, 9)], hhi = M.sum(s.map(x => x * x)) / 10000, cr = M.sum(s) / 100, k = R.bool();
  return { q: `The four largest firms in an industry have market shares of ${s.join('%, ')}%. ${k ? 'The Herfindahl–Hirschman Index based on these four firms' : 'The four-firm concentration ratio'} is closest to:`,
    a: k ? F.n(hhi, 4) : F.pct(cr, 0), w: k ? [F.n(cr, 4), F.n(cr * cr, 4)] : [F.pct(M.sum(s.slice(0, 3)) / 100, 0), F.pct(hhi, 0)],
    e: [`Concentration ratio = sum of the shares = ${s.join(' + ')} = ${F.pct(cr, 0)}.`,
      `HHI = sum of the squared shares = ${s.map(x => F.n(x / 100, 2) + '²').join(' + ')} = ${F.n(hhi, 4)}.`,
      'Squaring gives large firms more weight, which is why the HHI reacts to mergers and the simple ratio may not.'] };
}]] },

/* 2 */
{ t: 'Understanding Business Cycles',
gist: 'Economies expand and contract around a trend. Each phase leaves fingerprints on inventories, hiring, credit and economic indicators, and analysts read those to work out where the cycle stands.',
pts: [
'**Phases**: recovery, expansion, slowdown, contraction, with a peak and a trough between them.',
'**Credit cycles** are longer and deeper than business cycles. Loose lending amplifies booms, especially in property; tight lending deepens downturns.',
'**Inventories**: the inventory-to-sales ratio rises as a contraction begins (sales fall first) and falls in early recovery (sales rise first).',
'**Labor and capital**: firms change hours and overtime before headcount, so employment lags. Orders for new equipment are cut early in a slowdown. Spending on durable goods is the most cyclical part of consumption.',
'**Leading** indicators: new orders, building permits, stock prices, the yield curve, weekly hours, consumer expectations. **Coincident**: industrial production, payrolls, real income, sales. **Lagging**: duration of unemployment, inventory-to-sales ratio, unit labor costs, bank lending rates.'],
trap: ['The unemployment rate lags the cycle. It keeps rising after the trough and falling after the peak.', 'Stock prices lead; industrial production is coincident.'],
qs: [
['Business cycle concepts', 'Which of the following is most likely a leading economic indicator?', 'Building permits for new private housing', 'Industrial production', 'The average duration of unemployment', 'Permits are issued before construction and spending occur, so they turn ahead of the economy. Industrial production moves with the cycle, and the duration of unemployment turns after it.',
  ['Industrial production moves with the economy, which makes it a coincident indicator.', 'The average duration of unemployment keeps rising after a downturn has ended, so it is a lagging indicator.']],
['Business cycle concepts', 'As an economy first moves from slowdown into contraction, the inventory-to-sales ratio most likely:', 'rises, because sales fall before production is cut', 'falls, because firms sell inventory at a discount', 'stays the same, because production follows sales immediately', 'Sales weaken first and firms take time to cut output, so unsold goods build up and the ratio rises. It falls again early in the recovery, when sales pick up ahead of production.',
  ['Discounting takes time to clear stock. At the start of a contraction sales drop faster than inventories, so the ratio goes up.', 'Production plans take time to change, so output does not follow sales immediately.']]],
st: [['Business cycle concepts', [
'Credit cycles tend to be longer and more severe than business cycles.',
'Firms typically adjust hours and overtime before changing the number of employees.',
'Spending on durable goods is more cyclical than spending on services.'], [
['The unemployment rate is a leading indicator of the business cycle.', 'It lags: firms are slow to hire in a recovery and slow to lay off after the peak.'],
['During the early recovery the inventory-to-sales ratio typically rises sharply.', 'Sales pick up before production does, so the ratio falls.'],
['Stock prices are classified as a lagging economic indicator.', 'Share prices anticipate earnings and activity, so they are a leading indicator.']]]] },

/* 3 */
{ t: 'Fiscal Policy',
gist: 'Governments steer demand through spending and taxes. Know the tools, how the multiplier works, why policy can be slow or self-defeating, and when debt becomes a concern.',
pts: [
'**Expansionary** policy raises spending or cuts taxes and widens the deficit; **contractionary** policy does the reverse.',
'**Tools**: transfer payments, current spending and capital spending; direct taxes (income, wealth, profits) and indirect taxes (sales, excise), which can be changed quickly.',
'**Fiscal multiplier** = 1 ÷ [1 − MPC × (1 − t)]. A higher tax rate or a lower propensity to consume shrinks it.',
'**Automatic stabilizers** such as unemployment benefits and progressive taxes work without new decisions. Discretionary policy suffers **recognition, action and impact lags**.',
'Limits: **crowding out** (government borrowing raises rates and displaces private investment) and **Ricardian equivalence** (households save a tax cut to pay expected future taxes).',
'Debt is harder to sustain when the real interest rate on it exceeds real GDP growth.'],
f: [['Fiscal multiplier', '1 ÷ [1 − MPC × (1 − t)]'], ['Disposable income', 'Y × (1 − t)']],
trap: ['A bigger budget surplus is contractionary, even if it sounds like good news.', 'Judge the policy stance by the structural, cyclically adjusted balance, not the headline deficit.'],
qs: [
['Fiscal policy concepts', 'A government cuts taxes and funds the cut by borrowing. Households expect higher taxes later and save the whole tax cut. This outcome best illustrates:', 'Ricardian equivalence', 'crowding out', 'an automatic stabilizer', 'If households see through the government budget and save the cut to pay the future tax bill, demand does not change. Crowding out works through higher interest rates, and automatic stabilizers need no policy decision at all.',
  ['Crowding out works through government borrowing that raises interest rates and cuts private investment, not through households saving more.', 'An automatic stabilizer needs no new decision. A tax cut passed by the government is a discretionary measure.']],
['Fiscal policy concepts', 'Which of the following is most likely an automatic stabilizer?', 'Unemployment benefits that rise as the economy weakens', 'A newly legislated infrastructure program', 'A cut in the central bank’s policy rate', 'Automatic stabilizers respond to the cycle without new decisions. A new spending program is discretionary fiscal policy, and a rate cut is monetary policy.',
  ['A new program needs legislation, which makes it discretionary fiscal policy.', 'A rate cut is a monetary policy decision by the central bank, not a fiscal mechanism.']]],
st: [['Fiscal policy concepts', [
'Indirect taxes such as sales taxes can be changed quickly and affect spending almost immediately.',
'Crowding out occurs when government borrowing pushes up interest rates and reduces private investment.',
'The impact lag is the time between enacting a fiscal measure and its effect on the economy.'], [
['An increase in the budget surplus is an expansionary fiscal action.', 'A larger surplus withdraws demand from the economy, so it is contractionary.'],
['Automatic stabilizers require new legislation each time the economy slows.', 'They operate without any new decision, which is why they avoid the recognition and action lags.'],
['A higher tax rate increases the fiscal multiplier.', 'It reduces the multiplier, because more of each extra unit of income leaks away in tax.']]]],
gen: [
['Fiscal multiplier', (R) => {
  const mpc = R.step(0.6, 0.9, 0.05), t = R.step(0.15, 0.4, 0.05), g = R.int(2, 10) * 10, mult = 1 / (1 - mpc * (1 - t));
  return { q: `In an economy the marginal propensity to consume is ${F.n(mpc)} and the tax rate is ${F.pct(t, 0)}. Government spending rises by ${g} billion. Using the fiscal multiplier, the eventual increase in total output is closest to:`,
    a: F.n(mult * g, 1) + ' billion', w: [F.n(g / (1 - mpc), 1) + ' billion', F.n(g / (1 - t), 1) + ' billion', F.n(g * (1 + mpc * (1 - t)), 1) + ' billion'],
    e: [`Multiplier = 1 ÷ [1 − MPC × (1 − t)] = 1 ÷ [1 − ${F.n(mpc)} × ${F.n(1 - t)}] = 1 ÷ ${F.n(1 - mpc * (1 - t), 4)} = ${F.n(mult, 3)}.`,
      `Change in output = ${F.n(mult, 3)} × ${g} = ${F.n(mult * g, 1)} billion.`,
      `Ignoring taxes gives 1 ÷ (1 − MPC) = ${F.n(1 / (1 - mpc), 2)}, which overstates the effect.`] };
}]] },

/* 4 */
{ t: 'Monetary Policy',
gist: 'Central banks pursue price stability by moving a policy rate that feeds through to lending rates, asset prices, expectations and the currency. Their power depends on credibility and has limits.',
pts: [
'**Central bank roles**: sole issuer of currency, banker to the government and to banks, lender of last resort, supervisor of the payments system, holder of reserves, and conductor of monetary policy.',
'**Tools**: open market operations, the policy rate, and reserve requirements.',
'**Transmission**: the policy rate moves market rates, asset prices, expectations and the exchange rate, which move demand and then inflation.',
'An effective central bank is **independent, credible and transparent**. Most target inflation near 2%.',
'**Neutral rate** = trend real growth + inflation target. A policy rate above neutral is contractionary; below is expansionary.',
'**Limits**: a liquidity trap, deflation, and banks that will not lend. Pegging the exchange rate means importing the anchor country’s monetary policy.'],
f: [['Neutral policy rate', 'trend real growth rate + inflation target']],
trap: ['Easy fiscal policy combined with tight monetary policy raises interest rates and tilts demand toward the public sector.', 'A central bank cannot control the money supply and the exchange rate at the same time when capital moves freely.'],
qs: [
['Monetary policy concepts', 'A government expands fiscal policy while the central bank tightens monetary policy. The most likely result is:', 'higher interest rates and a larger government share of total demand', 'lower interest rates and a larger private-sector share of total demand', 'lower interest rates and a clear fall in total demand', 'Fiscal stimulus adds public demand, while tighter money raises rates and holds back private spending. Output may still rise, but the mix shifts toward the government.',
  ['This is what easy monetary policy combined with tight fiscal policy would produce: the reverse of the mix described.', 'Tight money raises interest rates, and the fiscal expansion works against any fall in demand.']],
['Monetary policy concepts', 'A central bank commits to keeping its currency within a narrow band against the euro. With free capital movement, it most likely gives up:', 'an independent monetary policy', 'the ability to hold foreign exchange reserves', 'its role as lender of last resort', 'Defending the band means matching interest rates to those of the anchor currency, so domestic conditions can no longer drive policy. Reserves are still needed, in fact more so.',
  ['Reserves are the tool used to defend the band, so the central bank needs more of them, not fewer.', 'It can still support banks in a crisis, within the limits of the band. What it gives up is setting interest rates for domestic goals.']]],
st: [['Monetary policy concepts', [
'Open market purchases of securities by the central bank add reserves to the banking system.',
'A policy rate above the neutral rate indicates a contractionary stance.',
'In a liquidity trap, further increases in the money supply have little effect on demand.'], [
['Operational independence means the central bank sets its own inflation target.', 'Operational independence is freedom to choose how to meet a target; setting the target itself is target independence.'],
['Raising reserve requirements increases the amount banks can lend.', 'Higher required reserves leave banks less to lend and shrink the money multiplier.'],
['The neutral policy rate equals the inflation target alone.', 'It also includes trend real growth: neutral rate = trend real growth + inflation target.']]]],
gen: [
['Neutral rate and policy stance', (R) => {
  const g = R.step(1, 3, 0.25), pi = R.step(1.5, 3, 0.25), n = g + pi, pr = n + R.pick([-2, -1.5, -1, 1, 1.5, 2]), up = pr > n;
  return { q: `An economy’s trend real growth rate is ${P(g)} and the central bank’s inflation target is ${P(pi)}. The policy rate is ${P(pr)}. Monetary policy is best described as:`,
    a: `${up ? 'contractionary' : 'expansionary'}, because the policy rate is ${up ? 'above' : 'below'} the neutral rate of ${P(n)}`,
    w: [`${up ? 'expansionary' : 'contractionary'}, because the policy rate is ${up ? 'above' : 'below'} the neutral rate of ${P(n)}`, `${pr > pi ? 'contractionary' : 'expansionary'}, because the policy rate is ${pr > pi ? 'above' : 'below'} the neutral rate of ${P(pi)}`],
    e: [`Neutral rate = trend real growth + inflation target = ${P(g)} + ${P(pi)} = ${P(n)}.`,
      `The policy rate of ${P(pr)} is ${up ? 'above' : 'below'} neutral, so policy is ${up ? 'contractionary' : 'expansionary'}.`,
      'The inflation target on its own is not the neutral rate.'] };
}]] },

/* 5 */
{ t: 'Introduction to Geopolitics',
gist: 'Politics between countries shapes trade, capital flows and risk premiums. The curriculum gives a vocabulary for it: who the actors are, how cooperative and how globalized they are, what tools they use, and how to size up geopolitical risk.',
pts: [
'**Actors**: state actors (governments) and non-state actors (companies, NGOs, individuals). Countries are more or less **cooperative** depending on national interest, resources, standards and soft power.',
'**Globalization** is driven by profit, access to resources and markets; **nationalism** promotes a country’s own interests and limits cooperation.',
'**Four archetypes**: autarky (non-cooperative, nationalist), hegemony (non-cooperative, globalized), bilateralism (cooperative, one partner at a time), multilateralism (cooperative, globalized).',
'**Tools**: national security (conflict, espionage, alliances), economic (trade agreements, nationalization), and financial (sanctions, capital controls, currency arrangements).',
'**Risk types**: event risk (a known date, such as an election), exogenous risk (sudden, such as a war), thematic risk (evolving, such as climate or cyber threats). Assess each by likelihood, velocity and size of impact.',
'**Institutions**: the IMF supports monetary cooperation and lends to countries with balance-of-payments problems; the World Bank funds development; the WTO sets trade rules and settles disputes.'],
trap: ['A scheduled election is event risk; an unexpected coup is exogenous risk.', 'Hegemony is globalized but not cooperative: the country trades widely on its own terms.'],
qs: [
['Geopolitics concepts', 'A country joins broad trade agreements, takes part in rule-making bodies and trades freely with many partners. This behavior best fits the archetype of:', 'multilateralism', 'bilateralism', 'hegemony', 'Cooperative and highly globalized describes multilateralism. Bilateralism works one partner at a time, and a hegemon is globalized but sets the terms instead of cooperating.',
  ['Bilateralism means cooperating with one partner at a time, not through broad agreements and rule-making bodies.', 'A hegemon is highly globalized but not cooperative: it sets terms for others instead of joining shared rules.']],
['Geopolitics concepts', 'A national election whose date has been known for two years is best classified as:', 'event risk', 'exogenous risk', 'thematic risk', 'Event risk is tied to a date known in advance. Exogenous risks arrive without warning, and thematic risks develop over long periods.',
  ['Exogenous risks are sudden and unanticipated, such as an unexpected conflict or a natural disaster.', 'Thematic risks build up over years, as climate change and cyber threats do, and have no set date.']]],
st: [['Geopolitics concepts', [
'Financial tools of geopolitics include sanctions and restrictions on capital flows.',
'A geopolitical risk with high velocity affects investment portfolios quickly.',
'The World Trade Organization provides a forum for negotiating trade rules and settling disputes.'], [
['Autarky describes a country that is highly cooperative and highly globalized.', 'Autarky is the opposite: self-sufficient, nationalist and non-cooperative.'],
['Thematic risks are sudden events that no one anticipated.', 'Sudden, unanticipated events are exogenous risks; thematic risks evolve over time.'],
['The International Monetary Fund’s main role is to finance long-term development projects in poor countries.', 'That is the World Bank’s role. The IMF supports monetary cooperation and lends to countries with balance-of-payments difficulties.']]]] },

/* 6 */
{ t: 'International Trade',
gist: 'Trade raises total welfare but creates winners and losers. Know what each trade barrier does to prices and who captures the gains, and the ladder of regional integration.',
pts: [
'**Benefits**: specialization, economies of scale, variety and competition. **Costs**: job losses and lower incomes in industries that compete with imports.',
'**Tariff**: raises the domestic price, helps domestic producers, hurts consumers, gives the government revenue, and leaves a deadweight loss.',
'**Quota**: limits quantity. The extra profit (quota rent) goes to whoever holds the import licenses, possibly foreign exporters. A **voluntary export restraint** hands the rents to the exporting country.',
'**Export subsidies** raise the domestic price in the exporting country and cost its taxpayers.',
'**Integration ladder**: free trade area → customs union (common external tariff) → common market (free movement of labor and capital) → economic union (common institutions and policy) → monetary union (single currency).',
'A bloc causes **trade creation** (cheaper member replaces costly domestic output) and **trade diversion** (costlier member replaces cheaper outsider).'],
trap: ['With a quota, the government collects nothing unless it sells the licenses.', 'A customs union adds a common external tariff; free movement of labor arrives only with a common market.'],
qs: [
['Trade concepts', 'A group of countries removes all barriers to trade among themselves and adopts a common tariff on imports from outside, but keeps restrictions on the movement of labor. The arrangement is best described as a:', 'customs union', 'free trade area', 'common market', 'Free internal trade plus a common external tariff defines a customs union. A free trade area has no common external tariff, and a common market would also free the movement of labor and capital.',
  ['In a free trade area each member keeps its own tariffs on outsiders. There is no common external tariff.', 'A common market goes one step further and lets labor and capital move freely as well.']],
['Trade concepts', 'Compared with a tariff that reduces imports by the same amount, an import quota most likely differs in that:', 'the government may collect no revenue, with the gain going to license holders', 'domestic consumers pay a lower price', 'domestic producers lose instead of gain', 'Both raise the domestic price and help domestic producers. The difference is who captures the price gap: tariff revenue goes to the government, while quota rents go to whoever holds the import licenses.',
  ['A quota that cuts imports by the same amount raises the domestic price just as the tariff does.', 'Domestic producers gain under both, because the higher price lets them sell more at a better margin.']]],
st: [['Trade concepts', [
'A tariff raises the domestic price of the imported good and reduces consumer surplus.',
'Trade diversion occurs when a trading bloc shifts purchases from a low-cost outside producer to a higher-cost member.',
'A monetary union adds a common currency to the features of an economic union.'], [
['A voluntary export restraint transfers the quota rents to the importing country’s government.', 'The exporting country limits its own exports, so its producers capture the rents.'],
['A free trade area sets a common tariff on goods from non-member countries.', 'Members keep their own external tariffs; a common external tariff defines a customs union.'],
['Tariffs increase the importing country’s total welfare whenever domestic producers gain.', 'Producer gains and tariff revenue are outweighed by the consumer loss in a small country, leaving a deadweight loss.']]]] },

/* 7 */
{ t: 'Capital Flows and the FX Market',
gist: 'Currencies trade in the world’s largest market. Who trades and why, how regimes differ, and how a country’s trade balance is tied to its saving and capital flows are the core ideas.',
pts: [
'**Participants**: sell side (dealing banks) and buy side (companies, real money funds, hedge funds, retail, governments, central banks, sovereign wealth funds).',
'**Real exchange rate** = nominal rate × foreign price level ÷ domestic price level. It measures relative purchasing power.',
'**Spot** settles in two days for most pairs; **forwards** settle later and are used to hedge; an **FX swap** combines a spot and a forward to roll a position.',
'**Regimes**, from rigid to free: no separate currency (dollarization, monetary union), currency board, fixed peg, target zone, crawling peg, managed float, independent float.',
'**Trade and capital flows**: X − M = (S − I) + (T − G). A trade deficit means the country invests and spends more than it saves and must import capital.',
'Capital flows, not trade flows, dominate exchange rate moves in the short run.'],
f: [['Real exchange rate (d/f)', 'S_{d/f} × CPI_{f} ÷ CPI_{d}'], ['Trade balance identity', 'X − M = (S − I) + (T − G)']],
trap: ['A currency board backs the monetary base fully with foreign reserves; an ordinary peg does not.', 'A trade deficit is the mirror image of a capital account surplus.'],
qs: [
['FX market concepts', 'A monetary authority commits by law to exchange its currency for US dollars at a fixed rate and holds dollar reserves equal to its entire monetary base. This regime is best described as:', 'a currency board', 'a conventional fixed peg', 'dollarization', 'Full reserve backing and a legal commitment define a currency board. A conventional peg has neither, and under dollarization the country would have no currency of its own.',
  ['A conventional peg carries no legal duty to convert and no requirement to back the whole monetary base with reserves.', 'Under dollarization the country uses the US dollar itself and has no currency of its own to exchange.']],
['FX market concepts', 'A country runs a persistent trade deficit. The most accurate statement is that it must be:', 'financing the gap with net capital inflows from abroad', 'running a government budget surplus', 'saving more than it invests domestically', 'X − M = (S − I) + (T − G). A negative trade balance means private saving falls short of investment, or the government runs a deficit, or both. The shortfall is funded by foreign capital.',
  ['A budget surplus adds to national saving and would tend to shrink a trade deficit. The identity does not require one.', 'Saving in excess of investment pushes toward a trade surplus. A deficit country spends and invests more than it saves in total.']]],
st: [['FX market concepts', [
'An FX swap combines a spot transaction with an offsetting forward transaction.',
'Under an independent float, the exchange rate is determined by the market and the central bank can pursue its own monetary policy.',
'A rise in the foreign price level, with the nominal rate and domestic prices unchanged, raises the real exchange rate quoted as domestic per foreign.'], [
['Dealing banks that quote prices to clients are known as the buy side of the FX market.', 'Dealers are the sell side. The buy side is their clients, such as companies and investment funds.'],
['A country with a trade deficit must have private saving greater than domestic investment.', 'A deficit implies saving falls short of investment plus the government deficit; foreign capital fills the gap.'],
['Under a crawling peg, the exchange rate is left entirely to market forces.', 'A crawling peg is adjusted in small, regular steps by the authorities, often to offset inflation differences.']]]],
gen: [
['Real exchange rate', (R) => {
  const ds = R.pick([-6, -5, -4, -3, 3, 4, 5, 6, 8]), pd = R.step(1, 6, 0.5), pf = R.step(1, 6, 0.5);
  if (Math.abs(pd - pf) < 1) return null;
  const real = ((1 + ds / 100) * (1 + pf / 100) / (1 + pd / 100) - 1) * 100;
  return { q: `Over one year the nominal exchange rate, quoted as domestic currency per unit of foreign currency, ${ds > 0 ? 'rose' : 'fell'} by ${Math.abs(ds)}%. Inflation was ${P(pd, 1)} at home and ${P(pf, 1)} abroad. The change in the real exchange rate is closest to:`,
    a: P(real), w: [P(((1 + ds / 100) * (1 + pd / 100) / (1 + pf / 100) - 1) * 100), P(ds)],
    e: ['Real rate = nominal rate × foreign price level ÷ domestic price level.',
      `Change = ${F.n(1 + ds / 100, 2)} × ${F.n(1 + pf / 100, 3)} ÷ ${F.n(1 + pd / 100, 3)} − 1 = ${P(real)}.`,
      `Foreign goods became ${real > 0 ? 'more' : 'less'} expensive for domestic residents in real terms. Swapping the two inflation rates is the usual slip.`] };
}]] },

/* 8 */
{ t: 'Exchange Rate Calculations',
gist: 'Four skills are tested: reading a quote, measuring a currency’s percentage change, building a cross rate, and pricing a forward from interest rates.',
pts: [
'**Quote**: 1.25 USD/EUR means 1.25 dollars per euro. The euro is the **base** currency and the dollar is the **price** currency. A higher number means the base currency has appreciated.',
'**Percentage change**: base currency = S_{1} ÷ S_{0} − 1. For the price currency, invert both rates first. The two changes are not mirror images.',
'**Cross rate**: multiply or divide so the common currency cancels. (A/B) × (B/C) = A/C.',
'**Forward points**: forward = spot + points ÷ 10,000 for four-decimal quotes.',
'**Covered interest parity**: F = S × (1 + i_{price} × days ÷ 360) ÷ (1 + i_{base} × days ÷ 360).',
'The currency with the higher interest rate trades at a forward **discount**. If it did not, a riskless profit would be available.'],
f: [['Cross rate', '(A/B) × (B/C) = A/C'],
['Forward from points', 'F = S + points ÷ 10,000'],
['Covered interest parity', 'F = S × (1 + i_{price} × t) ÷ (1 + i_{base} × t)']],
ex: ['Spot is 1.2000 USD/EUR. The 180-day rates are 5% for USD and 3% for EUR on a 360-day basis. Find the 180-day forward rate.',
'USD is the price currency and EUR is the base currency.',
'USD factor: 1 + 0.05 × 180 ÷ 360 = 1.025. EUR factor: 1 + 0.03 × 180 ÷ 360 = 1.015.',
'F = 1.2000 × 1.025 ÷ 1.015 = 1.2118.',
'The dollar has the higher rate, so it trades at a forward discount: a euro costs more dollars forward than spot.'],
trap: ['If USD/EUR rises 10%, the euro is up 10% but the dollar is down 9.1%, not 10%.', 'Un-annualize the interest rates before using them for a forward shorter than a year.'],
qs: [
['Exchange rate concepts', 'The one-year forward USD/EUR rate is above the spot rate. Under covered interest parity, one-year interest rates are most likely:', 'higher in USD than in EUR', 'higher in EUR than in USD', 'the same in both currencies', 'A forward above spot means the euro, the base currency, trades at a forward premium. The premium currency is the one with the lower interest rate, so dollar rates must be higher.',
  ['Higher euro rates would put the euro at a forward discount, with the forward rate below spot.', 'Equal interest rates would make the forward rate equal to the spot rate.']],
['Exchange rate concepts', 'A dealer quotes 0.8000 GBP/USD and 1.2500 USD/EUR. The implied GBP/EUR cross rate is closest to:', '1.0000', '0.6400', '1.5625', 'GBP/EUR = GBP/USD × USD/EUR, because the dollars cancel: 0.8000 × 1.2500 = 1.0000. Dividing one quote by the other gives the wrong pair.',
  ['0.6400 comes from dividing 0.8000 by 1.2500, which does not cancel the dollars.', '1.5625 comes from dividing 1.2500 by 0.8000, which also leaves the wrong pair.']]],
st: [['Exchange rate concepts', [
'In the quote 1.30 USD/GBP, the pound is the base currency and the dollar is the price currency.',
'A currency with the higher interest rate trades at a forward discount against a lower-rate currency.',
'A cross rate can be derived from two exchange rates that share a common currency.'], [
['If the USD/EUR quote rises, the dollar has appreciated against the euro.', 'A higher USD/EUR means each euro costs more dollars, so the euro has appreciated.'],
['Forward points are multiplied by 10,000 and then added to the spot rate.', 'For a four-decimal quote, points are divided by 10,000 before being added.'],
['If the base currency appreciates by 10%, the price currency depreciates by exactly 10%.', 'The price currency falls by 1 − 1 ÷ 1.10 = 9.1%. The two percentages are not symmetric.']]]],
gen: [
['Currency appreciation and depreciation', (R) => {
  const s0 = R.step(1.05, 1.45, 0.01), s1 = +(s0 * (1 + R.pick([-0.12, -0.1, -0.08, -0.05, 0.05, 0.08, 0.1, 0.12, 0.15]))).toFixed(4), base = s1 / s0 - 1, price = s0 / s1 - 1, eur = R.bool();
  return { q: `The USD/EUR exchange rate moves from ${F.n(s0, 4)} to ${F.n(s1, 4)}. The change in the value of the ${eur ? 'euro against the dollar' : 'dollar against the euro'} is closest to:`,
    a: F.pct(eur ? base : price), w: eur ? [F.pct(price), F.pct(-price)] : [F.pct(base), F.pct(-base)],
    e: [`The euro is the base currency: ${F.n(s1, 4)} ÷ ${F.n(s0, 4)} − 1 = ${F.pct(base)}.`,
      `For the dollar, invert the quotes: ${F.n(s0, 4)} ÷ ${F.n(s1, 4)} − 1 = ${F.pct(price)}.`,
      'The two moves have opposite signs but different sizes, so you cannot just flip the sign.'] };
}],
['Cross rates', (R) => {
  const a = R.step(1.05, 1.3, 0.01), b = R.int(130, 160), c = R.step(1.2, 1.4, 0.01);
  return R.bool()
    ? { q: `A dealer quotes ${F.n(a, 4)} USD/EUR and ${F.n(b, 2)} JPY/USD. The implied JPY/EUR cross rate is closest to:`, a: F.n(a * b, 2), w: [F.n(b / a, 2), F.n(b / (a * a), 2)],
        e: ['Line the quotes up so that the dollar cancels: JPY/EUR = JPY/USD × USD/EUR.', `= ${F.n(b, 2)} × ${F.n(a, 4)} = ${F.n(a * b, 2)} yen per euro.`, 'Dividing one quote by the other leaves the dollars uncancelled.'] }
    : { q: `A dealer quotes ${F.n(a, 4)} USD/EUR and ${F.n(c, 4)} USD/GBP. The implied EUR/GBP cross rate is closest to:`, a: F.n(c / a, 4), w: [F.n(a / c, 4), F.n(a * c, 4)],
        e: ['Both quotes have the dollar as price currency, so divide: EUR/GBP = (USD/GBP) ÷ (USD/EUR).', `= ${F.n(c, 4)} ÷ ${F.n(a, 4)} = ${F.n(c / a, 4)} euros per pound.`, `The inverse, ${F.n(a / c, 4)}, is GBP/EUR.`] };
}],
['Forward points', (R) => {
  const s = R.step(1.05, 1.4, 0.0005), pts = R.pick([-1, 1]) * R.step(8, 95, 0.5), f = s + pts / 10000;
  return { q: `Spot is ${F.n(s, 4)} USD/EUR and a dealer quotes three-month forward points of ${pts > 0 ? '+' : '−'}${F.n(Math.abs(pts), 1)}. Points are scaled by 10,000. The three-month forward rate is closest to:`,
    a: F.n(f, 5), w: [F.n(s - pts / 10000, 5), F.n(s + pts / 1000, 5)],
    e: [`Convert the points: ${F.n(pts, 1)} ÷ 10,000 = ${F.n(pts / 10000, 5)}.`, `Forward = ${F.n(s, 4)} + (${F.n(pts / 10000, 5)}) = ${F.n(f, 5)}.`,
      `${pts > 0 ? 'Positive' : 'Negative'} points mean the euro trades at a forward ${pts > 0 ? 'premium' : 'discount'}, so euro interest rates are ${pts > 0 ? 'lower' : 'higher'} than dollar rates.`] };
}],
['Covered interest parity', (R) => {
  const s = R.step(1.05, 1.4, 0.01), ip = R.step(1, 6, 0.5), ib = R.step(1, 6, 0.5), d = R.pick([90, 180, 270]);
  if (ip === ib) return null;
  const fp = 1 + ip / 100 * d / 360, fb = 1 + ib / 100 * d / 360, f = s * fp / fb;
  return { q: `Spot is ${F.n(s, 4)} USD/EUR. The ${d}-day interest rates, annualized on a 360-day basis, are ${P(ip, 1)} for USD and ${P(ib, 1)} for EUR. The ${d}-day forward rate consistent with covered interest parity is closest to:`,
    a: F.n(f, 4), w: [F.n(s * fb / fp, 4), F.n(s * (1 + ip / 100) / (1 + ib / 100), 4)],
    e: [`Un-annualize each rate. USD: 1 + ${F.n(ip / 100, 3)} × ${d} ÷ 360 = ${F.n(fp, 5)}. EUR: 1 + ${F.n(ib / 100, 3)} × ${d} ÷ 360 = ${F.n(fb, 5)}.`,
      `F = S × (price-currency factor) ÷ (base-currency factor) = ${F.n(s, 4)} × ${F.n(fp, 5)} ÷ ${F.n(fb, 5)} = ${F.n(f, 4)}.`,
      'Using full-year rates for a shorter forward overstates the gap between forward and spot.'] };
}]] }

] });
})();
