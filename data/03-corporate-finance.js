/* Topic 3 — Corporate Finance (called Corporate Issuers until 2026; 6–9% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';

CFA.add({ id: 'cf', name: 'Corporate Finance', short: 'Corp Fin', w: [6, 9], s: 1,
note: 'Renamed from Corporate Issuers for 2027. The content is essentially unchanged.',
mods: [

/* 1 */
{ t: 'Organizational Forms, Corporate Issuer Features, and Ownership',
gist: 'A business’s legal form decides who is liable, who controls it, how it is taxed and how easily it can raise money. Corporations dominate because they solve the financing problem.',
pts: [
'**Sole proprietorship**: one owner-operator, unlimited personal liability, profits taxed as personal income. **General partnership**: the same, shared between partners.',
'**Limited partnership**: a general partner manages and has unlimited liability; limited partners risk only what they invested and have no say in operations.',
'**Corporation**: a separate legal entity with limited liability for every owner, unlimited life, easy transfer of ownership and access to capital. Its costs are the separation of ownership from control and, in many countries, double taxation of distributed profit.',
'**Public** companies are listed, liquid and subject to disclosure rules. **Private** companies have fewer, qualified investors, less disclosure and illiquid shares.',
'**Going public**: an IPO (new capital, underwritten), a direct listing (no new capital, no underwriter) or acquisition by a special purpose acquisition company. **Going private**: a leveraged or management buyout.',
'**Lenders** hold a fixed, senior, contractual claim. **Owners** hold the residual claim, with voting rights and unlimited upside.'],
f: [['Tax on distributed profit', '1 − (1 − corporate rate) × (1 − dividend tax rate)']],
trap: ['Limited partners lose limited liability protection only if they manage the business; the general partner always bears unlimited liability.', 'A direct listing creates a public market for existing shares. It does not raise money for the company.'],
qs: [
['Organizational forms', 'In a business, one partner runs operations and bears unlimited liability, while the other investors can lose no more than they put in. The business is most likely a:', 'limited partnership', 'general partnership', 'corporation', 'A managing partner with unlimited liability alongside passive investors with limited liability is a limited partnership. In a general partnership every partner has unlimited liability; in a corporation no owner does.',
  ['In a general partnership every partner shares unlimited liability, so no investor’s loss is capped.', 'In a corporation no owner bears unlimited liability, including those who run it.']],
['Organizational forms', 'Compared with an initial public offering, a direct listing most likely:', 'raises no new capital for the company and uses no underwriter', 'raises more new capital because fees are lower', 'requires the company to merge with a listed shell first', 'In a direct listing existing shareholders simply sell their shares on an exchange. No new shares are issued and no underwriter is needed. Merging with a listed shell describes a SPAC transaction.',
  ['A direct listing issues no new shares, so the company itself raises nothing.', 'Merging with a listed shell company describes going public through a special purpose acquisition company.']]],
st: [['Organizational forms', [
'Shareholders of a corporation can lose no more than the amount they invested.',
'In a leveraged buyout, a public company is taken private using a large amount of debt.',
'Equity holders have a residual claim on the company’s assets after all other claims are paid.'], [
['In a general partnership, each partner’s liability is limited to the amount invested.', 'General partners share unlimited personal liability for the partnership’s debts.'],
['Private companies face stricter public disclosure requirements than listed companies.', 'Listed companies carry the heavier disclosure burden; private companies disclose far less.'],
['Lenders share in a company’s profits without limit if it performs well.', 'A lender’s return is capped at the promised interest and principal; the unlimited upside belongs to owners.']]]],
gen: [
['Double taxation', (R) => {
  const tc = R.step(0.15, 0.3, 0.05), td = R.step(0.1, 0.3, 0.05), eff = 1 - (1 - tc) * (1 - td);
  return { q: `A corporation earns pre-tax profit of 100 and pays corporate tax at ${F.pct(tc, 0)}. It pays out all after-tax profit as dividends, which are taxed at ${F.pct(td, 0)} in shareholders’ hands. The effective tax rate on the distributed profit is closest to:`,
    a: F.pct(eff, 1), w: [F.pct(tc + td, 1), F.pct(tc, 1), F.pct(tc * td, 1)],
    e: [`Corporate tax: 100 × ${F.pct(tc, 0)} = ${F.n(100 * tc, 1)}, leaving ${F.n(100 * (1 - tc), 1)} to distribute.`,
      `Dividend tax: ${F.n(100 * (1 - tc), 1)} × ${F.pct(td, 0)} = ${F.n(100 * (1 - tc) * td, 1)}.`,
      `Total tax = ${F.n(100 * eff, 1)} on 100 of profit, an effective rate of ${F.pct(eff, 1)}.`,
      'Adding the two rates overstates the burden because the dividend tax applies only to what is left after corporate tax.'] };
}]] },

