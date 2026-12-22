/* Topic 9 — Portfolio Construction (called Portfolio Management until 2026; 8–12% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';
const N = x => F.n(x, 0), U = (x, d) => F.usd(x, d);

CFA.add({ id: 'pc', name: 'Portfolio Construction', short: 'Portfolio', w: [8, 12], s: 2,
note: 'Renamed from Portfolio Management for 2027. Portfolio mathematics now also appears in Quantitative Methods, so expect it to be tested from both sides.',
mods: [

/* 1 */
{ t: 'Portfolio Risk and Return: Part I',
gist: 'Investors want return and dislike risk. This module puts numbers on both for a portfolio, shows how combining assets changes the trade-off, and finds the best mix for a given appetite for risk.',
pts: [
'**Risk aversion**: a risk-averse investor needs extra return to accept extra risk. Utility U = E(R) − ½Aσ^{2}; a higher A means greater aversion.',
'**Risky asset plus risk-free asset**: every mix lies on a straight **capital allocation line**. Expected return = w × E(R_{risky}) + (1 − w) × R_{f}; standard deviation = w × σ_{risky}.',
'**Two risky assets**: σ_{p}^{2} = w_{1}^{2}σ_{1}^{2} + w_{2}^{2}σ_{2}^{2} + 2w_{1}w_{2}Cov_{1,2}, with Cov = ρσ_{1}σ_{2}.',
'**Diversification** works whenever correlation is below +1, and works better the lower it is. Adding assets lowers risk at a decreasing rate.',
'The **efficient frontier** is the set of portfolios with the highest return for each level of risk. It starts at the global minimum-variance portfolio.',
'The **optimal portfolio** is where the investor’s highest indifference curve touches the capital allocation line.'],
f: [['Capital allocation line', 'E(R_{p}) = R_{f} + [(E(R_{i}) − R_{f}) ÷ σ_{i}] × σ_{p}'],
['Two-asset variance', 'σ_{p}^{2} = w_{1}^{2}σ_{1}^{2} + w_{2}^{2}σ_{2}^{2} + 2w_{1}w_{2}Cov_{1,2}'],
['Utility', 'U = E(R) − ½Aσ^{2}']],
trap: ['A weight above 100% in the risky portfolio means borrowing at the risk-free rate.', 'A risk-neutral investor (A = 0) cares only about expected return; a risk seeker has A below zero.'],
qs: [
['Risk, return and diversification', 'An investor’s indifference curves are steeper than another investor’s. Facing the same capital allocation line, the first investor will most likely choose a portfolio with:', 'lower expected return and lower risk', 'higher expected return and higher risk', 'the same expected return and lower risk', 'Steeper curves mean more return is demanded per unit of risk, which is greater risk aversion. That investor’s tangency point is further down the line, with more in the risk-free asset.',
  ['A portfolio further up the line suits an investor with flatter curves, who is less risk averse.', 'On a single capital allocation line, lower risk always comes with lower expected return.']],
['Risk, return and diversification', 'As more randomly chosen shares are added to a portfolio, the portfolio’s standard deviation will most likely:', 'fall at a decreasing rate toward the level of market risk', 'fall at a constant rate toward zero', 'rise, because more shares mean more risk', 'Diversification removes company-specific risk quickly at first and then more slowly. The risk common to all shares cannot be diversified away.',
  ['Each added share removes less risk than the one before, and market risk remains however many are held.', 'Adding shares that are not perfectly correlated spreads risk. It does not add to it.']]],
st: [['Risk, return and diversification', [
'A risk-averse investor requires a higher expected return to accept a higher level of risk.',
'Combining a risky portfolio with the risk-free asset produces a straight line in risk–return space.',
'The efficient frontier contains the portfolios that offer the highest expected return for each level of risk.'], [
['Diversification reduces portfolio risk only when asset returns are negatively correlated.', 'Any correlation below +1 gives some reduction in risk.'],
['A risk-neutral investor demands a premium for bearing risk.', 'A risk-neutral investor is indifferent to risk and looks only at expected return.'],
['Portfolios below the global minimum-variance portfolio on the frontier are efficient.', 'They are dominated: a portfolio with the same risk and a higher return exists above them.']]]],
gen: [
['Capital allocation line', (R) => {
  const rf = R.step(1, 4, 0.5), er = rf + R.step(4, 9, 0.5), sd = R.int(12, 25), w = R.pick([0.25, 0.4, 0.6, 0.75, 1.25, 1.5]), k = R.bool();
  return { q: `A risky portfolio has an expected return of ${P(er, 1)} and a standard deviation of ${sd}%. The risk-free rate is ${P(rf, 1)}. An investor places ${F.pct(w, 0)} of her own wealth in the risky portfolio${w > 1 ? ', borrowing the extra at the risk-free rate' : ' and the rest in the risk-free asset'}. The ${k ? 'expected return' : 'standard deviation'} of her overall portfolio is closest to:`,
    a: P(k ? w * er + (1 - w) * rf : w * sd), w: k ? [P(w * er), P(er), P(w * (er - rf))] : [P(sd), P(w * w * sd), P(Math.sqrt(w) * sd)],
    e: [`Expected return = ${F.n(w)} × ${F.n(er, 1)} + (${F.n(1 - w)}) × ${F.n(rf, 1)} = ${P(w * er + (1 - w) * rf)}.`, `Standard deviation = ${F.n(w)} × ${sd} = ${P(w * sd)}, because the risk-free asset has no risk and no correlation with anything.`, w > 1 ? 'Borrowing raises both expected return and risk above those of the risky portfolio.' : 'Lending part of the money lowers both expected return and risk.'] };
}],
['Two-asset portfolio risk', (R) => {
  const w1 = R.step(0.3, 0.7, 0.1), w2 = +(1 - w1).toFixed(1), s1 = R.int(14, 30), s2 = R.int(6, 14), cov = R.pick([-60, -30, 20, 40, 60, 90, 120]), v = w1 * w1 * s1 * s1 + w2 * w2 * s2 * s2 + 2 * w1 * w2 * cov;
  if (v <= 4 || Math.abs(cov) > s1 * s2) return null;
  return { q: `A portfolio holds ${F.pct(w1, 0)} in an equity fund (standard deviation ${s1}%) and ${F.pct(w2, 0)} in a bond fund (standard deviation ${s2}%). The covariance of their returns is ${F.n(cov, 0)} (in %²). The portfolio’s standard deviation is closest to:`,
    a: P(Math.sqrt(v)), w: [P(w1 * s1 + w2 * s2), P(Math.sqrt(w1 * w1 * s1 * s1 + w2 * w2 * s2 * s2 + w1 * w2 * cov)), P(Math.sqrt(w1 * w1 * s1 * s1 + w2 * w2 * s2 * s2))],
    e: [`Variance terms: ${F.n(w1, 1)}² × ${s1}² = ${F.n(w1 * w1 * s1 * s1)} and ${F.n(w2, 1)}² × ${s2}² = ${F.n(w2 * w2 * s2 * s2)}.`, `Covariance term: 2 × ${F.n(w1, 1)} × ${F.n(w2, 1)} × ${F.n(cov, 0)} = ${F.n(2 * w1 * w2 * cov)}.`, `Variance = ${F.n(v)}, so standard deviation = ${P(Math.sqrt(v))}. The implied correlation is ${F.n(cov / (s1 * s2))}.`] };
}]] },

