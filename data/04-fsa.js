/* Topic 4 — Financial Statement Analysis (11–14% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';
const N = x => F.n(x, 0), move = (x, up, down) => (x > 0 ? up : down) + ' by ' + Math.abs(x);

CFA.add({ id: 'fsa', name: 'Financial Statement Analysis', short: 'FSA', w: [11, 14], s: 1,
mods: [

/* 1 */
{ t: 'Introduction to Financial Statement Analysis',
gist: 'Analysis starts with a question and ends with a recommendation. In between, you need to know where the information comes from, who stands behind it and how far to trust it.',
pts: [
'**Framework**: state the purpose, collect data, process it, analyze and interpret, report conclusions, follow up.',
'**Standard setters** write the rules (IASB for IFRS, FASB for US GAAP). **Regulators** such as the SEC enforce them and require filings.',
'**US filings**: 10-K (annual), 10-Q (quarterly, unaudited), 8-K (material events), the proxy statement (board, pay, votes) and insider trading forms.',
'**Notes** explain accounting policies, estimates, segments and commitments. **Management commentary (MD&A)** discusses results, liquidity, risks and critical accounting policies. It is not audited.',
'**Audit opinions**: unqualified (clean), qualified (fair except for a stated issue), adverse (not fairly presented), disclaimer (no opinion can be formed). Auditors also report key audit matters.',
'Other sources: earnings calls, press releases, industry data and competitors’ filings.'],
trap: ['An audit gives reasonable assurance, not a guarantee of no fraud or error.', 'A qualified opinion is an exception to a clean report; a disclaimer means the auditor could not form a view at all.'],
qs: [
['Reporting framework', 'An auditor is unable to obtain enough evidence to judge whether the financial statements are fairly presented and therefore does not express an opinion. This is best described as:', 'a disclaimer of opinion', 'an adverse opinion', 'a qualified opinion', 'When the scope limitation is so severe that no view can be formed, the auditor disclaims. An adverse opinion says the statements are not fairly presented, and a qualified opinion is a clean report with a stated exception.',
  ['An adverse opinion is a conclusion: the auditor has enough evidence and finds that the statements are not fairly presented.', 'A qualified opinion still gives a view: the statements are fairly presented except for one stated matter.']],
['Reporting framework', 'A US-listed company completes a major acquisition between reporting dates. The filing it would most likely use to disclose the event promptly is:', 'Form 8-K', 'Form 10-Q', 'Form 10-K', 'Form 8-K reports material events as they happen. The 10-Q and 10-K are the periodic quarterly and annual reports.',
  ['Form 10-Q is the quarterly report, filed on a set schedule, so it would not disclose the event promptly.', 'Form 10-K is the annual report, filed once a year after the year has ended.']]],
st: [['Reporting framework', [
'The management discussion and analysis section is not covered by the auditor’s opinion.',
'Standard-setting bodies write accounting standards, while regulators enforce them.',
'The notes to the financial statements disclose the accounting policies and estimates the company has used.'], [
['An unqualified audit opinion guarantees that the financial statements contain no errors or fraud.', 'An audit provides reasonable assurance only.'],
['An adverse opinion means the auditor found the statements fairly presented apart from one specific item.', 'That describes a qualified opinion. An adverse opinion says the statements as a whole are not fairly presented.'],
['Quarterly reports on Form 10-Q must be audited.', 'Interim reports are reviewed but not audited; the annual 10-K carries the audit.']]]] },

/* 2 */
{ t: 'Analyzing Income Statements',
gist: 'The income statement shows what was earned and what it cost. The analyst’s job is to judge when revenue and expenses were recognized, strip out what will not recur, and work out earnings per share.',
pts: [
'**Revenue recognition, five steps**: identify the contract; identify the performance obligations; set the transaction price; allocate it to the obligations; recognize revenue as each obligation is satisfied.',
'**Capitalizing** a cost instead of expensing it raises current profit, assets and operating cash flow, and lowers investing cash flow and later profit.',
'**Non-recurring items**: discontinued operations are shown separately, net of tax. Unusual or infrequent items stay within continuing operations.',
'**Accounting changes**: a change in policy is applied retrospectively; a change in estimate is applied prospectively; an error is corrected by restating prior periods.',
'**Basic EPS** = (net income − preferred dividends) ÷ weighted average common shares.',
'**Diluted EPS** assumes conversion of dilutive securities: the if-converted method for convertibles and the treasury stock method for options. Anything that would raise EPS is antidilutive and is left out.'],
f: [['Basic EPS', '(net income − preferred dividends) ÷ weighted average shares'],
['Treasury stock method', 'new shares = options − options × exercise price ÷ average price'],
['If-converted (bonds)', 'add after-tax interest to the numerator and the conversion shares to the denominator']],
ex: ['Net income is 500. There are 200 shares and 30 options with an exercise price of 20. The average share price was 25. Find diluted EPS.',
'Basic EPS = 500 ÷ 200 = 2.50.',
'Exercise would bring in 30 × 20 = 600 of cash.',
'That cash buys back 600 ÷ 25 = 24 shares at the average price.',
'Net new shares = 30 − 24 = 6.',
'Diluted EPS = 500 ÷ 206 = 2.43.'],
trap: ['Options are dilutive only when the average share price is above the exercise price.', 'A change in useful life is a change in estimate: no restatement of earlier years.'],
qs: [
['Income statement concepts', 'A company lengthens the estimated useful life of its machinery. Under both IFRS and US GAAP, this change is accounted for:', 'prospectively, in the current and future periods', 'retrospectively, by restating prior periods', 'as a correction of an error', 'A revised useful life is a change in accounting estimate, which affects only the current and future periods. Retrospective treatment is for changes in accounting policy.',
  ['Retrospective restatement applies to a change in accounting policy, not to a revised estimate.', 'The earlier estimate was reasonable when it was made, so revising it on new information is not an error.']],
['Income statement concepts', 'Compared with expensing a cost immediately, capitalizing it will most likely result in the current period showing:', 'higher cash flow from operations and lower cash flow from investing', 'lower cash flow from operations and higher cash flow from investing', 'the same cash flow from operations and from investing', 'A capitalized outlay is reported as an investing outflow, so operating cash flow is higher than if the cost had been expensed. Total cash flow is the same either way.',
  ['This is the effect reversed: capitalizing moves the outflow out of operations and into investing.', 'Only total cash flow is the same. Where the outflow is reported changes.']]],
st: [['Income statement concepts', [
'Revenue is recognized when, or as, a performance obligation is satisfied.',
'Results of discontinued operations are reported separately from continuing operations, net of tax.',
'Antidilutive securities are excluded from the calculation of diluted EPS.'], [
['A change in accounting policy is normally applied prospectively, with no adjustment to prior periods.', 'A change in policy is applied retrospectively so that periods are comparable; it is changes in estimates that are prospective.'],
['Capitalizing a cost lowers reported profit in the period the cost is incurred.', 'Capitalizing defers the expense, so current-period profit is higher.'],
['Diluted EPS can be higher than basic EPS.', 'Securities that would raise EPS are antidilutive and excluded, so diluted EPS is never above basic EPS.']]]],
gen: [
['Basic EPS', (R) => {
  const ni = R.int(20, 80) * 10, pd = R.int(1, 6) * 5, s0 = R.int(10, 40) * 10, add = R.int(2, 8) * 10, mo = R.pick([3, 4, 6, 8, 9]), w = s0 + add * (12 - mo) / 12, eps = (ni - pd) / w;
  return { q: `A company reports net income of $${ni} million and pays preferred dividends of $${pd} million. It began the year with ${s0} million common shares and issued ${add} million more at the end of month ${mo}. Basic EPS is closest to:`,
    a: F.usd(eps), w: [F.usd(ni / w), F.usd((ni - pd) / (s0 + add)), F.usd((ni - pd) / s0)],
    e: [`Weighted average shares = ${s0} + ${add} × ${12 - mo} ÷ 12 = ${F.n(w, 1)} million.`, `Earnings available to common shareholders = ${ni} − ${pd} = ${ni - pd} million.`, `Basic EPS = ${ni - pd} ÷ ${F.n(w, 1)} = ${F.usd(eps)}.`] };
}],
['Diluted EPS', (R) => {
  const ni = R.int(20, 60) * 10, sh = R.int(10, 30) * 10, opt = R.int(1, 5) * 10, x = R.int(10, 30), avg = x + R.int(4, 20), back = opt * x / avg, inc = opt - back;
  return { q: `A company has net income of $${ni} million and ${sh} million weighted average common shares. It also has ${opt} million options outstanding with an exercise price of $${x}. The average share price for the year was $${avg}. Diluted EPS is closest to:`,
    a: F.usd(ni / (sh + inc)), w: [F.usd(ni / sh), F.usd(ni / (sh + opt))],
    e: [`Treasury stock method: exercise raises ${opt} × $${x} = $${opt * x} million, which buys back ${F.n(back)} million shares at $${avg}.`, `Net new shares = ${opt} − ${F.n(back)} = ${F.n(inc)} million.`, `Diluted EPS = ${ni} ÷ (${sh} + ${F.n(inc)}) = ${F.usd(ni / (sh + inc))}, against basic EPS of ${F.usd(ni / sh)}.`] };
}],
['Diluted EPS', (R) => {
  const ni = R.int(20, 60) * 10, sh = R.int(10, 30) * 10, face = R.int(15, 45) * 10, cpn = R.step(0.04, 0.08, 0.01), t = R.step(0.2, 0.3, 0.05), ns = R.int(4, 20), intr = face * cpn, adj = intr * (1 - t), dil = (ni + adj) / (sh + ns);
  if (dil > ni / sh - 0.02) return null;
  return { q: `Net income is $${ni} million and the weighted average number of common shares is ${sh} million. The company also had $${face} million of ${F.pct(cpn, 0)} convertible bonds outstanding all year, convertible into ${ns} million shares. The tax rate is ${F.pct(t, 0)}. Diluted EPS is closest to:`,
    a: F.usd(dil), w: [F.usd(ni / sh), F.usd(ni / (sh + ns))],
    e: [`If converted, the interest would not be paid. After-tax interest saved = ${face} × ${F.pct(cpn, 0)} × (1 − ${F.n(t)}) = ${F.n(adj)} million.`, `Diluted EPS = (${ni} + ${F.n(adj)}) ÷ (${sh} + ${ns}) = ${F.usd(dil)}.`, `This is below basic EPS of ${F.usd(ni / sh)}, so the bonds are dilutive and must be included.`] };
}]] },