/* 2 */
{ t: 'Investors and Other Stakeholders',
gist: 'Lenders and owners want different things from the same company, and so do employees, customers, suppliers and governments. Their claims, and environmental, social and governance factors, shape the company’s risk.',
pts: [
'**For investors**: equity has unlimited upside and can lose its full value; debt has capped upside and a prior claim, so it is the safer holding.',
'**For the issuer**: debt is the riskier financing because payments are contractual. Equity carries no required payment but is more expensive and dilutes owners.',
'**Conflict**: shareholders gain from risk-taking and leverage; debtholders want stable cash flows and bear the downside of extra risk.',
'**Shareholder theory** puts owners first. **Stakeholder theory** weighs all groups with an interest: shareholders, creditors, board, managers, employees, customers, suppliers and governments.',
'**ESG**: environmental (climate, pollution, stranded assets), social (labor practices, data privacy, community), governance (board, pay, shareholder rights). Material ESG risks hit cash flows and the cost of capital.'],
trap: ['“Riskier” depends on whose seat you sit in: debt is safer for the investor and riskier for the issuer.', 'A stranded asset is an environmental risk, not a governance one.'],
qs: [
['Stakeholder concepts', 'From the point of view of the company issuing them, which source of capital carries more risk?', 'Debt, because interest and principal must be paid whatever the company earns', 'Equity, because shareholders can vote out the board', 'Equity, because dividends must grow every year', 'Debt creates fixed obligations, and missing one can mean default. Equity has no contractual payment, so for the issuer it is the safer, though more expensive, source of funds.',
  ['Voting rights are a governance matter for the directors. They place no payment obligation on the company.', 'Dividends are discretionary. A company can cut or skip them without defaulting.']],
['Stakeholder concepts', 'An oil company’s reserves may become uneconomic to extract because of new carbon regulation. This risk is best classified under which ESG heading?', 'Environmental', 'Social', 'Governance', 'Assets that lose value because of climate policy or changing demand are stranded assets, an environmental risk.',
  ['Social factors cover matters such as labor practices, data privacy and community relations.', 'Governance covers the board, executive pay and shareholder rights, not the effect of climate policy on assets.']]],
st: [['Stakeholder concepts', [
'Debtholders generally prefer that a company take less risk than its shareholders would like.',
'Stakeholder theory holds that management should consider the interests of all groups affected by the company.',
'Data privacy and labor practices are examples of social factors in ESG analysis.'], [
['From an investor’s perspective, a company’s bonds are riskier than its shares.', 'Bondholders have a prior, contractual claim, so bonds are less risky to hold than shares.'],
['Shareholders have a senior claim on company assets ahead of lenders.', 'Shareholders are residual claimants and are paid only after lenders and other creditors.'],
['Environmental, social and governance factors are relevant only to investors with ethical mandates.', 'Material ESG factors can change cash flows, risk and valuation for any investor.']]]] },