/* 2 */
{ t: 'Portfolio Risk and Return: Part II',
gist: 'Once a risk-free asset exists, everyone should hold the market portfolio, and only market risk is rewarded. That idea gives the CAPM and the standard measures of performance.',
pts: [
'**Capital market line**: efficient portfolios only, with total risk on the horizontal axis. Its slope is the market’s Sharpe ratio.',
'**Systematic risk** affects the whole market and cannot be diversified away. **Non-systematic risk** is specific to a company and can be. Only systematic risk earns a premium.',
'**Beta** measures systematic risk: β_{i} = Cov(R_{i}, R_{m}) ÷ σ_{m}^{2}. A portfolio’s beta is the weighted average of its holdings’ betas.',
'**CAPM and the security market line**: E(R_{i}) = R_{f} + β_{i}[E(R_{m}) − R_{f}]. An asset whose forecast return is above the line is undervalued; below, overvalued.',
'**Sharpe ratio** = (R_{p} − R_{f}) ÷ σ_{p}. **M²** = Sharpe × σ_{m} + R_{f}. Both use total risk.',
'**Treynor ratio** = (R_{p} − R_{f}) ÷ β_{p}. **Jensen’s alpha** = R_{p} − [R_{f} + β_{p}(R_{m} − R_{f})]. Both use systematic risk and suit well-diversified portfolios.'],
f: [['CAPM', 'E(R_{i}) = R_{f} + β_{i}[E(R_{m}) − R_{f}]'],
['Sharpe ratio', '(R_{p} − R_{f}) ÷ σ_{p}'],
['Treynor ratio', '(R_{p} − R_{f}) ÷ β_{p}'],
['M²', '(R_{p} − R_{f}) × σ_{m} ÷ σ_{p} + R_{f}'],
['Jensen’s alpha', 'R_{p} − [R_{f} + β_{p}(R_{m} − R_{f})]']],
ex: ['A fund returned 12% with a standard deviation of 20% and a beta of 1.2. The market returned 10% with a standard deviation of 16%, and the risk-free rate was 3%. Evaluate the fund.',
'Sharpe ratio = (12 − 3) ÷ 20 = 0.45. The market’s is (10 − 3) ÷ 16 = 0.44.',
'M² = 0.45 × 16 + 3 = 10.2%, which is 0.2 points above the market’s 10%.',
'Treynor ratio = (12 − 3) ÷ 1.2 = 7.5, against the market’s 7.0.',
'Jensen’s alpha = 12 − [3 + 1.2 × (10 − 3)] = 12 − 11.4 = 0.6%.',
'On every measure the fund did slightly better than the market after adjusting for risk.'],
trap: ['Use the Sharpe ratio or M² when the portfolio is the investor’s whole wealth; use Treynor or alpha when it is one diversified part of a larger portfolio.', 'The capital market line uses standard deviation; the security market line uses beta.'],
qs: [
['CAPM and performance concepts', 'According to capital market theory, investors should expect to be rewarded with a risk premium for bearing:', 'systematic risk only', 'total risk', 'non-systematic risk only', 'Company-specific risk can be removed at no cost by diversifying, so the market offers no premium for it. Only risk that remains in a diversified portfolio is priced.',
  ['Total risk includes company-specific risk, which investors can remove at no cost by diversifying.', 'Non-systematic risk is the part that diversification removes, so it earns no premium.']],
['CAPM and performance concepts', 'An investor holds a single actively managed fund as her entire portfolio. The most appropriate measure for evaluating its risk-adjusted performance is the:', 'Sharpe ratio', 'Treynor ratio', 'fund’s beta', 'Her portfolio is not otherwise diversified, so total risk is what matters to her. The Sharpe ratio uses standard deviation; the Treynor ratio counts only systematic risk.',
  ['The Treynor ratio divides by beta and so ignores the fund’s specific risk. It suits a fund that is one part of a diversified portfolio.', 'Beta measures exposure to the market. It is not a measure of performance.']]],
st: [['CAPM and performance concepts', [
'The beta of the market portfolio is 1.',
'A security that plots above the security market line is undervalued.',
'The slope of the capital market line equals the Sharpe ratio of the market portfolio.'], [
['The security market line plots expected return against standard deviation.', 'It plots expected return against beta; the capital market line uses standard deviation.'],
['Non-systematic risk is rewarded with a higher expected return.', 'It can be diversified away, so it earns no premium.'],
['A positive Jensen’s alpha means the portfolio earned less than the CAPM required.', 'A positive alpha means it earned more than the return required for its beta.']]]],
gen: [
['Performance measures', (R) => {
  const rp = R.step(6, 16, 0.5), rf = R.step(1, 4, 0.5), sp = R.int(10, 25), bp = R.step(0.6, 1.5, 0.1), rm = R.step(6, 12, 0.5), sm = R.int(12, 20), k = R.int(0, 3);
  const sh = (rp - rf) / sp, tr = (rp - rf) / bp, al = rp - (rf + bp * (rm - rf)), m2 = sh * sm + rf;
  const stem = `A portfolio returned ${P(rp, 1)} with a standard deviation of ${sp}% and a beta of ${F.n(bp, 1)}. Over the same period the market returned ${P(rm, 1)} with a standard deviation of ${sm}%, and the risk-free rate was ${P(rf, 1)}. `;
  if (k === 0 && (Math.abs(rf / sp) < 0.05 || Math.abs((rm - rf) / sp) < 0.05)) return null;
  return [
    { q: stem + 'The portfolio’s Sharpe ratio is closest to:', a: F.n(sh), w: [F.n(rp / sp), F.n((rp - rm) / sp)], e: ['Sharpe ratio = (portfolio return − risk-free rate) ÷ portfolio standard deviation.', `= (${F.n(rp, 1)} − ${F.n(rf, 1)}) ÷ ${sp} = ${F.n(sh)}.`, `The market’s Sharpe ratio is (${F.n(rm, 1)} − ${F.n(rf, 1)}) ÷ ${sm} = ${F.n((rm - rf) / sm)}.`] },
    { q: stem + 'The portfolio’s Treynor ratio, in percentage points, is closest to:', a: F.n(tr), w: [F.n(rp / bp), F.n((rp - rf) * bp), F.n(sh * 10)], e: ['Treynor ratio = (portfolio return − risk-free rate) ÷ beta.', `= (${F.n(rp, 1)} − ${F.n(rf, 1)}) ÷ ${F.n(bp, 1)} = ${F.n(tr)}.`, `The market’s Treynor ratio is its excess return, ${F.n(rm - rf, 1)}, because its beta is 1.`] },
    { q: stem + 'Jensen’s alpha for the portfolio is closest to:', a: P(al), w: [P(rp - rm), P(rp - bp * rm), P(rp - (rf + bp * rm))], e: [`Required return from the CAPM = ${F.n(rf, 1)} + ${F.n(bp, 1)} × (${F.n(rm, 1)} − ${F.n(rf, 1)}) = ${P(rf + bp * (rm - rf))}.`, `Alpha = ${F.n(rp, 1)} − ${F.n(rf + bp * (rm - rf))} = ${P(al)}.`, `The manager ${al > 0 ? 'beat' : 'fell short of'} the return required for the portfolio’s beta.`] },
    { q: stem + 'The portfolio’s M² is closest to:', a: P(m2), w: [P(sh * sm), P(rp * sm / sp), P(m2 - rm)], e: [`Sharpe ratio = (${F.n(rp, 1)} − ${F.n(rf, 1)}) ÷ ${sp} = ${F.n(sh, 4)}.`, `M² = Sharpe × market standard deviation + risk-free rate = ${F.n(sh, 4)} × ${sm} + ${F.n(rf, 1)} = ${P(m2)}.`, `Compare it with the market’s ${P(rm, 1)}: the portfolio ${m2 > rm ? 'outperformed' : 'underperformed'} at the same level of total risk.`] }][k];
}],
['Security market line', (R) => {
  const rf = R.step(1.5, 4, 0.5), rm = rf + R.step(4, 7, 0.5), b = R.step(0.6, 1.8, 0.1), req = rf + b * (rm - rf), fc = req + R.pick([-2, -1.5, -1, 1, 1.5, 2]), up = fc > req;
  return { q: `The risk-free rate is ${P(rf, 1)} and the expected market return is ${P(rm, 1)}. A share with a beta of ${F.n(b, 1)} is forecast by an analyst to return ${P(fc)}. According to the security market line, the share is:`,
    a: `${up ? 'undervalued' : 'overvalued'}, because its required return is ${P(req)}`, w: [`${up ? 'overvalued' : 'undervalued'}, because its required return is ${P(req)}`, `${fc > rf + b * rm ? 'undervalued' : 'overvalued'}, because its required return is ${P(rf + b * rm)}`],
    e: [`Required return = ${F.n(rf, 1)} + ${F.n(b, 1)} × (${F.n(rm, 1)} − ${F.n(rf, 1)}) = ${P(req)}.`, `The forecast of ${P(fc)} is ${up ? 'above' : 'below'} the required return, so the share plots ${up ? 'above' : 'below'} the line.`, up ? 'A forecast return above the required return means the price is too low: undervalued.' : 'A forecast return below the required return means the price is too high: overvalued.'] };
}],
['Portfolio beta', (R) => {
  const w = R.pick([[0.5, 0.3, 0.2], [0.4, 0.4, 0.2], [0.6, 0.25, 0.15], [0.3, 0.3, 0.4]]), b = [R.step(0.5, 0.9, 0.1), R.step(1, 1.3, 0.1), R.step(1.4, 2, 0.1)], pb = M.sum(w.map((x, i) => x * b[i]));
  return { q: `A portfolio is invested ${F.pct(w[0], 0)} in a share with a beta of ${F.n(b[0], 1)}, ${F.pct(w[1], 0)} in a share with a beta of ${F.n(b[1], 1)} and ${F.pct(w[2], 0)} in a share with a beta of ${F.n(b[2], 1)}. The portfolio’s beta is closest to:`,
    a: F.n(pb), w: [F.n(M.mean(b)), F.n(b[1])],
    e: ['Portfolio beta is the weighted average of the betas of the holdings.', `= ${w.map((x, i) => `${F.n(x)} × ${F.n(b[i], 1)}`).join(' + ')} = ${F.n(pb)}.`, 'Unlike standard deviation, beta combines linearly: there is no diversification effect on systematic risk.'] };
}]] },