/* 3 */
{ t: 'Analyzing Balance Sheets',
gist: 'The balance sheet shows what a company controls and owes at one date. Read it knowing which numbers are historical cost, which are fair value and which are management estimates.',
pts: [
'**Intangibles**: purchased intangibles are capitalized. Research is expensed under both frameworks. Development is capitalized under IFRS when criteria are met and expensed under US GAAP, software excepted.',
'**Goodwill** = purchase price − fair value of identifiable net assets acquired. It is not amortized; it is tested for impairment at least annually.',
'**Financial assets**: amortized cost (interest only in profit), fair value through other comprehensive income (unrealized gains in equity), fair value through profit or loss (unrealized gains in profit).',
'**Liabilities**: deferred revenue is cash received before the goods or service are delivered. Accrued expenses are costs incurred but not yet paid.',
'**Equity**: contributed capital, retained earnings, accumulated other comprehensive income, treasury shares (a deduction) and non-controlling interest.',
'**Ratios**: liquidity (current, quick, cash) and solvency (debt-to-equity, debt-to-assets, financial leverage = assets ÷ equity). A common-size balance sheet divides each line by total assets.'],
f: [['Goodwill', 'purchase price − fair value of net identifiable assets'],
['Current ratio', 'current assets ÷ current liabilities'],
['Financial leverage', 'total assets ÷ total equity']],
trap: ['Internally generated goodwill and brands are never capitalized.', 'Treasury shares reduce equity and carry no votes or dividends.'],
qs: [
['Balance sheet concepts', 'A company spends heavily on developing a new product that meets all the criteria for technical and commercial feasibility. The development costs are most likely:', 'capitalized under IFRS and expensed under US GAAP', 'expensed under IFRS and capitalized under US GAAP', 'capitalized under both IFRS and US GAAP', 'IFRS requires capitalization of development costs once the criteria are met. US GAAP generally expenses both research and development, with an exception for certain software costs.',
  ['It is the other way round: IFRS capitalizes qualifying development costs and US GAAP expenses them.', 'US GAAP generally expenses development costs, with a narrow exception for some software.']],
['Balance sheet concepts', 'A debt security is classified as measured at fair value through other comprehensive income. An unrealized gain on it is reported:', 'in other comprehensive income, not in net income', 'in net income for the period', 'nowhere until the security is sold', 'The security is carried at fair value on the balance sheet, and the unrealized change goes to other comprehensive income. Only interest and realized gains affect net income.',
  ['Unrealized gains pass through net income only for securities measured at fair value through profit or loss.', 'That describes amortized cost. Under this classification the security is remeasured to fair value each period.']]],
st: [['Balance sheet concepts', [
'Goodwill is tested for impairment at least annually and is not amortized.',
'Deferred revenue is a liability that arises when cash is received before goods or services are delivered.',
'Treasury shares are reported as a reduction in shareholders’ equity.'], [
['Research costs are capitalized under IFRS when the project is expected to be profitable.', 'Research costs are always expensed. Only development costs can be capitalized under IFRS.'],
['Unrealized gains on securities measured at amortized cost are reported in net income.', 'At amortized cost, changes in fair value are not recognized at all; only interest income is.'],
['Goodwill arises when a company builds a strong brand through its own advertising.', 'Internally generated goodwill is not recognized. Goodwill is recorded only in an acquisition.']]]],
gen: [
['Goodwill', (R) => {
  const price = R.int(50, 150) * 10, bv = R.int(60, 200) * 10, up = R.int(2, 12) * 10, liab = R.int(20, 80) * 10, net = bv + up - liab;
  if (price < net + 30) return null;
  return { q: `An acquirer pays $${N(price)} million for all of a target company. The target’s identifiable assets have a book value of $${N(bv)} million and a fair value that is $${up} million higher. Its liabilities have a fair value of $${N(liab)} million. Goodwill recognized on the acquisition is closest to:`,
    a: `$${N(price - net)} million`, w: [`$${N(price - (bv - liab))} million`, `$${N(Math.abs(price - bv - up))} million`],
    e: [`Fair value of identifiable assets = ${N(bv)} + ${up} = ${N(bv + up)}.`, `Fair value of net identifiable assets = ${N(bv + up)} − ${N(liab)} = ${N(net)}.`, `Goodwill = ${N(price)} − ${N(net)} = $${N(price - net)} million. Using book values instead of fair values overstates goodwill.`] };
}],
['Liquidity ratios', (R) => {
  const cash = R.int(2, 10) * 10, ms = R.int(1, 6) * 10, ar = R.int(4, 15) * 10, inv = R.int(5, 20) * 10, cl = R.int(10, 30) * 10, k = R.int(0, 2);
  const v = [(cash + ms + ar + inv) / cl, (cash + ms + ar) / cl, (cash + ms) / cl];
  return { q: `A company reports cash of ${cash}, marketable securities of ${ms}, receivables of ${ar}, inventory of ${inv} and current liabilities of ${cl}. Its ${['current', 'quick', 'cash'][k]} ratio is closest to:`,
    a: F.n(v[k]), w: v.filter((_, i) => i !== k).map(x => F.n(x)),
    e: [`Current ratio = (${cash} + ${ms} + ${ar} + ${inv}) ÷ ${cl} = ${F.n(v[0])}.`, `Quick ratio leaves out inventory: (${cash} + ${ms} + ${ar}) ÷ ${cl} = ${F.n(v[1])}.`, `Cash ratio keeps only cash and marketable securities: (${cash} + ${ms}) ÷ ${cl} = ${F.n(v[2])}.`] };
}]] },