/* 3 */
{ t: 'Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits',
gist: 'Managers run a company with other people’s money. Governance is the set of checks that keeps their decisions in line with the interests of owners and lenders.',
pts: [
'**Principal–agent problem**: managers (agents) know more than shareholders (principals) and may shirk, take too little or too much risk, build empires, entrench themselves or deal with the company for their own benefit.',
'Other conflicts: **controlling vs minority shareholders** (for example dual-class shares) and **shareholders vs creditors**.',
'**Shareholder mechanisms**: general meetings, proxy voting, activism, lawsuits, and takeovers through proxy contests or tender offers.',
'**Creditor mechanisms**: indentures, covenants, collateral and creditor committees.',
'**The board**: elected by shareholders; independent directors matter. Key committees are **audit** (financial reporting, auditors), **nominating/governance** (board composition, policies) and **compensation** (executive pay). A staggered board is harder to replace.',
'**Weak governance** brings poor controls, bad decisions, legal and reputational damage and higher default risk. **Strong governance** lowers the cost of capital and improves performance.'],
trap: ['Stock options can push managers toward too much risk; a large personal shareholding can push them toward too little.', 'In a two-tier board the supervisory board oversees the management board; one-tier boards mix executive and non-executive directors.'],
qs: [
['Governance concepts', 'Which board committee is primarily responsible for overseeing the integrity of financial reporting and the work of the external auditor?', 'The audit committee', 'The compensation committee', 'The nominating committee', 'The audit committee supervises financial reporting, internal controls and the auditors. Compensation sets executive pay, and nominating handles board membership.',
  ['The compensation committee sets executive pay and incentive plans.', 'The nominating committee identifies director candidates and looks after the board’s composition.']],
['Governance concepts', 'A company’s founders hold a share class with ten votes per share, while public investors hold one-vote shares. This structure most directly creates a conflict between:', 'controlling and minority shareholders', 'shareholders and creditors', 'customers and suppliers', 'Dual-class shares give founders control that exceeds their economic stake, so they can make decisions that minority shareholders cannot block.',
  ['The conflict with creditors is about risk-taking and leverage, not about voting power among shareholders.', 'Customers and suppliers are stakeholders, but share classes do not change their dealings with the company.']]],
st: [['Governance concepts', [
'Covenants in a bond indenture protect creditors by restricting certain actions of the borrower.',
'A proxy contest is an attempt by shareholders to gain control of a company by electing their own directors.',
'Strong corporate governance tends to reduce a company’s cost of debt and equity.'], [
['A staggered board makes it easier for shareholders to replace all directors in a single year.', 'Only part of a staggered board stands for election each year, which slows any change of control.'],
['The compensation committee is responsible for appointing the external auditor.', 'Auditor oversight belongs to the audit committee; the compensation committee sets executive pay.'],
['Agency costs arise because shareholders have better information than managers.', 'The asymmetry runs the other way: managers know more than the shareholders they act for.']]]] },