/* 3 */
{ t: 'Portfolio Management: An Overview',
gist: 'Managing money is a process: understand the client, build the portfolio, then monitor and adjust. Different clients need different portfolios, and different vehicles deliver them.',
pts: [
'A **portfolio approach** judges each holding by what it adds to the whole. Diversification lowers risk without necessarily lowering return.',
'**Steps**: planning (understand the client and write the investment policy statement), execution (asset allocation, security analysis, portfolio construction) and feedback (monitoring, rebalancing, performance measurement).',
'**Investors**: individuals; defined benefit pension plans (long horizon, high risk tolerance); endowments and foundations (very long horizon, steady spending needs); banks (short horizon, low risk tolerance, high liquidity needs); insurers; sovereign wealth funds.',
'**Active** managers try to beat a benchmark; **passive** managers track it at low cost.',
'**Mutual funds**: open-end funds issue and redeem shares at net asset value; closed-end funds have a fixed number of shares that trade at a premium or discount.',
'**Exchange-traded funds** trade all day and are usually tax-efficient and cheap. **Separately managed accounts** are owned directly by one investor. Hedge funds and private equity funds are for qualified investors.'],
f: [['Premium or discount', '(market price − net asset value) ÷ net asset value']],
trap: ['In a defined benefit plan the employer bears the investment risk; in a defined contribution plan the employee does.', 'Open-end fund shares are bought and sold at net asset value, not at a market-determined premium or discount.'],
qs: [
['Portfolio management overview', 'Which type of investor most likely has the shortest time horizon and the lowest tolerance for risk?', 'A bank', 'A university endowment', 'A defined benefit pension plan with a young workforce', 'Banks fund themselves with deposits that can be withdrawn quickly, so they need liquid, low-risk assets. Endowments and young pension plans can invest for decades.',
  ['An endowment is meant to last indefinitely, so it has a very long horizon and can accept more risk.', 'Its benefit payments lie decades ahead, which gives the plan a long horizon and room to take risk.']],
['Portfolio management overview', 'Writing the investment policy statement belongs to which step of the portfolio management process?', 'Planning', 'Execution', 'Feedback', 'The planning step identifies the client’s objectives and constraints and records them in the policy statement. Execution builds the portfolio; feedback monitors and rebalances it.',
  ['Execution comes next: asset allocation, security selection and building the portfolio.', 'Feedback is the final step: monitoring, rebalancing and measuring performance.']]],
st: [['Portfolio management overview', [
'Closed-end fund shares can trade at a premium or a discount to net asset value.',
'In a defined contribution plan, the employee bears the investment risk.',
'Rebalancing a portfolio back to its target weights is part of the feedback step.'], [
['Open-end mutual funds have a fixed number of shares that trade on an exchange.', 'Open-end funds create and redeem shares at net asset value; a fixed share count describes closed-end funds.'],
['Endowments typically have short investment horizons and high liquidity needs.', 'They aim to exist in perpetuity, so their horizons are very long.'],
['A passive manager tries to outperform the benchmark through security selection.', 'A passive manager aims to match the benchmark; outperforming it is the goal of active management.']]]],
gen: [
['Fund premiums and discounts', (R) => {
  const nav = R.step(10, 40, 0.5), pr = R.pick([-0.12, -0.08, -0.05, 0.04, 0.07, 0.1]), price = +(nav * (1 + pr)).toFixed(2), d = (price - nav) / nav;
  return { q: `A closed-end fund has a net asset value of ${U(nav)} per share and its shares trade at ${U(price)}. The fund is trading at a:`,
    a: `${d < 0 ? 'discount' : 'premium'} of ${F.pct(Math.abs(d), 1)}`, w: [`${d < 0 ? 'premium' : 'discount'} of ${F.pct(Math.abs(d), 1)}`, `${d < 0 ? 'discount' : 'premium'} of ${F.pct(Math.abs(price - nav) / price, 1)}`, `${d < 0 ? 'discount' : 'premium'} of ${F.pct(Math.abs(d) * 2, 1)}`],
    e: ['Premium or discount = (market price − net asset value) ÷ net asset value.', `= (${F.n(price)} − ${F.n(nav)}) ÷ ${F.n(nav)} = ${F.pct(d, 1)}.`, `The price is ${d < 0 ? 'below' : 'above'} the value of the underlying assets, so the fund trades at a ${d < 0 ? 'discount' : 'premium'}.`] };
}]] },