/* 4 */
{ t: 'Analyzing Statements of Cash Flows I',
gist: 'Profit is an opinion; cash is a fact. The cash flow statement sorts cash movements into operating, investing and financing, and can be built from the income statement and two balance sheets.',
pts: [
'**US GAAP classification**: interest paid, interest received and dividends received are operating; dividends paid are financing. **IFRS** allows interest and dividends received in operating or investing, and interest and dividends paid in operating or financing.',
'**Indirect method**: start with net income, add back non-cash charges, remove gains and losses on asset sales, then adjust for working capital.',
'An increase in an operating asset uses cash (subtract). An increase in an operating liability provides cash (add).',
'**Direct method**: cash collected from customers = revenue − increase in receivables. Cash paid to suppliers = cost of goods sold + increase in inventory − increase in payables.',
'**Investing**: purchases and sales of long-lived assets and investments. Sale proceeds = carrying amount + gain. **Financing**: debt and equity issued or repaid, and dividends.',
'Non-cash investing and financing transactions are disclosed separately, not shown in the statement.'],
f: [['Indirect CFO', 'net income + non-cash charges − gains + losses − Δ operating assets + Δ operating liabilities'],
['Cash from customers', 'revenue − Δ accounts receivable'],
['Cash paid to suppliers', 'COGS + Δ inventory − Δ accounts payable']],
ex: ['Net income is 200. Depreciation is 50, there is a 10 gain on selling equipment, receivables rose 30, inventory fell 15 and payables rose 20. Find cash flow from operations.',
'Start with net income: 200.',
'Add depreciation, a non-cash charge: 250.',
'Subtract the gain, because the sale proceeds belong in investing: 240.',
'Receivables rose (cash not yet collected): 240 − 30 = 210.',
'Inventory fell (less cash tied up): 210 + 15 = 225.',
'Payables rose (bills not yet paid): 225 + 20 = 245.'],
trap: ['The whole proceeds of an asset sale go in investing, so the gain must come out of operating cash flow.', 'Under US GAAP, dividends paid are financing but dividends received are operating.'],
qs: [
['Cash flow statement concepts', 'Under US GAAP, interest paid on a company’s bonds is classified as a cash flow from:', 'operating activities', 'financing activities', 'investing activities', 'US GAAP puts interest paid in operating activities. IFRS would allow either operating or financing.',
  ['Classifying interest paid as financing is a choice that IFRS allows, not US GAAP.', 'Investing activities cover buying and selling long-term assets and investments, not the cost of borrowing.']],
['Cash flow statement concepts', 'A company sells equipment at a gain. Under the indirect method, the gain is:', 'subtracted from net income in operating activities, with the full proceeds shown in investing', 'added to net income in operating activities', 'shown as an inflow in financing activities', 'The gain is already in net income but is not an operating cash flow. It is removed from operating activities, and the entire sale proceeds are reported as an investing inflow.',
  ['Adding it would count the gain twice. Non-cash charges such as depreciation are added back, and gains are taken out.', 'Financing activities are transactions with lenders and owners. Selling equipment is an investing activity.']]],
st: [['Cash flow statement concepts', [
'An increase in accounts payable is added to net income when calculating operating cash flow under the indirect method.',
'Under US GAAP, dividends paid to shareholders are a financing cash flow.',
'Cash collected from customers is lower than revenue when accounts receivable increase.'], [
['Depreciation is subtracted from net income under the indirect method because it is an expense.', 'Depreciation is a non-cash expense, so it is added back.'],
['An increase in inventory is a source of cash.', 'Building inventory uses cash, so the increase is subtracted.'],
['Issuing shares in exchange for land is reported as both an investing outflow and a financing inflow.', 'No cash moves, so it is disclosed separately as a non-cash transaction.']]]],
gen: [
['Operating cash flow, indirect method', (R) => {
  const ni = R.int(20, 80) * 5, dep = R.int(4, 20) * 5, gain = R.int(1, 6) * 5, ar = R.pick([-20, -10, 10, 15, 20, 30]), inv = R.pick([-15, -10, 5, 10, 20]), ap = R.pick([-15, -10, 5, 10, 25]), cfo = ni + dep - gain - ar - inv + ap;
  return { q: `For the year a company reports net income of ${ni}, depreciation of ${dep} and a gain of ${gain} on the sale of equipment. Receivables ${move(ar, 'rose', 'fell')}, inventory ${move(inv, 'rose', 'fell')} and accounts payable ${move(ap, 'rose', 'fell')}. Cash flow from operations is closest to:`,
    a: N(cfo), w: [N(ni + dep + gain - ar - inv + ap), N(ni + dep - gain + ar + inv - ap), N(ni + dep - gain - ar - inv - ap)],
    e: [`Net income ${ni} + depreciation ${dep} − gain ${gain} = ${ni + dep - gain}.`,
      `Receivables ${ar > 0 ? 'rose, which uses cash' : 'fell, which frees cash'}: ${ar > 0 ? '−' : '+'}${Math.abs(ar)}. Inventory ${inv > 0 ? 'rose' : 'fell'}: ${inv > 0 ? '−' : '+'}${Math.abs(inv)}. Payables ${ap > 0 ? 'rose, which conserves cash' : 'fell, which uses cash'}: ${ap > 0 ? '+' : '−'}${Math.abs(ap)}.`,
      `Cash flow from operations = ${ni + dep - gain} ${ar > 0 ? '−' : '+'} ${Math.abs(ar)} ${inv > 0 ? '−' : '+'} ${Math.abs(inv)} ${ap > 0 ? '+' : '−'} ${Math.abs(ap)} = ${N(cfo)}.`] };
}],
['Direct method cash flows', (R) => {
  const rev = R.int(50, 200) * 10, ar = R.pick([-40, -20, 20, 30, 50]), cogs = Math.round(rev * R.step(0.5, 0.7, 0.05) / 10) * 10, inv = R.pick([-30, -20, 20, 30, 40]), ap = R.pick([-20, -10, 10, 20, 30]);
  return R.bool()
    ? { q: `Revenue for the year is ${N(rev)}. Accounts receivable ${move(ar, 'increased', 'decreased')}. Cash collected from customers is closest to:`, a: N(rev - ar), w: [N(rev + ar), N(rev)],
        e: ['Cash collected = revenue − increase in receivables.', `= ${N(rev)} ${ar > 0 ? '−' : '+'} ${Math.abs(ar)} = ${N(rev - ar)}.`, ar > 0 ? 'Rising receivables mean some sales have not been collected yet.' : 'Falling receivables mean the company collected more than it billed.'] }
    : { q: `Cost of goods sold is ${N(cogs)}. During the year inventory ${move(inv, 'increased', 'decreased')} and accounts payable ${move(ap, 'increased', 'decreased')}. Cash paid to suppliers is closest to:`, a: N(cogs + inv - ap), w: [N(cogs - inv + ap), N(cogs + inv + ap), N(cogs - inv - ap)],
        e: [`Purchases = cost of goods sold + increase in inventory = ${N(cogs)} ${inv > 0 ? '+' : '−'} ${Math.abs(inv)} = ${N(cogs + inv)}.`, `Cash paid = purchases − increase in payables = ${N(cogs + inv)} ${ap > 0 ? '−' : '+'} ${Math.abs(ap)} = ${N(cogs + inv - ap)}.`, 'Buying more than you sell uses cash; paying suppliers later conserves it.'] };
}]] },

/* 5 */
{ t: 'Analyzing Statements of Cash Flows II',
gist: 'Once the statement is built, use it: is profit backed by cash, where does the cash go, how much is left for investors, and can the company cover its obligations?',
pts: [
'**Evaluation**: identify the main sources and uses of cash, compare operating cash flow with net income, and judge whether the pattern fits the company’s stage of life.',
'Operating cash flow persistently below net income is a warning about **earnings quality**.',
'**Common-size** cash flow statements express each line as a percentage of revenue, or each inflow and outflow as a share of the total.',
'**Free cash flow to the firm** = operating cash flow + interest × (1 − t) − fixed capital investment. **Free cash flow to equity** = operating cash flow − fixed capital investment + net borrowing.',
'**Performance ratios**: cash flow to revenue, cash return on assets, cash return on equity, cash to income.',
'**Coverage ratios**: debt coverage = operating cash flow ÷ total debt; interest coverage = (operating cash flow + interest paid + taxes paid) ÷ interest paid; reinvestment and dividend payment ratios.'],
f: [['FCFF', 'CFO + interest × (1 − t) − FCInv'],
['FCFE', 'CFO − FCInv + net borrowing'],
['Cash interest coverage', '(CFO + interest paid + taxes paid) ÷ interest paid']],
trap: ['The interest add-back in FCFF applies when interest was deducted in operating cash flow, as under US GAAP.', 'A young, growing company normally shows negative investing and positive financing cash flow. That is not a red flag by itself.'],
qs: [
['Cash flow analysis concepts', 'Over three years a company’s net income has grown steadily while its cash flow from operations has fallen. This pattern most likely indicates:', 'deteriorating earnings quality', 'improving earnings quality', 'a mature company returning cash to shareholders', 'Profit that is not turning into cash suggests aggressive revenue recognition or a build-up of receivables and inventory. It is a classic warning sign.',
  ['Earnings quality improves when profit is backed by cash. Here the gap between the two is widening.', 'Dividends and buybacks are financing flows. They do not reduce cash flow from operations.']],
['Cash flow analysis concepts', 'Compared with free cash flow to the firm, free cash flow to equity:', 'adds net borrowing and does not add back after-tax interest', 'adds back after-tax interest and ignores borrowing', 'deducts dividends paid to shareholders', 'Free cash flow to equity is what remains for shareholders after lenders are dealt with: interest stays deducted and net new borrowing is added. Dividends are a use of that cash, not a deduction in calculating it.',
  ['Adding back after-tax interest and leaving out borrowing gives free cash flow to the firm.', 'Dividends are paid out of free cash flow to equity. They are a use of it, not a step in calculating it.']]],
st: [['Cash flow analysis concepts', [
'Free cash flow to the firm is available to both lenders and shareholders.',
'A debt coverage ratio based on operating cash flow measures the ability to repay debt from operations.',
'Positive financing cash flow and negative investing cash flow are typical of a growing company.'], [
['Net borrowing is subtracted when moving from operating cash flow to free cash flow to equity.', 'New borrowing provides cash to shareholders, so it is added.'],
['Operating cash flow that is persistently well below net income is a sign of high earnings quality.', 'It suggests that earnings are not being realized in cash, which is a sign of low quality.'],
['Capital expenditures are added back in calculating free cash flow.', 'Investment in fixed capital is a use of cash and is subtracted.']]]],
gen: [
['Free cash flow', (R) => {
  const cfo = R.int(30, 120) * 10, intr = R.int(2, 12) * 10, t = R.step(0.2, 0.3, 0.05), fc = R.int(10, 60) * 10, nb = R.pick([-60, -40, -20, 20, 40, 80]), ff = cfo + intr * (1 - t) - fc, fe = cfo - fc + nb, k = R.bool();
  return { q: `A company reporting under US GAAP has cash flow from operations of ${N(cfo)}, interest expense of ${intr}, a tax rate of ${F.pct(t, 0)}, capital expenditures of ${fc} and net ${nb > 0 ? 'new borrowing' : 'debt repayment'} of ${Math.abs(nb)}. Free cash flow to ${k ? 'the firm' : 'equity'} is closest to:`,
    a: N(k ? ff : fe), w: k ? [N(cfo - fc), N(cfo + intr - fc), N(fe)] : [N(cfo - fc), N(ff), N(cfo - fc - nb)],
    e: [`FCFF = CFO + interest × (1 − t) − capital expenditures = ${N(cfo)} + ${intr} × ${F.n(1 - t)} − ${fc} = ${N(ff)}.`,
      `FCFE = CFO − capital expenditures + net borrowing = ${N(cfo)} − ${fc} ${nb > 0 ? '+' : '−'} ${Math.abs(nb)} = ${N(fe)}.`,
      `The question asks for free cash flow to ${k ? 'the firm' : 'equity'}: ${N(k ? ff : fe)}.`] };
}],
['Cash flow coverage ratios', (R) => {
  const cfo = R.int(20, 90) * 10, ip = R.int(2, 10) * 10, tp = R.int(2, 12) * 10, debt = R.int(50, 300) * 10, k = R.bool();
  return k
    ? { q: `A company has cash flow from operations of ${N(cfo)}, interest paid of ${ip} and taxes paid of ${tp}. Its cash-based interest coverage ratio is closest to:`, a: F.n((cfo + ip + tp) / ip, 1), w: [F.n(cfo / ip, 1), F.n((cfo + ip) / ip, 1)],
        e: ['Interest coverage on a cash basis = (CFO + interest paid + taxes paid) ÷ interest paid.', `= (${N(cfo)} + ${ip} + ${tp}) ÷ ${ip} = ${F.n((cfo + ip + tp) / ip, 1)}.`, 'Interest and taxes are added back to get the cash available before those payments.'] }
    : { q: `A company has cash flow from operations of ${N(cfo)} and total debt of ${N(debt)}. Its debt coverage ratio is closest to:`, a: F.n(cfo / debt), w: [F.n(debt / cfo), F.n(cfo / (debt + cfo))],
        e: ['Debt coverage = cash flow from operations ÷ total debt.', `= ${N(cfo)} ÷ ${N(debt)} = ${F.n(cfo / debt)}.`, 'A higher ratio means the company could repay its debt from operations in fewer years.'] };
}]] },