/* 4 */
{ t: 'Working Capital and Liquidity',
gist: 'A profitable company can still run out of cash. Working capital management is about how long cash is tied up in operations and what the company can draw on when it runs short.',
pts: [
'**Cash conversion cycle** = days of inventory on hand + days sales outstanding − days payables outstanding. A shorter cycle needs less financing.',
'**Primary liquidity sources**: cash and marketable securities, bank lines, operating cash flow. **Secondary sources** change the business: selling assets, renegotiating debt, filing for bankruptcy protection.',
'**Drags** slow cash coming in (slow receivables, obsolete inventory). **Pulls** speed cash going out (paying early, lower credit limits from suppliers).',
'**Liquidity ratios**: current = current assets ÷ current liabilities; quick = (cash + marketable securities + receivables) ÷ current liabilities; cash = (cash + marketable securities) ÷ current liabilities.',
'**Trade credit**: forgoing a discount is expensive. Terms of 2/10 net 30 cost about 45% a year.',
'**Financing approach**: conservative (more long-term funding and larger liquid balances), aggressive (short-term funding, lean balances), or moderate (match funding to the life of the asset).'],
f: [['Cash conversion cycle', 'DOH + DSO − DPO'],
['Cost of trade credit', '[1 + discount ÷ (1 − discount)]^{365 ÷ days beyond discount period} − 1'],
['Quick ratio', '(cash + marketable securities + receivables) ÷ current liabilities']],
ex: ['A supplier offers 2/10 net 30. What does it cost to skip the discount and pay on day 30?',
'Skipping the discount means paying 100 instead of 98, so the borrower pays 2 to use 98 for the 20 days from day 10 to day 30.',
'Periodic rate = 2 ÷ 98 = 2.041%.',
'There are 365 ÷ 20 = 18.25 such periods in a year.',
'Effective annual cost = 1.02041^{18.25} − 1 = 44.6%. Borrowing from a bank at 10% to take the discount is far cheaper.'],
trap: ['Days payables is subtracted: paying suppliers later shortens the cycle.', 'Selling a division for cash is a secondary source of liquidity because it changes the business.'],
qs: [
['Liquidity concepts', 'A company’s suppliers cut its payment terms from 60 days to 30 days. For the company, this is best described as a:', 'pull on liquidity', 'drag on liquidity', 'primary source of liquidity', 'Cash now leaves sooner, which is a pull. A drag would be cash arriving later, such as customers paying slowly.',
  ['A drag slows cash coming in, as late-paying customers or obsolete inventory do. Here cash is going out faster.', 'Shorter payment terms take cash away. A primary source provides it, as cash balances and bank lines do.']],
['Liquidity concepts', 'Which of the following is most likely a secondary source of liquidity?', 'Selling a profitable division', 'Drawing on a committed bank line', 'Collecting trade receivables', 'Secondary sources change the company’s operations or financial structure. Bank lines and collections are part of normal operations, so they are primary sources.',
  ['A committed bank line is a routine, readily available source of funds, which makes it a primary source.', 'Collections are part of the normal operating cycle, so they are a primary source.']]],
st: [['Liquidity concepts', [
'A shorter cash conversion cycle reduces the amount of financing a company needs for its operations.',
'The quick ratio excludes inventory from the numerator.',
'An aggressive working capital policy relies more heavily on short-term financing.'], [
['Taking longer to pay suppliers lengthens the cash conversion cycle.', 'Days payables is subtracted, so paying later shortens the cycle.'],
['Obsolete inventory is an example of a pull on liquidity.', 'It slows cash coming in, which makes it a drag. Pulls speed up cash going out.'],
['Forgoing a supplier’s early-payment discount is usually a cheap source of short-term financing.', 'The implied annual cost is typically very high, often well above bank borrowing rates.']]]],
gen: [
['Cash conversion cycle', (R) => {
  const doh = R.int(30, 90), dso = R.int(25, 60), dpo = R.int(20, 55), c = doh + dso - dpo;
  return { q: `A company holds inventory for ${doh} days, collects its receivables in ${dso} days and pays its suppliers in ${dpo} days. Its cash conversion cycle is closest to:`,
    a: `${c} days`, w: [`${doh + dso + dpo} days`, `${doh + dpo - dso} days`, `${F.n(dso + dpo - doh, 0)} days`],
    e: ['Cash conversion cycle = days of inventory + days sales outstanding − days payables outstanding.', `= ${doh} + ${dso} − ${dpo} = ${c} days.`, 'Supplier credit funds part of the cycle, which is why payables are subtracted.'] };
}],
['Cost of trade credit', (R) => {
  const t = [R.pick([1, 2, 3]), R.pick([10, 15]), R.pick([30, 45, 60, 90])], days = t[2] - t[1], per = t[0] / (100 - t[0]), ear = Math.pow(1 + per, 365 / days) - 1;
  return { q: `A supplier offers terms of ${t[0]}/${t[1]} net ${t[2]}. If the buyer skips the discount and pays on day ${t[2]}, the effective annual cost of this trade credit is closest to:`,
    a: F.pct(ear, 1), w: [F.pct(t[0] / 100 * 365 / t[2], 1), F.pct(Math.pow(1 + t[0] / 100, 365 / t[2]) - 1, 1)],
    e: [`The buyer pays ${t[0]} to use ${100 - t[0]} for the ${days} days between day ${t[1]} and day ${t[2]}: ${t[0]} ÷ ${100 - t[0]} = ${F.pct(per, 3)}.`,
      `Number of periods a year = 365 ÷ ${days} = ${F.n(365 / days)}.`,
      `Effective annual cost = ${F.n(1 + per, 5)}^{${F.n(365 / days)}} − 1 = ${F.pct(ear, 1)}.`,
      'Using the full credit period or the discount on the full invoice understates the cost.'] };
}]] },