/* 4 */
{ t: 'Basics of Portfolio Planning and Construction',
gist: 'The investment policy statement turns a client’s circumstances into rules the portfolio must follow. Asset allocation then does most of the work of meeting them.',
pts: [
'**Investment policy statement**: client description, purpose, duties, procedures, objectives, constraints, guidelines, review schedule and appendices such as the strategic asset allocation.',
'**Risk objectives** may be absolute (no loss greater than 5% in a year) or relative (tracking error under 2%). Risk tolerance depends on **ability** (wealth, horizon, income) and **willingness** (attitude). When they conflict, use the lower and educate the client.',
'**Return objectives** must be consistent with the risk objectives.',
'**Constraints**: liquidity, time horizon, taxes, legal and regulatory factors, and unique circumstances.',
'**Strategic asset allocation** sets long-run target weights from capital market expectations. **Tactical asset allocation** makes short-term deviations. **Security selection** picks within each class.',
'**ESG approaches**: negative screening, positive or best-in-class screening, ESG integration, thematic investing, engagement and active ownership, and impact investing.'],
trap: ['A wealthy client who cannot sleep when markets fall has high ability and low willingness: the portfolio follows the lower.', 'A need for cash next year is a liquidity constraint, not a return objective.'],
qs: [
['Planning and construction concepts', 'A client has substantial wealth, a long horizon and stable income, but becomes very anxious at any loss. The adviser should most appropriately:', 'base the portfolio on the client’s lower willingness to take risk and educate the client', 'base the portfolio on the client’s high ability to take risk', 'average the two and take moderately high risk', 'When ability and willingness conflict, the more conservative of the two governs. The adviser can explain the consequences so the client’s attitude may change over time.',
  ['Ignoring the client’s anxiety risks a portfolio that the client abandons at the first loss.', 'There is no rule for averaging. The lower of ability and willingness sets the limit.']],
['Planning and construction concepts', 'A fund excludes tobacco and weapons companies from its investable universe. This ESG approach is best described as:', 'negative screening', 'impact investing', 'ESG integration', 'Removing sectors or companies on the basis of stated criteria is negative screening. Integration brings ESG factors into ordinary valuation, and impact investing seeks measurable social or environmental benefits.',
  ['Impact investing puts money into projects chosen to produce a measurable social or environmental result.', 'Integration weighs ESG factors within the normal analysis of each company. It does not rule out whole industries.']]],
st: [['Planning and construction concepts', [
'Strategic asset allocation sets the long-term target weights for each asset class.',
'A relative risk objective is stated with reference to a benchmark.',
'A planned large withdrawal in the near future is a liquidity constraint.'], [
['When a client’s willingness to take risk is higher than the ability, the portfolio should reflect the willingness.', 'The portfolio should reflect the lower of the two, which here is the ability.'],
['Tactical asset allocation sets the long-term policy weights of a portfolio.', 'Tactical allocation makes temporary deviations from the strategic policy weights.'],
['Impact investing means excluding companies with poor ESG ratings.', 'Exclusion is negative screening; impact investing targets measurable positive outcomes alongside returns.']]]] },