/* 6 */
{ t: 'Analysis of Inventories',
gist: 'The same goods can produce different profits depending on which costs are matched to sales. Learn what each method does to cost of goods sold, inventory, tax and cash when prices are rising.',
pts: [
'**Cost flow**: FIFO and weighted average are allowed under IFRS and US GAAP. LIFO is allowed only under US GAAP.',
'**Rising prices**: LIFO gives higher cost of goods sold, lower profit, lower tax and higher cash flow, with an understated balance sheet inventory. FIFO gives the opposite, with inventory close to current cost.',
'**LIFO reserve** = FIFO inventory − LIFO inventory. FIFO cost of goods sold = LIFO cost of goods sold − increase in the reserve. A **LIFO liquidation** releases old, cheap costs and inflates profit temporarily.',
'**Measurement**: IFRS uses the lower of cost and net realizable value and allows a write-down to be reversed. US GAAP does not allow reversals.',
'**Net realizable value** = estimated selling price − costs to complete and sell.',
'**Ratios**: inventory turnover = cost of goods sold ÷ average inventory; days of inventory on hand = 365 ÷ turnover.'],
f: [['Cost of goods sold', 'beginning inventory + purchases − ending inventory'],
['FIFO inventory', 'LIFO inventory + LIFO reserve'],
['FIFO COGS', 'LIFO COGS − Δ LIFO reserve']],
ex: ['A company buys 100 units at 10, then 100 at 12, then 100 at 14, and sells 200 units. Compare cost of goods sold under FIFO and LIFO.',
'FIFO sells the oldest units first: 100 × 10 + 100 × 12 = 2,200. Ending inventory = 100 × 14 = 1,400.',
'LIFO sells the newest units first: 100 × 14 + 100 × 12 = 2,600. Ending inventory = 100 × 10 = 1,000.',
'With rising prices LIFO shows 400 more cost of goods sold, 400 less pre-tax profit and 400 less inventory.',
'The LIFO reserve is 1,400 − 1,000 = 400.'],
trap: ['Under LIFO with rising prices, profit is lower but cash flow is higher because tax is lower.', 'FIFO gives the same result under periodic and perpetual systems; LIFO and weighted average may not.'],
qs: [
['Inventory concepts', 'During a period of rising prices and stable inventory quantities, a company using LIFO instead of FIFO will most likely report:', 'lower net income and higher cash flow from operations', 'higher net income and higher cash flow from operations', 'lower net income and lower cash flow from operations', 'LIFO matches the newest, most expensive costs to sales, so profit and taxes are lower. Lower tax payments mean higher operating cash flow.',
  ['LIFO charges the newest, highest costs to cost of goods sold, so net income is lower, not higher.', 'Lower profit means lower tax payments, which raises operating cash flow.']],
['Inventory concepts', 'A company wrote inventory down last year. This year the market has recovered. A reversal of the write-down is most likely:', 'permitted under IFRS but not under US GAAP', 'permitted under US GAAP but not under IFRS', 'required under both IFRS and US GAAP', 'IFRS allows reversal up to the amount of the original write-down. US GAAP prohibits reversing an inventory write-down.',
  ['It is the other way round: US GAAP prohibits the reversal and IFRS allows it.', 'US GAAP does not allow it at all, and under IFRS the reversal is limited to the original write-down.']]],
st: [['Inventory concepts', [
'Under FIFO, ending inventory is valued at the most recent purchase costs.',
'The LIFO reserve is the difference between inventory reported under FIFO and inventory reported under LIFO.',
'A LIFO liquidation in a period of rising prices produces unusually high gross profit.'], [
['LIFO is permitted under IFRS.', 'IFRS prohibits LIFO; it is allowed only under US GAAP.'],
['When prices are rising, FIFO produces a higher cost of goods sold than LIFO.', 'FIFO matches the older, cheaper costs to sales, so its cost of goods sold is lower.'],
['Net realizable value is the cost of replacing the inventory today.', 'It is the estimated selling price less the costs to complete and sell.']]]],
gen: [
['Inventory cost flow', (R) => {
  const u = [0, 0, 0].map(() => R.int(2, 6) * 100), c0 = R.int(10, 20), c = [c0, c0 + R.int(1, 4), 0]; c[2] = c[1] + R.int(1, 4);
  const tot = M.sum(u), sold = Math.round(tot * R.step(0.5, 0.8, 0.1) / 100) * 100, take = o => { let left = sold, cost = 0; o.forEach(i => { const n = Math.min(left, u[i]); cost += n * c[i]; left -= n; }); return cost; };
  const v = [take([0, 1, 2]), take([2, 1, 0]), sold * M.sum(u.map((x, i) => x * c[i])) / tot], k = R.int(0, 2);
  return { q: `A company with no opening inventory makes three purchases, in this order:\n${u[0]} units at $${c[0]}\n${u[1]} units at $${c[1]}\n${u[2]} units at $${c[2]}\nIt sells ${N(sold)} units. Using a periodic system, cost of goods sold under ${['FIFO', 'LIFO', 'weighted average cost'][k]} is closest to:`,
    a: F.usd(v[k], 0), w: v.filter((_, i) => i !== k).map(x => F.usd(x, 0)),
    e: [`FIFO takes the oldest units first and gives ${F.usd(v[0], 0)}.`, `LIFO takes the newest units first and gives ${F.usd(v[1], 0)}.`,
      `Weighted average: total cost ${F.usd(M.sum(u.map((x, i) => x * c[i])), 0)} ÷ ${N(tot)} units = ${F.usd(M.sum(u.map((x, i) => x * c[i])) / tot)} a unit, × ${N(sold)} = ${F.usd(v[2], 0)}.`,
      'With rising prices the order is always FIFO < weighted average < LIFO for cost of goods sold.'] };
}],
['LIFO to FIFO conversion', (R) => {
  const il = R.int(20, 80) * 10, r0 = R.int(3, 12) * 10, r1 = r0 + R.pick([-20, -10, 10, 20, 30]), cg = R.int(50, 200) * 10, k = R.bool();
  return { q: `A company using LIFO reports ending inventory of ${N(il)} and cost of goods sold of ${N(cg)}. Its LIFO reserve was ${r0} at the start of the year and ${r1} at the end. On a FIFO basis, ${k ? 'ending inventory' : 'cost of goods sold'} would be closest to:`,
    a: N(k ? il + r1 : cg - (r1 - r0)), w: k ? [N(il - r1), N(il + r1 - r0)] : [N(cg + (r1 - r0)), N(cg - r1)],
    e: [`FIFO inventory = LIFO inventory + LIFO reserve = ${N(il)} + ${r1} = ${N(il + r1)}.`, `FIFO cost of goods sold = LIFO cost of goods sold − change in reserve = ${N(cg)} − (${F.n(r1 - r0, 0)}) = ${N(cg - (r1 - r0))}.`, 'Use the ending reserve for the balance sheet and the change in the reserve for the income statement.'] };
}]] },