/* 5 */
{ t: 'Capital Investments and Capital Allocation',
gist: 'A company creates value when its projects earn more than the cost of the capital tied up in them. NPV is the test; everything else is a way of getting the cash flows and the discount rate right.',
pts: [
'**Project types**: going concern (maintenance), regulatory or compliance, expansion of the existing business, and new lines of business, which are the riskiest.',
'**Cash flow rules**: use after-tax, incremental cash flows. Ignore sunk costs. Include opportunity costs and side effects such as cannibalization. Leave financing costs out: they are in the discount rate.',
'**NPV** = present value of future cash flows − initial outlay. Accept when NPV > 0. **IRR** is the discount rate at which NPV is zero; accept when IRR exceeds the required return.',
'For mutually exclusive projects NPV and IRR can rank differently because of scale and timing. **Follow NPV.** IRR can also have multiple solutions when cash flows change sign more than once.',
'**ROIC** = after-tax operating profit ÷ average invested capital. Value is created when ROIC exceeds the cost of capital.',
'**Real options** add value: timing (delay), sizing (expand or abandon), flexibility (change prices or inputs), and fundamental options whose payoff depends on an underlying price.'],
f: [['Net present value', 'NPV = Σ CF_{t} ÷ (1 + r)^{t} − outlay'],
['Return on invested capital', 'ROIC = after-tax operating profit ÷ average invested capital']],
ex: ['A project costs 1,000 today and returns 400, 500 and 600 at the end of years 1 to 3. The required return is 10%. Should it be accepted?',
'PV of year 1: 400 ÷ 1.10 = 363.64.',
'PV of year 2: 500 ÷ 1.10^{2} = 413.22.',
'PV of year 3: 600 ÷ 1.10^{3} = 450.79.',
'Sum of PVs = 1,227.65, so NPV = 1,227.65 − 1,000 = 227.65.',
'NPV is positive, so accept. The IRR, about 21.6%, is above 10%, which agrees.'],
trap: ['Money already spent on a feasibility study is a sunk cost: ignore it.', 'Do not subtract interest from project cash flows; financing is captured by the discount rate.'],
qs: [
['Capital allocation concepts', 'A company spent 2 million last year on market research for a new product. In deciding today whether to launch, the research cost should be:', 'ignored, because it is a sunk cost', 'included as an initial outlay', 'included at its present value', 'The money is spent whatever is decided now, so it is not incremental to the decision. Only future cash flows that depend on going ahead belong in the analysis.',
  ['Only costs still to be incurred if the project goes ahead belong in the outlay. This money is gone either way.', 'Discounting does not make a past cost relevant. It does not change with the decision, so it is left out altogether.']],
['Capital allocation concepts', 'Two mutually exclusive projects have conflicting rankings: Project A has the higher NPV and Project B has the higher IRR. The company should most likely choose:', 'Project A, because NPV measures the value added in currency terms', 'Project B, because IRR does not depend on the discount rate', 'Project B, because a higher percentage return is always better', 'NPV shows the increase in shareholder wealth and assumes reinvestment at the required return. IRR can favor small or fast-payback projects that add less value.',
  ['Calculating an IRR needs no discount rate, but that does not make it the better guide. It ignores the size of the value created.', 'A high percentage return on a small investment can add less wealth than a lower percentage on a large one.']]],
st: [['Capital allocation concepts', [
'A project’s cash flows should include the profit lost on existing products that the new product displaces.',
'When a project’s NPV is positive, its IRR is above the required rate of return.',
'A company creates value when its return on invested capital exceeds its cost of capital.'], [
['Interest paid on the debt used to fund a project should be deducted from the project’s cash flows.', 'Financing costs are reflected in the discount rate; deducting them again would double count.'],
['The IRR rule always ranks mutually exclusive projects in the same order as the NPV rule.', 'Differences in scale or cash flow timing can reverse the ranking; NPV should decide.'],
['An option to abandon a project reduces the project’s value.', 'The ability to stop and limit losses is valuable, so it adds to the project’s value.']]]],
gen: [
['Net present value', (R) => {
  const out = R.int(8, 20) * 50, cf = [0, 0, 0].map(() => R.int(3, 9) * 50), r = R.step(0.06, 0.14, 0.01), pv = cf.map((c, i) => c / Math.pow(1 + r, i + 1)), npv = M.sum(pv) - out;
  if (Math.abs(npv) < 5) return null;
  return { q: `A project needs an outlay of ${F.n(out, 0)} today and is expected to produce after-tax cash flows of ${cf.join(', ')} at the end of years 1, 2 and 3. At a required return of ${F.pct(r, 0)}, the project’s NPV is closest to:`,
    a: F.n(npv), w: [F.n(M.sum(cf) - out), F.n(M.sum(pv)), F.n(M.sum(cf) / Math.pow(1 + r, 3) - out)],
    e: [`Discount each cash flow: ${cf.map((c, i) => `${c} ÷ ${F.n(1 + r)}^{${i + 1}} = ${F.n(pv[i])}`).join('; ')}.`,
      `Sum of present values = ${F.n(M.sum(pv))}.`,
      `NPV = ${F.n(M.sum(pv))} − ${F.n(out, 0)} = ${F.n(npv)}, so the project should be ${npv > 0 ? 'accepted' : 'rejected'}.`,
      `Calculator: CF0 = −${out}, C01 = ${cf[0]}, C02 = ${cf[1]}, C03 = ${cf[2]}, NPV with I = ${F.n(r * 100, 0)}.`] };
}],
['Return on invested capital', (R) => {
  const ebit = R.int(8, 30) * 10, t = R.step(0.2, 0.3, 0.05), ic0 = R.int(40, 120) * 10, ic1 = ic0 + R.pick([-100, -50, 50, 100, 150, 200]), nopat = ebit * (1 - t), avg = (ic0 + ic1) / 2;
  return { q: `A company reports operating profit of ${ebit}, a tax rate of ${F.pct(t, 0)}, and invested capital of ${F.n(ic0, 0)} at the start and ${F.n(ic1, 0)} at the end of the year. Its return on invested capital is closest to:`,
    a: F.pct(nopat / avg, 1), w: [F.pct(ebit / avg, 1), F.pct(nopat / (ic0 + ic1), 1), F.pct(ebit * t / avg, 1)],
    e: [`After-tax operating profit = ${ebit} × (1 − ${F.n(t)}) = ${F.n(nopat, 1)}.`,
      `Average invested capital = (${F.n(ic0, 0)} + ${F.n(ic1, 0)}) ÷ 2 = ${F.n(avg, 0)}.`,
      `ROIC = ${F.n(nopat, 1)} ÷ ${F.n(avg, 0)} = ${F.pct(nopat / avg, 1)}. Compare it with the cost of capital to judge whether value is being created.`] };
}]] },