/* 5 */
{ t: 'The Behavioral Biases of Individuals',
gist: 'Investors are not calculating machines. Their errors fall into two families: faulty reasoning, which can be corrected, and feelings, which mostly have to be worked around.',
pts: [
'**Cognitive errors** come from faulty reasoning and respond to education. **Emotional biases** come from feelings and are harder to fix.',
'**Belief perseverance** (cognitive): conservatism (slow to update), confirmation (seeking support), representativeness (judging by resemblance), illusion of control, hindsight.',
'**Processing errors** (cognitive): anchoring and adjustment, mental accounting (separate buckets of money), framing (the answer depends on the presentation), availability (what comes to mind first).',
'**Emotional biases**: loss aversion (losses hurt more than gains please, so losers are held and winners sold), overconfidence, self-control, status quo, endowment (valuing what you own more highly), regret aversion (which leads to herding).',
'Biases help to explain market anomalies such as momentum, bubbles and crashes.'],
trap: ['Conservatism is under-reacting to new information; representativeness is over-reacting to it.', 'Holding losers too long is loss aversion; refusing to change an inherited portfolio is status quo or endowment bias.'],
qs: [
['Behavioral bias concepts', 'An investor refuses to sell a share that has fallen 40% “until it gets back to what I paid”, even though her analysis says it is overvalued. She most likely exhibits:', 'loss aversion', 'confirmation bias', 'availability bias', 'Avoiding the pain of realizing a loss leads investors to hold losing positions too long. The purchase price acts as her reference point.',
  ['Confirmation bias is seeking evidence that supports a view. Her own analysis already argues against holding the share.', 'Availability bias is judging how likely something is by how easily examples come to mind.']],
['Behavioral bias concepts', 'An investor treats his bonus as “play money” for speculative trades while keeping his salary savings in safe deposits. This behavior best illustrates:', 'mental accounting', 'the endowment effect', 'hindsight bias', 'He places money in separate mental buckets according to its source and applies different rules to each, although all of it is his wealth.',
  ['The endowment effect is valuing something more highly simply because one owns it.', 'Hindsight bias is seeing past events as having been predictable.']],
['Behavioral bias concepts', 'After a market crash, an analyst says the fall “was obvious to anyone who looked at valuations”, although she had forecast further gains. She most likely exhibits:', 'hindsight bias', 'anchoring bias', 'status quo bias', 'Seeing past events as having been predictable, and remembering one’s own forecasts as better than they were, is hindsight bias.',
  ['Anchoring is staying too close to an initial figure when making an estimate.', 'Status quo bias is leaving things as they are to avoid making a change.']]],
st: [['Behavioral bias concepts', [
'Cognitive errors are generally easier to correct than emotional biases.',
'Framing bias occurs when the way information is presented changes the decision.',
'Regret aversion can lead investors to follow the crowd.'], [
['Loss aversion is a cognitive error that arises from faulty statistical reasoning.', 'It is an emotional bias based on the pain of losses.'],
['Conservatism bias leads investors to overreact to new information.', 'It leads them to underreact, because they hold on to their earlier views.'],
['An investor with confirmation bias actively seeks out evidence that contradicts her opinion.', 'She looks for evidence that supports it and discounts the rest.']]]] },