/* 7 */
{ t: 'Analysis of Long-Term Assets',
gist: 'Long-lived assets are costs waiting to be expensed. Management chooses how fast, and must write them down when they are no longer worth their carrying amount.',
pts: [
'**Capitalize** the purchase price plus everything needed to get the asset ready for use, including interest during construction.',
'**Depreciation**: straight-line = (cost − salvage) ÷ life. Double-declining balance = 2 ÷ life × opening carrying amount, ignoring salvage until the floor is reached. Accelerated methods lower early profits.',
'**Impairment, IFRS**: loss if carrying amount exceeds the recoverable amount, which is the higher of fair value less costs to sell and value in use. Reversals are allowed, except for goodwill.',
'**Impairment, US GAAP**: first test recoverability against undiscounted cash flows; if it fails, the loss is carrying amount minus fair value. No reversals for assets held for use.',
'**Revaluation model** (IFRS only): increases go to a revaluation surplus in equity; decreases go to profit unless they reverse an earlier surplus.',
'**Estimates from disclosures**: average age = accumulated depreciation ÷ annual depreciation; remaining life = net PP&E ÷ annual depreciation.'],
f: [['Straight-line', '(cost − salvage value) ÷ useful life'],
['Double-declining balance', '(2 ÷ useful life) × opening carrying amount'],
['Average age', 'accumulated depreciation ÷ depreciation expense'],
['Gain on sale', 'sale proceeds − carrying amount']],
trap: ['Under US GAAP an asset whose undiscounted cash flows exceed its carrying amount is not impaired, even if its fair value is lower.', 'Impairment is a non-cash charge: it lowers profit and assets but not cash flow.'],
qs: [
['Long-lived asset concepts', 'Under US GAAP, an asset held for use is tested for impairment by first comparing its carrying amount with:', 'the undiscounted future cash flows expected from the asset', 'the asset’s fair value', 'the present value of the future cash flows expected from the asset', 'The recoverability test uses undiscounted cash flows. Only if the carrying amount is not recoverable is a loss measured, as carrying amount less fair value.',
  ['Fair value is used in the second step, to measure the loss once the asset has failed the recoverability test.', 'Discounted cash flows belong to the IFRS test, which compares the carrying amount with the recoverable amount.']],
['Long-lived asset concepts', 'A company using the revaluation model under IFRS revalues land upward for the first time. The increase is most likely reported:', 'in other comprehensive income, as a revaluation surplus', 'in net income, as a gain', 'as a reduction of depreciation expense', 'An initial upward revaluation bypasses profit and goes to equity as a revaluation surplus. It would go to profit only to the extent it reversed an earlier loss on the same asset.',
  ['An upward revaluation goes to profit only to the extent that it reverses a loss previously charged to profit on the same asset.', 'Land is not depreciated, and a revaluation changes the carrying amount, not an expense.']]],
st: [['Long-lived asset concepts', [
'An accelerated depreciation method reports lower profit in the early years of an asset’s life than the straight-line method.',
'Under IFRS, the recoverable amount is the higher of fair value less costs to sell and value in use.',
'An impairment loss reduces net income but does not reduce cash flow from operations.'], [
['Under US GAAP, impairment losses on assets held for use can be reversed if fair value recovers.', 'US GAAP prohibits reversal for assets held for use; IFRS permits it, except for goodwill.'],
['Interest incurred while constructing an asset for the company’s own use is expensed as incurred.', 'It is capitalized as part of the asset’s cost.'],
['The revaluation model for property, plant and equipment is available under both IFRS and US GAAP.', 'US GAAP requires the cost model; revaluation is an IFRS option.']]]],
gen: [
['Depreciation methods', (R) => {
  const cost = R.int(10, 50) * 1000, life = R.pick([4, 5, 8, 10]), sal = cost * R.pick([0.1, 0.2]), sl = (cost - sal) / life, d1 = cost * 2 / life, d2 = (cost - d1) * 2 / life, k = R.bool();
  return { q: `Equipment costs ${F.usd(cost, 0)}, has a ${life}-year useful life and an expected salvage value of ${F.usd(sal, 0)}. Depreciation expense in year 2 under the ${k ? 'double-declining balance' : 'straight-line'} method is closest to:`,
    a: F.usd(k ? d2 : sl, 0), w: k ? [F.usd(d1, 0), F.usd(sl, 0), F.usd((cost - sal - (cost - sal) * 2 / life) * 2 / life, 0)] : [F.usd(cost / life, 0), F.usd(d2, 0)],
    e: [`Straight-line: (${N(cost)} − ${N(sal)}) ÷ ${life} = ${F.usd(sl, 0)} every year.`,
      `Double-declining balance uses a rate of 2 ÷ ${life} = ${F.pct(2 / life, 0)} on the opening carrying amount and ignores salvage. Year 1: ${F.usd(d1, 0)}.`,
      `Year 2: ${F.pct(2 / life, 0)} × (${N(cost)} − ${N(d1)}) = ${F.usd(d2, 0)}.`] };
}],
['Impairment', (R) => {
  const carry = R.int(50, 120) * 10, und = carry + R.pick([-150, -100, -50, 40, 80]), fv = Math.min(carry, und) - R.int(5, 20) * 10, viu = fv + R.pick([-30, 20, 40]), ifrs = carry - Math.max(fv, viu), us = carry > und ? carry - fv : 0, k = R.bool();
  return { q: `A machine has a carrying amount of ${N(carry)}. Expected undiscounted future cash flows are ${N(und)}, fair value less costs to sell is ${N(fv)} and value in use is ${N(viu)}. The impairment loss recognized under ${k ? 'IFRS' : 'US GAAP'} is closest to:`,
    a: N(k ? ifrs : us), w: [N(k ? us : ifrs), N(Math.abs(carry - und)), N(carry - Math.min(fv, viu)), '0'],
    e: [`IFRS: recoverable amount is the higher of ${N(fv)} and ${N(viu)}, which is ${N(Math.max(fv, viu))}. Loss = ${N(carry)} − ${N(Math.max(fv, viu))} = ${N(ifrs)}.`,
      `US GAAP: compare the carrying amount of ${N(carry)} with undiscounted cash flows of ${N(und)}. The asset is ${carry > und ? 'not recoverable, so the loss is carrying amount − fair value = ' + N(us) : 'recoverable, so no loss is recognized'}.`,
      `Under ${k ? 'IFRS' : 'US GAAP'} the loss is ${N(k ? ifrs : us)}.`] };
}],
['Age of assets', (R) => {
  const dep = R.int(3, 10) * 10, age = R.int(2, 8), rem = R.int(3, 10), acc = dep * age, net = dep * rem, k = R.bool();
  return { q: `A company reports gross property, plant and equipment of ${N(acc + net)}, accumulated depreciation of ${N(acc)} and annual depreciation expense of ${dep}, using the straight-line method. The estimated ${k ? 'average age' : 'average remaining useful life'} of its assets is closest to:`,
    a: `${k ? age : rem} years`, w: [`${k ? rem : age} years`, `${age + rem} years`],
    e: [`Average age = accumulated depreciation ÷ annual depreciation = ${N(acc)} ÷ ${dep} = ${age} years.`, `Remaining life = net PP&E ÷ annual depreciation = ${N(net)} ÷ ${dep} = ${rem} years.`, `Total useful life = gross PP&E ÷ annual depreciation = ${age + rem} years.`] };
}]] },