/* 6 */
{ t: 'Capital Structure',
gist: 'How much debt should a company carry? Debt is cheaper and shields tax, but it raises the risk borne by shareholders and the chance of distress. The theories differ in which of those forces they let in.',
pts: [
'**WACC** = w_{d} × r_{d} × (1 − t) + w_{e} × r_{e}, using target or market-value weights.',
'**Modigliani–Miller without taxes**: capital structure does not change firm value. The cost of equity rises with leverage just enough to keep WACC constant.',
'**Modigliani–Miller with taxes**: interest is deductible, so V_{L} = V_{U} + t × D and WACC falls as debt rises.',
'**Static trade-off**: add the costs of financial distress. The optimal structure balances the tax shield against expected distress costs and minimizes WACC.',
'**Pecking order**: managers know more than investors, so they prefer internal funds, then debt, then new equity. Issuing equity signals that shares may be overpriced.',
'**Practical drivers**: stable revenues, tangible assets and maturity support more debt. Start-ups with negative cash flow use little; mature companies can carry more.'],
f: [['Weighted average cost of capital', 'WACC = w_{d}r_{d}(1 − t) + w_{e}r_{e}'],
['MM II with taxes', 'r_{e} = r_{0} + (r_{0} − r_{d})(1 − t)(D ÷ E)'],
['Value with taxes', 'V_{L} = V_{U} + t × D'],
['Static trade-off', 'V_{L} = V_{U} + t × D − PV(costs of financial distress)']],
trap: ['Only the cost of debt is tax-adjusted in WACC.', 'Under the pecking order, new equity comes last, not first.'],
qs: [
['Capital structure concepts', 'According to the pecking order theory, a company that needs funds for a new project will most likely prefer, in order:', 'retained earnings, then debt, then new equity', 'new equity, then debt, then retained earnings', 'debt, then new equity, then retained earnings', 'Managers choose the source that reveals least to outside investors. Internal funds send no signal, debt sends a mild one, and issuing shares suggests management thinks they are overvalued.',
  ['New equity comes last in the pecking order, because issuing shares signals that management may think they are overvalued.', 'Internal funds come first, since using them sends no signal to outside investors at all.']],
['Capital structure concepts', 'Under the static trade-off theory, a company reaches its optimal capital structure when:', 'the extra tax benefit of more debt equals the extra expected cost of financial distress', 'it is financed entirely with debt', 'its cost of equity is at its lowest', 'Value rises with the tax shield but falls as distress becomes more likely. The optimum is where one more unit of debt adds as much in tax savings as it adds in expected distress costs.',
  ['All-debt financing is the result when taxes are considered and distress costs are ignored. The trade-off theory adds those costs.', 'The cost of equity is lowest with no debt at all. The optimum is where the weighted average cost of capital is lowest.']]],
st: [['Capital structure concepts', [
'In Modigliani and Miller’s world without taxes, a company’s value does not depend on its mix of debt and equity.',
'With corporate taxes, the interest tax shield makes a levered company worth more than an otherwise identical unlevered company.',
'Companies with stable cash flows and tangible assets can generally support more debt.'], [
['In the WACC formula, both the cost of debt and the cost of equity are multiplied by (1 − tax rate).', 'Only interest is tax-deductible, so only the cost of debt is adjusted.'],
['As a company adds debt, its cost of equity falls because debt is cheaper than equity.', 'More debt makes equity riskier, so the cost of equity rises.'],
['Start-up companies typically use more debt than mature companies.', 'Start-ups have uncertain or negative cash flows and few tangible assets, so they rely mostly on equity.']]]],
gen: [
['Weighted average cost of capital', (R) => {
  const wd = R.step(0.2, 0.6, 0.05), rd = R.step(0.04, 0.08, 0.005), re = R.step(0.09, 0.15, 0.005), t = R.step(0.2, 0.3, 0.05), we = 1 - wd, w = wd * rd * (1 - t) + we * re;
  return { q: `A company’s target capital structure is ${F.pct(wd, 0)} debt and ${F.pct(we, 0)} equity. Its pre-tax cost of debt is ${F.pct(rd, 1)}, its cost of equity is ${F.pct(re, 1)} and its tax rate is ${F.pct(t, 0)}. Its WACC is closest to:`,
    a: F.pct(w), w: [F.pct(wd * rd + we * re), F.pct((wd * rd + we * re) * (1 - t)), F.pct(we * rd * (1 - t) + wd * re)],
    e: [`After-tax cost of debt = ${F.pct(rd, 1)} × (1 − ${F.n(t)}) = ${F.pct(rd * (1 - t))}.`,
      `WACC = ${F.n(wd)} × ${F.pct(rd * (1 - t))} + ${F.n(we)} × ${F.pct(re, 1)} = ${F.pct(w)}.`,
      'Leaving out the tax adjustment overstates WACC; applying it to equity as well understates it.'] };
}],
['Leverage and the cost of equity', (R) => {
  const r0 = R.step(0.08, 0.12, 0.005), rd = R.step(0.04, 0.06, 0.005), t = R.step(0.2, 0.3, 0.05), de = R.step(0.25, 1.5, 0.25), re = r0 + (r0 - rd) * (1 - t) * de;
  return { q: `An all-equity company has a cost of capital of ${F.pct(r0, 1)}. It plans to borrow at ${F.pct(rd, 1)} until its debt-to-equity ratio is ${F.n(de)}. The tax rate is ${F.pct(t, 0)}. Under Modigliani and Miller’s proposition II with taxes, its cost of equity becomes closest to:`,
    a: F.pct(re), w: [F.pct(r0 + (r0 - rd) * de), F.pct(r0), F.pct(r0 - (r0 - rd) * (1 - t) * de)],
    e: ['r_{e} = r_{0} + (r_{0} − r_{d}) × (1 − t) × (D ÷ E).',
      `= ${F.pct(r0, 1)} + (${F.pct(r0, 1)} − ${F.pct(rd, 1)}) × ${F.n(1 - t)} × ${F.n(de)} = ${F.pct(re)}.`,
      'Equity holders demand more as leverage rises. Dropping the (1 − t) term gives the no-tax version.'] };
}],
['Value of the tax shield', (R) => {
  const vu = R.int(40, 120) * 10, d = R.int(5, 30) * 10, t = R.step(0.2, 0.35, 0.05);
  return { q: `An unlevered company is worth ${F.n(vu, 0)} million. It issues ${d} million of perpetual debt and uses the proceeds to buy back shares. The tax rate is ${F.pct(t, 0)}. Under Modigliani and Miller with taxes and no costs of distress, the value of the company becomes closest to:`,
    a: F.n(vu + t * d, 1) + ' million', w: [F.n(vu, 1) + ' million', F.n(vu + d, 1) + ' million', F.n(vu - t * d, 1) + ' million'],
    e: ['With corporate taxes, V_{L} = V_{U} + t × D.', `Tax shield = ${F.n(t)} × ${d} = ${F.n(t * d, 1)} million.`, `V_{L} = ${F.n(vu, 0)} + ${F.n(t * d, 1)} = ${F.n(vu + t * d, 1)} million. Without taxes the value would stay at ${F.n(vu, 0)} million.`] };
}]] },