/* 6 */
{ t: 'Introduction to Risk Management',
gist: 'Risk management is not about avoiding risk. It is about deciding how much risk to take, taking the risks that pay, and knowing what you are exposed to.',
pts: [
'A **risk management framework** includes governance, identification and measurement, infrastructure, policies and processes, monitoring and mitigation, communication, and strategic analysis.',
'**Risk governance** is set from the top: the board fixes the **risk tolerance**, and **risk budgeting** divides it among activities.',
'**Financial risks**: market, credit and liquidity. **Non-financial risks**: operational, settlement, legal, regulatory, model, tail and solvency risk.',
'**Measures**: standard deviation, beta, duration, the option sensitivities (delta, gamma, vega, rho), and **value at risk**: the minimum loss expected a given percentage of the time over a set period.',
'**Conditional value at risk** is the average loss when the VaR level is breached. **Stress tests and scenario analysis** examine extreme conditions.',
'**Modifying risk**: avoid it, accept it (self-insure or diversify), transfer it (insurance) or shift it (derivatives).'],
f: [['Value at risk', 'a 5% one-day VaR of X: a 5% chance of losing at least X in a day'], ['Delta', 'change in option price ÷ change in underlying price']],
trap: ['VaR is a minimum loss at a probability, not the worst case.', 'Insurance transfers a risk; a derivative shifts it; diversification is a way of accepting it.'],
qs: [
['Risk management concepts', 'An airline buys fuel futures to lock in the price of fuel for next year. This method of modifying risk is best described as:', 'risk shifting', 'risk transfer', 'self-insurance', 'Using derivatives to change the distribution of outcomes is risk shifting. Risk transfer passes the risk to an insurer for a premium, and self-insurance means bearing it.',
  ['Risk transfer passes a risk to another party, usually an insurer, in exchange for a premium.', 'Self-insurance means keeping the risk and setting funds aside to absorb losses.']],
['Risk management concepts', 'Within a risk management framework, setting the organization’s overall risk tolerance is primarily the responsibility of:', 'the board of directors', 'individual portfolio managers', 'the external auditor', 'Risk governance is a top-down process. The governing body decides how much risk the organization is willing to bear, and management carries that out.',
  ['Portfolio managers take risk within the limits they are given. They do not set the organization’s tolerance.', 'The external auditor gives an opinion on the financial statements and has no part in setting risk appetite.']]],
st: [['Risk management concepts', [
'Risk budgeting allocates an organization’s total risk tolerance across units or strategies.',
'Conditional value at risk measures the expected loss when losses exceed the VaR level.',
'Model risk arises when a valuation or risk model is wrong or is used incorrectly.'], [
['The goal of risk management is to reduce risk to the lowest possible level.', 'The goal is to take the amount and types of risk that fit the organization’s objectives and tolerance.'],
['A 5% value at risk of $1 million is the largest loss the portfolio can suffer.', 'It is the minimum loss expected 5% of the time; losses can be larger.'],
['Buying insurance is an example of risk shifting.', 'Insurance is risk transfer; risk shifting uses derivatives.']]]],
gen: [
['Value at risk', (R) => {
  const p = R.pick([1, 5]), amt = R.int(1, 20), h = R.pick([['one-day', 'on any given day'], ['one-week', 'in any given week'], ['one-month', 'in any given month']]);
  return { q: `A portfolio has a ${p}% ${h[0]} value at risk of $${amt} million. The most accurate interpretation is that:`,
    a: `there is a ${p}% chance of losing at least $${amt} million ${h[1]}`, w: [`there is a ${p}% chance of losing at most $${amt} million ${h[1]}`, `the largest possible loss ${h[1]} is $${amt} million`, `the expected loss ${h[1]} is $${amt} million`],
    e: ['Value at risk is a threshold: the minimum loss expected with the stated probability over the stated period.', `Here, losses of $${amt} million or more are expected ${p}% of the time, about ${p === 5 ? 'one period in twenty' : 'one period in a hundred'}.`, 'It says nothing about how large the loss can be beyond the threshold; conditional VaR addresses that.'] };
}],
['Option delta', (R) => {
  const d = R.step(0.2, 0.8, 0.05), ds = R.pick([-3, -2, -1.5, 1, 2, 2.5, 4]), n = R.int(1, 20) * 100;
  return { q: `An investor holds call options on ${N(n)} shares. The options have a delta of ${F.n(d)}. If the share price ${ds > 0 ? 'rises' : 'falls'} by ${U(Math.abs(ds))}, the value of the option position changes by approximately:`,
    a: U(d * ds * n, 0), w: [U(ds * n, 0), U(-d * ds * n, 0), U(d * n, 0)],
    e: ['Delta is the change in the option’s price for a one-unit change in the underlying.', `Per option: ${F.n(d)} × ${U(ds)} = ${U(d * ds)}.`, `For ${N(n)} shares: ${U(d * ds * n, 0)}. A call’s delta is positive, so its value moves in the same direction as the share.`] };
}]] }

] });
})();