/* 8 */
{ t: 'Topics in Long-Term Liabilities and Equity',
gist: 'Three promises that used to hide off the balance sheet or outside profit: leases, pensions and share-based pay. Know where each now appears.',
pts: [
'**Lessee, IFRS**: nearly every lease creates a right-of-use asset and a lease liability. Expense is depreciation plus interest, which is higher in the early years.',
'**Lessee, US GAAP**: a finance lease is treated the same way. An operating lease also goes on the balance sheet, but the income statement shows a single straight-line lease expense and all payments are operating cash flows.',
'**Lessor**: in a finance lease the asset is replaced by a lease receivable and interest income is earned. In an operating lease the lessor keeps the asset, depreciates it and reports rental income.',
'**Defined contribution** plans: the expense is the contribution and the employee bears investment risk. **Defined benefit** plans: the employer bears the risk and reports the funded status, plan assets minus the benefit obligation.',
'**Pension cost**: under IFRS, service cost and net interest go to profit and remeasurements go to other comprehensive income. Under US GAAP, profit includes service cost, interest cost and the expected return on plan assets.',
'**Share-based compensation** is measured at fair value on the grant date and expensed over the vesting period. No cash leaves the company.'],
f: [['Lease liability', 'present value of the lease payments'],
['Interest on a lease', 'opening lease liability × discount rate'],
['Funded status', 'fair value of plan assets − pension obligation']],
trap: ['For a lessee, a finance lease gives higher operating cash flow than an operating lease, because the principal part of each payment is a financing outflow.', 'Stock option expense is spread over the vesting period, not booked at the grant date or at exercise.'],
qs: [
['Lease, pension and compensation concepts', 'Under US GAAP, a lessee that classifies a lease as an operating lease will most likely report:', 'a single straight-line lease expense, with a right-of-use asset and lease liability on the balance sheet', 'depreciation and interest expense, with no asset or liability on the balance sheet', 'rental income and depreciation of the leased asset', 'Operating leases are on the balance sheet under current US GAAP, but the income statement shows one level expense instead of separate depreciation and interest. Rental income and depreciation describe the lessor.',
  ['Separate depreciation and interest describe a finance lease, and both kinds of lease now appear on the lessee’s balance sheet.', 'Rental income and depreciation of the leased asset are what the lessor reports under an operating lease.']],
['Lease, pension and compensation concepts', 'In a defined benefit pension plan, the risk that plan assets earn less than expected is borne by:', 'the employer', 'the employees', 'the plan’s investment manager', 'The employer has promised a specified benefit and must make up any shortfall. In a defined contribution plan that investment risk sits with the employee.',
  ['Employees bear the investment risk in a defined contribution plan, where the benefit depends on how the assets perform.', 'The manager is paid to run the assets but has no obligation to fund a shortfall.']]],
st: [['Lease, pension and compensation concepts', [
'A lessee’s interest expense on a lease is higher in the early years because the liability is larger.',
'A defined benefit plan is overfunded when the fair value of plan assets exceeds the benefit obligation.',
'Share-based compensation expense is recognized over the vesting period.'], [
['Under IFRS, a lessee keeps most leases off the balance sheet and expenses the payments as rent.', 'IFRS puts almost all leases on the balance sheet as a right-of-use asset and a lease liability.'],
['In a defined contribution plan, the employer guarantees the amount of the retirement benefit.', 'The employer only promises the contribution; the eventual benefit depends on investment results.'],
['Granting stock options reduces the company’s cash at the grant date.', 'Options are a non-cash expense recognized over the vesting period.']]]],
gen: [
['Lease accounting', (R) => {
  const pmt = R.int(10, 50) * 1000, n = R.pick([4, 5, 6, 8]), r = R.step(0.04, 0.09, 0.01), pv = M.ann(pmt, r, n), i1 = pv * r, k = R.int(0, 2);
  return { q: `A lessee signs a ${n}-year lease with payments of ${F.usd(pmt, 0)} at the end of each year. The interest rate implicit in the lease is ${F.pct(r, 0)}. ` + ['The lease liability recognized at inception is closest to:', 'Interest expense on the lease liability in the first year is closest to:', 'The reduction in the lease liability in the first year is closest to:'][k],
    a: F.usd([pv, i1, pmt - i1][k], 0), w: [[F.usd(pmt * n, 0), F.usd(M.pv(pmt * n, r, n), 0)], [F.usd(pmt * r, 0), F.usd(pmt * n * r, 0)], [F.usd(pmt, 0), F.usd(i1, 0), F.usd(pv / n, 0)]][k],
    e: [`Lease liability = present value of ${n} payments of ${N(pmt)} at ${F.pct(r, 0)} = ${F.usd(pv, 0)}. Calculator: N = ${n}, I/Y = ${F.n(r * 100, 0)}, PMT = ${pmt}, CPT PV.`,
      `Year 1 interest = ${F.usd(pv, 0)} × ${F.pct(r, 0)} = ${F.usd(i1, 0)}.`,
      `Year 1 reduction in the liability = payment − interest = ${N(pmt)} − ${N(i1)} = ${F.usd(pmt - i1, 0)}.`] };
}],
['Funded status', (R) => {
  const pa = R.int(40, 120) * 10, gap = R.pick([-150, -80, -40, 50, 100, 160]), pbo = pa - gap;
  return { q: `A defined benefit pension plan has plan assets with a fair value of ${N(pa)} and a benefit obligation of ${N(pbo)}. The sponsoring company’s balance sheet will most likely show a net pension:`,
    a: `${gap > 0 ? 'asset' : 'liability'} of ${Math.abs(gap)}`, w: [`${gap > 0 ? 'liability' : 'asset'} of ${Math.abs(gap)}`, `liability of ${N(pbo)}`],
    e: ['Funded status = fair value of plan assets − benefit obligation.', `= ${N(pa)} − ${N(pbo)} = ${F.n(gap, 0)}.`, `The plan is ${gap > 0 ? 'overfunded, so a net asset' : 'underfunded, so a net liability'} is reported. Only the net amount goes on the balance sheet.`] };
}]] },

/* 9 */
{ t: 'Analysis of Income Taxes',
gist: 'Tax rules and accounting rules recognize income and expenses at different times. Deferred taxes are the bookkeeping for those timing gaps.',
pts: [
'**Income tax expense** = taxes payable + increase in deferred tax liabilities − increase in deferred tax assets.',
'**Deferred tax liability**: tax will be paid later. It arises when an asset’s carrying amount exceeds its tax base, as with faster depreciation for tax.',
'**Deferred tax asset**: tax has effectively been prepaid. It arises from items expensed in the accounts before they are deductible, such as warranty provisions, and from tax loss carryforwards.',
'**Permanent differences**, such as fines or tax-exempt income, never reverse. They create no deferred tax and make the effective rate differ from the statutory rate.',
'**Rate changes**: deferred balances are remeasured at the new rate. A rate cut shrinks a liability (lower tax expense) and shrinks an asset (higher tax expense).',
'A deferred tax asset is reduced by a **valuation allowance** under US GAAP when it is more likely than not that it will not be realized.'],
f: [['Income tax expense', 'taxes payable + Δ DTL − Δ DTA'],
['Deferred tax liability', '(carrying amount − tax base) × tax rate'],
['Effective tax rate', 'income tax expense ÷ pre-tax income']],
ex: ['A machine costs 1,000 and is depreciated over 10 years in the accounts and over 5 years for tax. The tax rate is 25%. What deferred tax arises at the end of year 1?',
'Carrying amount = 1,000 − 100 = 900.',
'Tax base = 1,000 − 200 = 800.',
'Temporary difference = 900 − 800 = 100. The asset’s carrying amount is above its tax base.',
'Deferred tax liability = 100 × 25% = 25. Tax paid this year is 25 less than the tax expense reported.'],
trap: ['An asset with carrying amount above tax base gives a liability. For a liability, the logic is reversed.', 'A deferred tax liability that is never expected to reverse is treated as equity by analysts.'],
qs: [
['Income tax concepts', 'A company accrues warranty expense in its accounts when products are sold, but tax law allows a deduction only when claims are paid. This most likely creates:', 'a deferred tax asset', 'a deferred tax liability', 'a permanent difference', 'The expense is recognized in the accounts before it is deductible, so taxable income is higher now and lower later. The future tax saving is a deferred tax asset.',
  ['A deferred tax liability arises when taxable income is lower now and higher later, as with accelerated tax depreciation.', 'The expense will be deductible once claims are paid, so the difference reverses. That makes it temporary.']],
['Income tax concepts', 'A company pays a fine that is never deductible for tax purposes. The fine most likely:', 'raises the effective tax rate above the statutory rate without creating deferred tax', 'creates a deferred tax asset', 'creates a deferred tax liability', 'A difference that never reverses is permanent. It affects the effective tax rate in the period but gives rise to no deferred tax.',
  ['A deferred tax asset needs a future deduction. This cost will never be deductible.', 'A deferred tax liability needs tax that is postponed to a later period. Nothing here reverses.']]],
st: [['Income tax concepts', [
'Using faster depreciation for tax than for financial reporting creates a deferred tax liability.',
'A tax loss carryforward can give rise to a deferred tax asset.',
'Permanent differences cause the effective tax rate to differ from the statutory rate.'], [
['A reduction in the tax rate increases the carrying amount of an existing deferred tax liability.', 'The liability is remeasured at the lower rate, so it falls.'],
['Income tax expense always equals the taxes payable for the period.', 'It also includes the change in deferred tax liabilities and assets.'],
['A valuation allowance increases the reported amount of a deferred tax asset.', 'It reduces the asset to the amount expected to be realized.']]]],
gen: [
['Deferred tax from depreciation', (R) => {
  const cost = R.int(20, 80) * 10, al = R.pick([8, 10]), tl = R.pick([4, 5]), t = R.step(0.2, 0.3, 0.05), yr = R.int(1, 3), cv = cost - cost / al * yr, tb = cost - cost / tl * yr, d = (cv - tb) * t;
  return { q: `Equipment costing ${N(cost)} is depreciated straight-line over ${al} years for financial reporting and over ${tl} years for tax, with no salvage value. The tax rate is ${F.pct(t, 0)}. At the end of year ${yr} the company reports a deferred tax:`,
    a: `liability of ${F.n(d, 1)}`, w: [`asset of ${F.n(d, 1)}`, `liability of ${F.n(cv - tb, 1)}`],
    e: [`Carrying amount = ${N(cost)} − ${yr} × ${F.n(cost / al, 1)} = ${F.n(cv, 1)}.`, `Tax base = ${N(cost)} − ${yr} × ${F.n(cost / tl, 1)} = ${F.n(tb, 1)}.`,
      `The carrying amount exceeds the tax base by ${F.n(cv - tb, 1)}, so there is a deferred tax liability of ${F.n(cv - tb, 1)} × ${F.pct(t, 0)} = ${F.n(d, 1)}.`] };
}],
['Income tax expense', (R) => {
  const pay = R.int(10, 60) * 5, dl = R.pick([-20, -10, 10, 15, 25]), da = R.pick([-10, -5, 5, 10, 15]);
  return { q: `A company’s taxes payable for the year are ${pay}. During the year its deferred tax liability ${move(dl, 'increased', 'decreased')} and its deferred tax asset ${move(da, 'increased', 'decreased')}. Income tax expense is closest to:`,
    a: N(pay + dl - da), w: [N(pay - dl + da), N(pay + dl + da), N(pay)],
    e: ['Income tax expense = taxes payable + change in deferred tax liability − change in deferred tax asset.', `= ${pay} + (${F.n(dl, 0)}) − (${F.n(da, 0)}) = ${N(pay + dl - da)}.`, 'A growing liability means more tax expense has been recognized than is payable now; a growing asset means the opposite.'] };
}],
['Tax rate changes', (R) => {
  const dtl = R.int(10, 50) * 10, t0 = R.pick([0.3, 0.35, 0.4]), t1 = +(t0 - R.pick([0.05, 0.1])).toFixed(2), nw = dtl * t1 / t0;
  return { q: `A company has a deferred tax liability of ${N(dtl)}, measured at a tax rate of ${F.pct(t0, 0)}. The enacted rate is cut to ${F.pct(t1, 0)}. The adjustment will most likely:`,
    a: `reduce the liability to ${F.n(nw, 1)} and lower income tax expense`, w: [`reduce the liability to ${F.n(nw, 1)} and raise income tax expense`, `increase the liability to ${F.n(dtl * t0 / t1, 1)} and raise income tax expense`],
    e: [`The underlying temporary difference is ${N(dtl)} ÷ ${F.n(t0)} = ${F.n(dtl / t0, 1)}.`, `At the new rate the liability is ${F.n(dtl / t0, 1)} × ${F.n(t1)} = ${F.n(nw, 1)}.`, `The ${F.n(dtl - nw, 1)} reduction in the liability is a one-off reduction in income tax expense.`] };
}]] },