/* 7 */
{ t: 'Business Models',
gist: 'A business model explains how a company makes money: who it serves, what it offers, how it sells and prices, and what that implies for margins, cash needs and risk.',
pts: [
'**Core elements**: customers and segments, the value proposition, channels (direct, intermediaries, omnichannel), pricing, and the assets and partners needed to deliver.',
'**Pricing approaches**: value-based or cost-based; tiered, dynamic and auction pricing; bundling; penetration pricing; freemium; razor-and-blades; subscription; licensing and franchising.',
'**Model types**: conventional (manufacturer, distributor, retailer, service provider), **platform** businesses that gain from **network effects**, crowdsourcing, and hybrids. Asset-light models outsource capital-heavy activities.',
'**Unit economics**: revenue and cost per unit. Break-even quantity = fixed costs ÷ contribution per unit.',
'**Operating leverage**: high fixed costs make profit more sensitive to sales. **Financial leverage** adds fixed interest. Total leverage is the product of the two.',
'**Risks**: macro risk, business risk (industry and company-specific, including competition and execution) and financial risk from debt.'],
f: [['Break-even quantity', 'fixed costs ÷ (price − variable cost per unit)'],
['Degree of operating leverage', 'contribution margin ÷ operating income'],
['Degree of total leverage', 'operating leverage × financial leverage']],
trap: ['Network effects mean the service becomes more valuable as more people use it. Economies of scale are about cost, not value.', 'High operating leverage is a business risk; debt is a financial risk.'],
qs: [
['Business model concepts', 'A company sells its printers at close to cost and earns most of its profit on ink cartridges. This pricing approach is best described as:', 'razor-and-blades pricing', 'penetration pricing', 'freemium pricing', 'A low-margin product that locks in sales of a high-margin consumable is razor-and-blades pricing. Penetration pricing is a temporarily low price to win share, and freemium gives a basic service away to sell upgrades.',
  ['Penetration pricing sets a low price on the main product for a time to win market share, without relying on a consumable.', 'Freemium gives a basic version away and charges for upgrades, usually for a digital service.']],
['Business model concepts', 'A ride-hailing service becomes more useful to riders as more drivers join, and more attractive to drivers as more riders join. This is best described as:', 'a network effect', 'an economy of scale', 'operating leverage', 'The value of the service to each user grows with the number of users on the other side of the platform. Economies of scale lower unit cost, and operating leverage concerns fixed costs.',
  ['Economies of scale lower the cost per unit as volume grows. They do not make the service more valuable to its users.', 'Operating leverage is the effect of fixed costs on how profit responds to sales.']]],
st: [['Business model concepts', [
'An asset-light business model outsources activities that require heavy capital investment.',
'A company with high fixed costs has profits that are more sensitive to changes in sales volume.',
'In an omnichannel strategy, a company sells through both digital and physical channels in an integrated way.'], [
['Financial leverage arises from a company’s fixed operating costs.', 'Fixed operating costs create operating leverage; financial leverage comes from fixed financing costs such as interest.'],
['In penetration pricing, a company charges a high initial price to early adopters.', 'Penetration pricing sets a low price to build volume and share quickly.'],
['A higher contribution per unit raises the break-even quantity.', 'Break-even quantity is fixed costs divided by contribution per unit, so a higher contribution lowers it.']]]],
gen: [
['Break-even quantity', (R) => {
  const p = R.int(20, 80), v = Math.round(p * R.step(0.4, 0.7, 0.05)), fc = R.int(10, 60) * 10000, q = fc / (p - v);
  return { q: `A product sells for $${p} per unit and has a variable cost of $${v} per unit. Fixed operating costs are ${F.usd(fc, 0)} a year. The number of units that must be sold to break even on operating profit is closest to:`,
    a: F.n(q, 0) + ' units', w: [F.n(fc / p, 0) + ' units', F.n(fc / v, 0) + ' units'],
    e: [`Contribution per unit = $${p} − $${v} = $${p - v}.`, `Break-even quantity = ${F.usd(fc, 0)} ÷ $${p - v} = ${F.n(q, 0)} units.`, 'Dividing fixed costs by the full price ignores the variable cost of each unit.'] };
}],
['Operating leverage', (R) => {
  const q = R.int(10, 50) * 1000, p = R.int(20, 60), v = Math.round(p * R.step(0.4, 0.6, 0.05)), cm = q * (p - v), fc = Math.round(cm * R.step(0.3, 0.7, 0.05) / 1000) * 1000, oi = cm - fc;
  return { q: `A company sells ${F.n(q, 0)} units at $${p} each. Variable cost is $${v} per unit and fixed operating costs are ${F.usd(fc, 0)}. Its degree of operating leverage at this level of sales is closest to:`,
    a: F.n(cm / oi), w: [F.n(oi / cm), F.n(q * p / oi), F.n(fc / oi)],
    e: [`Contribution margin = ${F.n(q, 0)} × ($${p} − $${v}) = ${F.usd(cm, 0)}.`, `Operating income = ${F.usd(cm, 0)} − ${F.usd(fc, 0)} = ${F.usd(oi, 0)}.`,
      `Operating leverage = ${F.usd(cm, 0)} ÷ ${F.usd(oi, 0)} = ${F.n(cm / oi)}: a 1% change in units sold changes operating income by about ${F.n(cm / oi)}%.`] };
}]] }

] });
})();