/* 10 */
{ t: 'Financial Reporting Quality',
gist: 'Not all compliant numbers are equally trustworthy. Learn the spectrum from high-quality reporting down to fraud, why managers manipulate, and the footprints manipulation leaves.',
pts: [
'**Reporting quality** is about how faithfully the statements show what happened. **Earnings quality** is about whether the results are sustainable and adequate. Low reporting quality makes earnings quality impossible to judge.',
'**Spectrum**, best to worst: compliant and decision-useful with sustainable earnings; compliant but low earnings quality; compliant with biased choices; compliant with earnings management; non-compliant; fictitious transactions.',
'**Aggressive** choices pull earnings forward; **conservative** choices push them back. Both are biases. Smoothing uses reserves to shift profit between periods.',
'**Fraud triangle**: opportunity (weak controls), motivation (targets, bonuses, covenants) and rationalization.',
'**Discipline** comes from markets, regulators, auditors and private contracts such as loan covenants.',
'**Warning signs**: receivables or inventory growing faster than sales, operating cash flow falling behind net income, fourth-quarter surprises, recurring “one-off” items, capitalizing what peers expense, unusually long depreciation lives, heavy reliance on non-GAAP measures.'],
trap: ['Conservative accounting is also biased. Unbiased, not conservative, is the ideal.', 'Channel stuffing and bill-and-hold sales accelerate revenue: watch receivables and days sales outstanding.'],
qs: [
['Reporting quality concepts', 'Near year-end a manufacturer ships far more product to distributors than they have ordered and records the shipments as revenue. This practice is best described as:', 'channel stuffing', 'a bill-and-hold arrangement', 'big-bath accounting', 'Pushing excess product into the distribution channel to book revenue early is channel stuffing. In bill-and-hold the goods are invoiced but not shipped, and a big bath loads losses into one bad period.',
  ['In a bill-and-hold arrangement the customer is invoiced but the goods stay with the seller.', 'Big-bath accounting takes large charges in an already poor period to make later periods look better.']],
['Reporting quality concepts', 'A manager’s bonus depends on reaching a profit target that the company is about to miss. In the fraud triangle, this condition is best described as:', 'motivation or pressure', 'opportunity', 'rationalization', 'A personal incentive to misreport is the motivation side of the triangle. Opportunity comes from weak controls, and rationalization is the mindset that justifies the act.',
  ['Opportunity is the ability to commit the fraud, which comes from weak internal controls or poor oversight.', 'Rationalization is the attitude that lets the person justify the act to themselves.']]],
st: [['Reporting quality concepts', [
'Financial statements can comply with accounting standards and still present low-quality earnings.',
'Receivables that grow much faster than revenue can indicate aggressive revenue recognition.',
'Loan covenants are a private contracting mechanism that can discipline financial reporting.'], [
['Conservative accounting choices produce unbiased financial reports.', 'Conservatism understates current results, which is a bias in the other direction.'],
['High earnings quality can be established even when financial reporting quality is low.', 'If the reports cannot be trusted, there is no reliable basis for judging earnings quality.'],
['Operating cash flow that consistently exceeds net income is a typical sign of earnings manipulation.', 'The warning sign is the reverse: reported profit that is not backed by cash.']]]] },

/* 11 */
{ t: 'Financial Analysis Techniques',
gist: 'Ratios turn statements into comparisons: against the company’s own past, against peers and against what the business model would predict. DuPont analysis shows where return on equity comes from.',
pts: [
'**Activity**: turnover = sales (or cost of goods sold) ÷ average balance; days = 365 ÷ turnover. **Liquidity**: current, quick, cash ratios and the cash conversion cycle.',
'**Solvency**: debt-to-equity, debt-to-capital, debt-to-assets, financial leverage; interest coverage = EBIT ÷ interest.',
'**Profitability**: gross, operating and net margins; return on assets; return on equity.',
'**DuPont**: ROE = net profit margin × asset turnover × financial leverage. The five-part version splits margin into tax burden × interest burden × EBIT margin.',
'**Common-size** analysis compares structure; **trend** analysis compares across time; **cross-sectional** analysis compares with peers.',
'Limits: different accounting choices, different year-ends, conglomerates that fit no industry, and ratios that look fine in isolation.'],
f: [['DuPont', 'ROE = (NI ÷ sales) × (sales ÷ assets) × (assets ÷ equity)'],
['Five-part DuPont', 'ROE = (NI ÷ EBT) × (EBT ÷ EBIT) × (EBIT ÷ sales) × (sales ÷ assets) × (assets ÷ equity)'],
['Days sales outstanding', '365 ÷ (revenue ÷ average receivables)'],
['Interest coverage', 'EBIT ÷ interest expense']],
ex: ['A company has sales of 1,000, net income of 80, average assets of 800 and average equity of 400. Decompose its return on equity.',
'Net profit margin = 80 ÷ 1,000 = 8%.',
'Asset turnover = 1,000 ÷ 800 = 1.25.',
'Financial leverage = 800 ÷ 400 = 2.0.',
'ROE = 8% × 1.25 × 2.0 = 20%, which matches 80 ÷ 400.',
'Half of the ROE comes from leverage: with no debt, ROE would equal the 10% return on assets.'],
trap: ['A rising ROE driven only by leverage means more risk, not better operations.', 'Use average balance sheet figures when a ratio mixes an income statement number with a balance sheet number.'],
qs: [
['Ratio analysis concepts', 'A company’s ROE rose from 12% to 15% while its net profit margin and asset turnover were unchanged. The increase is most likely explained by:', 'higher financial leverage', 'better cost control', 'more efficient use of assets', 'With margin and turnover constant, the only remaining DuPont component is leverage. The higher ROE comes with higher financial risk.',
  ['Better cost control would have raised the net profit margin, which did not change.', 'More efficient use of assets would have raised asset turnover, which did not change.']],
['Ratio analysis concepts', 'An analyst wants to judge a company’s ability to meet its interest payments from operating earnings. The most appropriate ratio is:', 'EBIT divided by interest expense', 'total debt divided by total equity', 'current assets divided by current liabilities', 'Interest coverage relates operating earnings to the interest bill. Debt-to-equity measures the amount of leverage, and the current ratio measures short-term liquidity.',
  ['Debt-to-equity shows how much debt the company has, not whether its earnings cover the interest.', 'The current ratio measures the ability to meet short-term obligations out of current assets.']]],
st: [['Ratio analysis concepts', [
'A higher receivables turnover corresponds to fewer days of sales outstanding.',
'In DuPont analysis, return on equity is the product of net profit margin, asset turnover and financial leverage.',
'A common-size income statement expresses each line as a percentage of revenue.'], [
['A higher interest coverage ratio indicates greater risk of default.', 'More earnings per unit of interest means a larger cushion and lower default risk.'],
['The quick ratio is a measure of solvency.', 'It measures short-term liquidity. Solvency ratios look at long-term debt and coverage.'],
['Financial leverage in the DuPont formula is total debt divided by total assets.', 'It is average total assets divided by average total equity.']]]],
gen: [
['DuPont analysis', (R) => {
  const m = R.step(0.04, 0.15, 0.01), at = R.step(0.6, 2, 0.1), lev = R.step(1.2, 3, 0.1);
  return { q: `A company has a net profit margin of ${F.pct(m, 0)}, total asset turnover of ${F.n(at, 1)} and financial leverage (average assets ÷ average equity) of ${F.n(lev, 1)}. Its return on equity is closest to:`,
    a: F.pct(m * at * lev, 1), w: [F.pct(m * at, 1), F.pct(m * lev, 1), F.pct(m * at / lev, 1)],
    e: ['ROE = net profit margin × asset turnover × financial leverage.', `= ${F.pct(m, 0)} × ${F.n(at, 1)} × ${F.n(lev, 1)} = ${F.pct(m * at * lev, 1)}.`, `Margin × turnover alone, ${F.pct(m * at, 1)}, is the return on assets.`] };
}],
['Activity ratios', (R) => {
  const rev = R.int(40, 200) * 10, a0 = R.int(4, 30) * 10, a1 = a0 + R.pick([-20, -10, 10, 20, 40]), avg = (a0 + a1) / 2, to = rev / avg;
  return { q: `A company has revenue of ${N(rev)}. Accounts receivable were ${a0} at the start of the year and ${a1} at the end. Days of sales outstanding is closest to:`,
    a: F.n(365 / to, 1) + ' days', w: [F.n(to, 1) + ' days', F.n(365 * a1 / rev * 2, 1) + ' days', F.n(365 / (rev / (a0 + a1)), 1) + ' days'],
    e: [`Average receivables = (${a0} + ${a1}) ÷ 2 = ${F.n(avg, 0)}.`, `Receivables turnover = ${N(rev)} ÷ ${F.n(avg, 0)} = ${F.n(to)} times.`, `Days of sales outstanding = 365 ÷ ${F.n(to)} = ${F.n(365 / to, 1)} days.`] };
}],
['Coverage and leverage', (R) => {
  const ebit = R.int(10, 60) * 10, intr = R.int(2, 12) * 5, debt = R.int(20, 80) * 10, eq = R.int(20, 90) * 10, k = R.bool();
  return k
    ? { q: `A company reports EBIT of ${ebit}, interest expense of ${intr}, total debt of ${debt} and total equity of ${eq}. Its interest coverage ratio is closest to:`, a: F.n(ebit / intr, 1), w: [F.n((ebit - intr) / intr, 1), F.n(debt / ebit, 1), F.n(intr / ebit, 1)],
        e: ['Interest coverage = EBIT ÷ interest expense.', `= ${ebit} ÷ ${intr} = ${F.n(ebit / intr, 1)} times.`, 'EBIT is used before interest is deducted, because it is the pool from which interest is paid.'] }
    : { q: `A company reports total debt of ${debt} and total equity of ${eq}. Its debt-to-capital ratio is closest to:`, a: F.pct(debt / (debt + eq), 1), w: [F.pct(debt / eq, 1), F.pct(eq / (debt + eq), 1)],
        e: ['Debt-to-capital = total debt ÷ (total debt + total equity).', `= ${debt} ÷ (${debt} + ${eq}) = ${F.pct(debt / (debt + eq), 1)}.`, `Debt-to-equity would be ${debt} ÷ ${eq} = ${F.pct(debt / eq, 1)}.`] };
}]] },

/* 12 */
{ t: 'Introduction to Financial Statement Modeling',
gist: 'A model turns a view about a business into forecast statements. The arithmetic is easy; the hard part is choosing the drivers and not fooling yourself.',
pts: [
'**Revenue**: top-down (market size × share), bottom-up (units × price by product or site) or a hybrid of the two.',
'**Costs**: split fixed from variable, forecast margins, and ask how competition will move prices and input costs.',
'**Below operating profit**: interest follows the debt balance; choose between the statutory, effective and cash tax rates.',
'**Balance sheet and cash flow**: working capital from turnover or days assumptions; fixed assets from capital spending and depreciation; then the cash flow statement.',
'**Biases**: overconfidence (ranges too narrow), illusion of control (more detail is not more certainty), conservatism (slow to update), representativeness (ignoring base rates), confirmation bias (seeking agreement).',
'**Inflation**: what matters is pricing power. Can the company pass cost increases on, and how do volumes respond?'],
f: [['Revenue growth', '(1 + volume growth) × (1 + price growth) − 1'],
['Forecast receivables', 'forecast revenue × days sales outstanding ÷ 365'],
['Gross margin', '1 − cost of goods sold ÷ revenue']],
trap: ['Adding more variables to a model increases the illusion of control, not accuracy.', 'If costs rise and prices cannot follow, the margin shrinks even when revenue grows.'],
qs: [
['Modeling concepts', 'An analyst forecasts a retailer’s revenue by estimating sales per store and the number of new stores to be opened. This approach is best described as:', 'bottom-up', 'top-down', 'a market growth and market share approach', 'Building the forecast from individual units of the business, such as stores or products, is bottom-up. Top-down starts from the economy or the market and works down to the company.',
  ['A top-down forecast starts from the economy or the size of the market and works down to the company.', 'Market growth and market share is a top-down method: it starts from the industry’s sales, not from individual stores.']],
['Modeling concepts', 'An analyst keeps her earnings forecast almost unchanged after a company reports results far below expectations, adjusting only slightly. This behavior best illustrates:', 'conservatism bias', 'representativeness bias', 'the illusion of control', 'Holding on to a prior view and under-reacting to new evidence is conservatism bias. Representativeness would mean over-reacting by treating one result as typical.',
  ['Representativeness would show as an overreaction, treating the latest result as typical of what is to come.', 'The illusion of control is believing one can influence outcomes, often shown by building ever more complex models.']]],
st: [['Modeling concepts', [
'A top-down revenue forecast can start from the expected size of the market and the company’s expected share of it.',
'Overconfidence bias leads analysts to give forecast ranges that are too narrow.',
'A company with pricing power can protect its margins by passing higher input costs on to customers.'], [
['Seeking out information that challenges a forecast is an example of confirmation bias.', 'Confirmation bias is looking only for information that supports the existing view.'],
['Adding more detail to a model always makes its forecasts more accurate.', 'Extra complexity can add false confidence, the illusion of control, without improving accuracy.'],
['Interest expense is best forecast as a fixed percentage of revenue.', 'Interest depends on the level of debt and on interest rates, not directly on sales.']]]],
gen: [
['Forecasting revenue', (R) => {
  const rev = R.int(20, 90) * 10, v = R.pick([-0.04, -0.02, 0.02, 0.03, 0.05, 0.08]), p = R.pick([-0.02, 0.02, 0.03, 0.04, 0.06]), nw = rev * (1 + v) * (1 + p);
  return { q: `A company’s revenue last year was ${N(rev)}. An analyst forecasts unit volume to change by ${F.pct(v, 0)} and average selling prices to change by ${F.pct(p, 0)}. Forecast revenue is closest to:`,
    a: F.n(nw, 1), w: [F.n(rev * (1 + v), 1), F.n(rev * (1 + p), 1), F.n(rev * (1 + v) / (1 + p), 1)],
    e: ['Revenue = volume × price, so the growth factors multiply.', `Forecast = ${N(rev)} × ${F.n(1 + v)} × ${F.n(1 + p)} = ${F.n(nw, 1)}.`, 'Using only the volume change or only the price change leaves out half of the forecast.'] };
}],
['Forecasting margins', (R) => {
  const c = R.step(0.5, 0.75, 0.05), infl = R.step(0.04, 0.12, 0.02), pr = R.step(0.02, 0.06, 0.02), gm = 1 - c * (1 + infl) / (1 + pr);
  return { q: `Cost of goods sold is ${F.pct(c, 0)} of a company’s sales. Next year input costs per unit are expected to rise ${F.pct(infl, 0)}, the company plans to raise its prices by ${F.pct(pr, 0)}, and unit volume is expected to stay the same. The forecast gross margin is closest to:`,
    a: F.pct(gm, 1), w: [F.pct(1 - c, 1), F.pct(1 - c * (1 + infl), 1), F.pct((1 + pr) - c * (1 + infl), 1)],
    e: [`Set current sales to 100: cost of goods sold is ${F.n(c * 100, 0)} and gross margin is ${F.pct(1 - c, 0)}.`, `Next year: sales = 100 × ${F.n(1 + pr)} = ${F.n(100 * (1 + pr), 1)}; cost of goods sold = ${F.n(c * 100, 0)} × ${F.n(1 + infl)} = ${F.n(c * 100 * (1 + infl), 1)}.`,
      `Gross margin = 1 − ${F.n(c * 100 * (1 + infl), 1)} ÷ ${F.n(100 * (1 + pr), 1)} = ${F.pct(gm, 1)}. Costs rose faster than prices, so the margin ${gm < 1 - c ? 'shrinks' : 'widens'}.`] };
}]] }

] });
})();
