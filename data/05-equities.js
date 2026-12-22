/* Topic 5 — Equities (2027 curriculum: rewritten, 8 modules became 12; 11–14% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';
const N = x => F.n(x, 0);

CFA.add({ id: 'eq', name: 'Equities', short: 'Equity', w: [11, 14], s: 2,
note: 'Rewritten for 2027. Only “Industry and Competitive Analysis” keeps its old title; research reports and factor models are new at Level I.',
mods: [

/* 1 */
{ t: 'Equity Instrument Features', tag: 'new',
gist: 'Equity is a residual claim, but not all equity is alike. Voting rights, dividend priority and embedded options decide how risky a share is and what it should return.',
pts: [
'**Common shares**: the residual claim on profits and assets, with voting rights and no promised dividend.',
'**Preference shares**: a fixed dividend paid before common dividends and priority in liquidation, usually without a vote. **Cumulative** shares carry missed dividends forward; **participating** shares can receive extra dividends when profits are high; **convertible** shares can be exchanged for common shares.',
'**Callable** shares favor the issuer and are riskier for the investor; **putable** shares favor the investor and are less risky.',
'**Depository receipts** let investors hold foreign shares through a local bank. In a **sponsored** program the issuer takes part and holders get voting rights; in an **unsponsored** program the bank keeps the votes.',
'**Private equity securities** are sold through private placements, trade little, and disclose less. Types include venture capital, leveraged buyouts and private investment in public equity.',
'Return on equity compares profit with the book value of equity; investors’ required return depends on the market’s view of risk, not on book figures.'],
f: [['Return on equity', 'net income ÷ average book value of equity'], ['Book value per share', '(total equity − preference equity) ÷ common shares outstanding']],
trap: ['“Cumulative” protects preference holders: unpaid dividends must be cleared before common shareholders receive anything.', 'Callable means the issuer can buy the shares back. That caps the investor’s upside.'],
qs: [
['Equity instrument features', 'A company skipped its preference dividend last year. Before it may pay a common dividend this year, it must first pay last year’s and this year’s preference dividends. These preference shares are best described as:', 'cumulative', 'participating', 'convertible', 'Cumulative preference shares accumulate unpaid dividends, which must be settled before common shareholders are paid. Participating shares share in extra profits, and convertible shares can be exchanged for common shares.',
  ['Participating shares receive an extra dividend when profits pass a set level. They do not accumulate missed dividends.', 'Convertible shares can be exchanged for common shares, which has no bearing on unpaid dividends.']],
['Equity instrument features', 'Compared with an otherwise identical non-callable share, a share that the issuer can call at a fixed price is most likely:', 'riskier for the investor, and so offers a higher expected return', 'less risky for the investor, and so offers a lower expected return', 'equally risky, because the call price is fixed', 'The issuer will call when the shares are worth more than the call price, which limits the investor’s gain. Investors need extra return to accept that.',
  ['Less risk for the investor describes a putable share, where the investor holds the option.', 'A fixed call price is exactly what caps the upside: the issuer redeems when the shares are worth more than that price.']]],
st: [['Equity instrument features', [
'Preference shareholders rank ahead of common shareholders for dividends and in liquidation.',
'Holders of sponsored depository receipts generally have the same voting rights as holders of the underlying shares.',
'A putable share gives the investor the right to sell the share back to the issuer at a specified price.'], [
['Non-cumulative preference shares entitle holders to any dividends missed in earlier years.', 'Missed dividends are lost on non-cumulative shares; only cumulative shares carry them forward.'],
['Private equity securities trade actively on public exchanges.', 'They are issued through private placements and have no active secondary market.'],
['Common shareholders have a contractual right to a fixed dividend each year.', 'Common dividends are paid at the board’s discretion; there is no promised amount.']]]],
gen: [
['Preference dividends', (R) => {
  const n = R.int(1, 5), d = R.int(2, 6), missed = R.int(1, 3), tot = n * d * (missed + 1) + R.int(2, 12) * 5;
  return { q: `A company has ${n} million cumulative preference shares with an annual dividend of $${d} per share. It paid no dividends at all in the last ${missed === 1 ? 'year' : missed + ' years'}. This year the board will distribute a total of $${tot} million. The amount available to common shareholders is closest to:`,
    a: `$${tot - n * d * (missed + 1)} million`, w: [`$${tot - n * d} million`, `$${tot - n * d * missed} million`],
    e: [`Dividends in arrears: ${n} million × $${d} × ${missed} = $${n * d * missed} million.`, `This year’s preference dividend: ${n} million × $${d} = $${n * d} million.`, `Common shareholders receive what is left: ${tot} − ${n * d * missed} − ${n * d} = $${tot - n * d * (missed + 1)} million.`] };
}]] },

/* 2 */
{ t: 'Equity Jurisdictions, Classes, and the Voting Process', tag: 'new',
gist: 'A share is a bundle of two things: a claim on cash and a say in control. Where the company is domiciled and which class you hold decide how much of each you get.',
pts: [
'**Economic rights** are claims on dividends and on liquidation proceeds. **Voting rights** give influence over directors and major decisions.',
'**Dual-class** structures separate the two: one class has extra votes, so founders can control a company without owning most of it.',
'**Jurisdiction** matters: the law where a company is incorporated and listed sets shareholder protections, disclosure, takeover rules and any limits on foreign ownership.',
'**Voting**: shareholders vote at annual and extraordinary meetings, in person or by **proxy**. Ordinary resolutions need a simple majority; special resolutions need a supermajority.',
'**Statutory voting**: one vote per share for each board seat. **Cumulative voting**: total votes = shares × seats, and they can all be given to one candidate, which helps minority shareholders win a seat.',
'**Roles**: management and the board put proposals forward; **proxy advisors** research them and recommend votes; **asset managers** vote on behalf of clients; **asset owners** set the voting policy.'],
f: [['Votes under cumulative voting', 'shares owned × number of directors being elected']],
trap: ['Cumulative voting helps small shareholders; statutory voting favors the largest holder.', 'A proxy advisor recommends. It does not vote and it does not own the shares.'],
qs: [
['Share classes and voting', 'A minority shareholder wants the best chance of electing one director to a five-member board. The voting system most favorable to her is:', 'cumulative voting', 'statutory voting', 'voting by ordinary resolution', 'Under cumulative voting she can put all her votes, shares × 5, behind a single candidate. Under statutory voting she can cast only one vote per share for each seat and will be outvoted on every one.',
  ['Under statutory voting each share has one vote per seat, so the majority holder wins every seat.', 'An ordinary resolution is passed by a simple majority, which a minority shareholder cannot reach alone.']],
['Share classes and voting', 'A firm analyzes the proposals on a company’s annual meeting agenda and tells its institutional clients how it recommends they vote. The firm is best described as:', 'a proxy advisor', 'an asset owner', 'the issuer’s board of directors', 'Proxy advisors provide research and voting recommendations. Asset owners and their managers decide and cast the votes; the board puts the proposals forward.',
  ['Asset owners such as pension funds hold the shares and the votes. They receive the advice.', 'The board puts proposals to the meeting. It does not advise outside investors as a service.']]],
st: [['Share classes and voting', [
'In a dual-class share structure, one class of shares carries more votes per share than another.',
'Proxy voting allows shareholders to vote without attending the meeting in person.',
'Special resolutions generally require a larger majority than ordinary resolutions.'], [
['Voting rights entitle a shareholder to a proportionate share of dividends.', 'A claim on dividends is an economic right; voting rights concern control.'],
['Under statutory voting, a shareholder may give all of her votes for every seat to a single candidate.', 'That is cumulative voting. Statutory voting gives one vote per share for each seat separately.'],
['Shareholder protections are the same in every country where a company might list.', 'They differ widely with the legal system and listing rules of each jurisdiction.']]]],
gen: [
['Cumulative voting', (R) => {
  const sh = R.int(5, 40) * 1000, seats = R.pick([3, 4, 5, 7, 9]);
  return { q: `An investor owns ${N(sh)} shares of a company that is electing ${seats} directors. Under cumulative voting, the largest number of votes she can cast for a single candidate is:`,
    a: N(sh * seats), w: [N(sh), N(Math.round(sh / seats))],
    e: [`Cumulative voting gives total votes of shares × seats = ${N(sh)} × ${seats} = ${N(sh * seats)}.`, 'All of them may be cast for one candidate.', `Under statutory voting she could give any one candidate only ${N(sh)} votes.`] };
}]] },

/* 3 */
{ t: 'Equity Issuance and Trading', tag: 'new',
gist: 'Companies raise equity in the primary market; investors trade it in the secondary market. How a share trades, and how easily, affects both its price and the company’s cost of capital.',
pts: [
'**Primary market**: initial public offerings, follow-on offerings, private placements and rights offerings. In an **underwritten** offering the bank guarantees the proceeds; in a **best-efforts** offering it acts only as agent.',
'**Secondary market**: trading between investors. It provides liquidity and price discovery, which lowers the return investors demand on new issues.',
'**Venues**: exchanges (order-driven, central limit order book), off-exchange systems such as **dark pools** (no pre-trade transparency), and over-the-counter dealer markets (quote-driven).',
'**Orders**: a market order executes immediately at the best available price; a limit order sets the worst acceptable price and may not execute.',
'**Liquidity measures**: bid–ask spread, market depth, **free float** (shares available to public investors) and **average daily volume**.',
'**Equity indexes**: broad market, multi-market (regional or global), sector, and style (value or growth, large or small capitalization).'],
f: [['Bid–ask spread (%)', '(ask − bid) ÷ midpoint'], ['Free-float market capitalization', 'shares outstanding × float percentage × price']],
trap: ['The secondary market raises no money for the company, but a liquid one makes its next issue cheaper.', 'Dark pools hide orders before the trade, not the trade itself: executions are still reported.'],
qs: [
['Issuance and trading', 'In an underwritten offering, as opposed to a best-efforts offering, the investment bank:', 'buys the shares from the issuer and bears the risk of not reselling them', 'acts only as an agent and returns unsold shares to the issuer', 'sells the shares only to existing shareholders in proportion to their holdings', 'An underwriter commits its own capital, so the issuer is certain of the proceeds. In a best-efforts deal the issuer bears the risk of weak demand. Selling to existing holders in proportion is a rights offering.',
  ['Acting as agent and handing back unsold shares describes a best-efforts offering.', 'Selling to existing shareholders in proportion to their holdings is a rights offering.']],
['Issuance and trading', 'An institution wants to sell a very large block of shares without revealing its order to the market beforehand. It would most likely use:', 'a dark pool', 'a market order on the main exchange', 'a rights offering', 'Dark pools do not display orders before execution, which limits the price impact of a large trade. A market order on a lit exchange would show its hand and move the price.',
  ['A large market order on a lit exchange is visible as it executes and pushes the price against the seller.', 'A rights offering is a way for a company to issue new shares, not for an investor to sell existing ones.']]],
st: [['Issuance and trading', [
'A liquid secondary market reduces the return investors require when a company issues new shares.',
'A limit order to buy specifies the highest price the buyer is willing to pay.',
'A style index might track only large-capitalization value stocks.'], [
['In a best-efforts offering, the investment bank guarantees the issuer a fixed amount of proceeds.', 'The guarantee belongs to an underwritten offering; in best efforts the bank is only an agent.'],
['A wide bid–ask spread indicates that a share is highly liquid.', 'Liquid shares trade on narrow spreads. A wide spread signals a higher cost of trading.'],
['Free float includes shares held by founders and governments that are not available for trading.', 'Free float counts only the shares available to public investors.']]]],
gen: [
['Liquidity measures', (R) => {
  const sh = R.int(20, 200) * 10, p = R.int(10, 80), lock = R.pick([0.1, 0.15, 0.2, 0.25, 0.3, 0.4]);
  return { q: `A company has ${N(sh)} million shares outstanding, trading at $${p}. Founders and a government agency hold ${F.pct(lock, 0)} of the shares and do not trade them. The free-float market capitalization is closest to:`,
    a: `$${N(sh * p * (1 - lock))} million`, w: [`$${N(sh * p)} million`, `$${N(sh * p * lock)} million`],
    e: [`Total market capitalization = ${N(sh)} × $${p} = $${N(sh * p)} million.`, `Free float = 1 − ${F.pct(lock, 0)} = ${F.pct(1 - lock, 0)}.`, `Free-float capitalization = ${N(sh * p)} × ${F.n(1 - lock)} = $${N(sh * p * (1 - lock))} million. This is the figure most indexes use for weights.`] };
}],
['Liquidity measures', (R) => {
  const pos = R.int(2, 20) * 100000, adv = R.int(2, 15) * 100000, part = R.pick([0.1, 0.15, 0.2, 0.25]), days = pos / (adv * part);
  return { q: `A fund holds ${N(pos)} shares of a company whose average daily trading volume is ${N(adv)} shares. To limit price impact, the fund will trade no more than ${F.pct(part, 0)} of daily volume. The number of trading days needed to sell the position is closest to:`,
    a: F.n(days, 1) + ' days', w: [F.n(pos / adv, 1) + ' days', F.n(pos * part / adv, 1) + ' days'],
    e: [`Shares the fund can sell each day = ${N(adv)} × ${F.pct(part, 0)} = ${N(adv * part)}.`, `Days needed = ${N(pos)} ÷ ${N(adv * part)} = ${F.n(days, 1)}.`, 'The longer it takes, the less liquid the position is for this investor.'] };
}]] },

/* 4 */
{ t: 'Sources of Equity Returns', tag: 'new',
gist: 'Shareholders are paid in two ways: the price changes and cash comes back. Know the forms the cash takes, the dates that decide who receives it, and which corporate actions change nothing at all.',
pts: [
'**Total return** = price return + dividend yield. A total return index includes reinvested dividends.',
'**Cash dividends** may be regular or special. **Stock dividends** and **stock splits** add shares without changing the company’s value or anyone’s percentage ownership; the price falls in proportion.',
'A **reverse split** reduces the share count and raises the price in proportion.',
'**Dividend dates**: declaration date, then the **ex-dividend date** (the first day the share trades without the dividend), the record date, and the payment date.',
'**Share repurchases** return cash without a dividend: in the open market, by tender offer or by direct negotiation. Earnings per share rise when the earnings yield exceeds the after-tax cost of the funds used.',
'A repurchase at a price below book value per share raises book value per share; above it, it lowers book value per share.'],
f: [['Total return', '(P_{1} − P_{0} + D) ÷ P_{0}'], ['Price after an n-for-1 split', 'old price ÷ n']],
trap: ['Buy on or after the ex-dividend date and you do not receive the dividend.', 'A split changes the number of shares and the price, never the investor’s wealth.'],
qs: [
['Dividends, splits and repurchases', 'An investor wants to receive a company’s next dividend. She must buy the shares before the:', 'ex-dividend date', 'payment date', 'declaration date of the following dividend', 'From the ex-dividend date the shares trade without the right to the dividend, so a purchase must be made before it. The payment date is simply when the cash is sent.',
  ['The payment date is when cash is sent to holders who already qualified, which is after the ex-dividend date.', 'That date belongs to the next dividend and has no bearing on this one.']],
['Dividends, splits and repurchases', 'A company carries out a 1-for-5 reverse stock split. Immediately afterward, a shareholder most likely has:', 'fewer shares, each worth more, with the same total value', 'more shares, each worth less, with the same total value', 'fewer shares, each worth the same, with a lower total value', 'Five old shares become one new share and the price rises fivefold, so the value of the holding is unchanged.',
  ['More shares at a lower price each is a forward stock split.', 'The price adjusts in proportion, so the total value of the holding does not fall.']]],
st: [['Dividends, splits and repurchases', [
'A stock dividend increases the number of shares outstanding without changing the company’s total market value.',
'On the ex-dividend date, the share price typically falls by about the amount of the dividend.',
'A share repurchase financed with borrowed money raises earnings per share when the earnings yield is above the after-tax cost of the debt.'], [
['A two-for-one stock split doubles the wealth of existing shareholders.', 'The number of shares doubles and the price halves; wealth is unchanged.'],
['A special dividend is a dividend paid in additional shares instead of cash.', 'A special dividend is a one-off cash payment; a dividend paid in shares is a stock dividend.'],
['A repurchase at a market price above book value per share increases book value per share.', 'Paying more than book value for each share retired reduces book value per share.']]]],
gen: [
['Stock splits', (R) => {
  const k = R.pick([2, 3, 4, 5]), sh = R.int(1, 9) * 100, p = k * R.int(12, 60);
  return { q: `An investor owns ${sh} shares priced at $${p}. The company announces a ${k}-for-1 stock split. Immediately after the split, her holding is most likely:`,
    a: `${N(sh * k)} shares at $${p / k}`, w: [`${N(sh * k)} shares at $${p}`, `${sh} shares at $${p / k}`],
    e: [`Each share becomes ${k} shares: ${sh} × ${k} = ${N(sh * k)}.`, `The price adjusts in proportion: $${p} ÷ ${k} = $${p / k}.`, `Value before and after is the same, ${F.usd(sh * p, 0)}.`] };
}],
['Share repurchases', (R) => {
  const ni = R.int(20, 80) * 10, sh = R.int(10, 40) * 10, price = R.int(15, 60), buy = Math.round(sh * price * R.pick([0.1, 0.15, 0.2, 0.25]) / 10) * 10, c = R.step(0.03, 0.07, 0.005);
  const ni2 = ni - buy * c, sh2 = sh - buy / price, e0 = ni / sh, e1 = ni2 / sh2;
  if (Math.abs(e1 - e0) < 0.05) return null;
  return { q: `A company earns $${ni} million on ${sh} million shares, which trade at $${price}. It borrows $${buy} million at an after-tax cost of ${F.pct(c, 1)} and uses it to repurchase shares at the market price. Earnings per share after the repurchase are closest to:`,
    a: F.usd(e1), w: [F.usd(e0), F.usd(ni / sh2), F.usd(ni2 / sh)],
    e: [`Shares repurchased = ${buy} ÷ ${price} = ${F.n(buy / price)} million, leaving ${F.n(sh2)} million.`, `After-tax interest = ${buy} × ${F.pct(c, 1)} = ${F.n(buy * c)} million, so earnings fall to ${F.n(ni2)} million.`,
      `New EPS = ${F.n(ni2)} ÷ ${F.n(sh2)} = ${F.usd(e1)}, against ${F.usd(e0)} before.`, `The earnings yield of ${F.pct(e0 / price, 1)} is ${e0 / price > c ? 'above' : 'below'} the ${F.pct(c, 1)} cost of funds, so EPS ${e1 > e0 ? 'rises' : 'falls'}.`] };
}]] },

/* 5 */
{ t: 'Introduction to Equity Valuation', tag: 'new',
gist: 'Valuation compares what a share costs with what it is worth. Price is observed; value is estimated. The choice of model depends on the company and on how much you trust your inputs.',
pts: [
'A share is **undervalued** when price is below estimated intrinsic value, **overvalued** when above. Before acting, weigh your confidence in the model and inputs and ask what will close the gap.',
'**Book value of equity** is an accounting figure. **Market capitalization** is price × shares. **Enterprise value** = market capitalization + debt + preference shares − cash and short-term investments: what it would cost to buy the whole business.',
'**Present value models** (dividends, free cash flow) follow from theory but are sensitive to growth and discount rates.',
'**Multiplier models** (price to earnings, price to book, enterprise value to EBITDA) are simple and reflect how the market prices peers, but they can carry the market’s errors.',
'**Asset-based models** value assets minus liabilities. They suit asset-rich or liquidating companies and fit poorly where value lies in intangibles.',
'Using more than one model, and testing the key inputs, is standard practice.'],
f: [['Enterprise value', 'market capitalization + debt + preference shares − cash and short-term investments']],
trap: ['Cash is subtracted in enterprise value: a buyer gets the cash along with the business.', 'A cheap multiple is not proof of undervaluation; the peers may be overpriced or the company may deserve the discount.'],
qs: [
['Valuation basics', 'An analyst estimates a share’s intrinsic value at 48 when it trades at 40, but has little confidence in her growth assumption. The most appropriate conclusion is that the share:', 'appears undervalued, although the conclusion is only as reliable as the inputs', 'is certainly undervalued and should be bought', 'is overvalued, because the market price is the best estimate of value', 'A price below estimated value suggests undervaluation, but the estimate depends on uncertain inputs. The analyst should test the sensitivity of the result before acting.',
  ['The estimate rests on an assumption she doubts, so certainty is not justified.', 'A price below estimated value points to undervaluation. If price always equaled value there would be nothing to analyze.']],
['Valuation basics', 'An asset-based valuation model is most likely to give a useful estimate for:', 'a property holding company with few intangible assets', 'a software company whose value lies in its code and brand', 'a fast-growing consumer brand with few physical assets', 'Asset-based models work when balance sheet assets can be valued reliably and make up most of the firm’s worth. They miss most of the value of businesses built on intangibles.',
  ['Code and brand are mostly missing from the balance sheet, so an asset-based value would understate the company.', 'Its value lies in the brand and in future growth, which balance sheet assets do not capture.']]],
st: [['Valuation basics', [
'Enterprise value represents the cost of acquiring the whole company, including its debt, net of its cash.',
'Multiplier models rely on the prices investors currently pay for comparable companies.',
'Present value models estimate value by discounting the cash flows shareholders expect to receive.'], [
['A share is overvalued when its market price is below its estimated intrinsic value.', 'A price below intrinsic value means the share is undervalued.'],
['Enterprise value is calculated by adding cash to market capitalization and subtracting debt.', 'It is the reverse: add debt and subtract cash.'],
['Asset-based models are well suited to companies whose value comes mainly from intangible assets.', 'Intangibles are hard to value individually, so asset-based models fit such companies poorly.']]]],
gen: [
['Enterprise value', (R) => {
  const sh = R.int(20, 200), p = R.int(10, 80), debt = R.int(10, 90) * 10, cash = R.int(5, 40) * 10, cap = sh * p;
  return { q: `A company has ${sh} million shares priced at $${p}, debt with a market value of $${N(debt)} million, and cash and short-term investments of $${N(cash)} million. Its enterprise value is closest to:`,
    a: `$${N(cap + debt - cash)} million`, w: [`$${N(cap + debt + cash)} million`, `$${N(cap - debt + cash)} million`, `$${N(cap)} million`],
    e: [`Market capitalization = ${sh} × $${p} = $${N(cap)} million.`, `Enterprise value = ${N(cap)} + ${N(debt)} − ${N(cash)} = $${N(cap + debt - cash)} million.`, 'Debt is added because a buyer takes it on; cash is subtracted because the buyer receives it.'] };
}]] },

/* 6 */
{ t: 'Discounted Cash Flow (DCF) and Growth Models', tag: 'changed',
gist: 'A share is worth the present value of the cash it will pay. The models differ only in which cash they count and how they assume it grows.',
pts: [
'**Dividend discount model**: value is the present value of all future dividends. With constant growth, V_{0} = D_{1} ÷ (r − g).',
'**Sustainable growth**: g = retention rate × return on equity.',
'**Two-stage model**: discount the dividends of the high-growth years, then add the present value of a terminal value found with the constant growth formula.',
'**Free cash flow to equity** suits companies that pay no dividends or pay much less than they could. Free cash flow to the firm is discounted at WACC, and debt is then deducted.',
'**Residual income**: value = book value + present value of future profits in excess of the required return on equity.',
'**Preference shares**: a non-callable, non-convertible perpetual share is worth D ÷ r. A call feature lowers the value to the investor; put and conversion features raise it.',
'**Weak points**: growth cannot stay above the economy’s forever, r must exceed g, and small input changes move the value a lot.'],
f: [['Constant growth', 'V_{0} = D_{0}(1 + g) ÷ (r − g)'],
['Sustainable growth', 'g = b × ROE'],
['Perpetual preference share', 'V_{0} = D ÷ r'],
['Two-stage', 'V_{0} = Σ D_{t} ÷ (1 + r)^{t} + V_{n} ÷ (1 + r)^{n}']],
ex: ['A company has just paid a dividend of 2.00. Dividends will grow 10% a year for two years and 4% a year afterward. The required return is 9%. Value the share.',
'D_{1} = 2.00 × 1.10 = 2.20 and D_{2} = 2.20 × 1.10 = 2.42.',
'D_{3} = 2.42 × 1.04 = 2.5168.',
'Terminal value at the end of year 2 = 2.5168 ÷ (0.09 − 0.04) = 50.34.',
'Present value = 2.20 ÷ 1.09 + (2.42 + 50.34) ÷ 1.09^{2} = 2.02 + 44.40 = 46.42.',
'The terminal value supplies most of the answer, which is why the long-run growth rate matters so much.'],
trap: ['The terminal value found with D_{3} sits at the end of year 2, so discount it for two years, not three.', 'A higher required return or lower growth always lowers the value.'],
qs: [
['DCF concepts', 'A young, profitable company pays no dividends and reinvests everything. The most suitable present value model for valuing its shares is a:', 'free cash flow to equity model', 'constant growth dividend discount model', 'perpetual preference share model', 'With no dividends to discount, the analyst values the cash that could be paid to shareholders. The constant growth dividend model needs a stable, growing dividend stream.',
  ['A dividend discount model needs dividends to discount, and this company pays none.', 'That model values a fixed dividend paid forever, which is the opposite of this company’s position.']],
['DCF concepts', 'Compared with an otherwise identical non-callable preference share, a preference share that the issuer may call is most likely worth:', 'less to the investor', 'more to the investor', 'the same to the investor', 'The issuer will redeem the share when that is to its advantage, typically when rates have fallen. That option belongs to the issuer, so investors pay less for the share.',
  ['More value goes with features that favor the investor, such as a put or a conversion right.', 'The call right has value to the issuer, and that value comes out of what the investor will pay.']]],
st: [['DCF concepts', [
'In the constant growth model, a higher required return lowers the estimated value of a share.',
'A company that retains 60% of earnings and earns a 15% return on equity has a sustainable growth rate of 9%.',
'In a two-stage model, the terminal value is discounted back from the end of the high-growth period.'], [
['The constant growth model works best for young companies with rapidly changing growth rates.', 'It assumes one stable growth rate forever, so it suits mature, steady dividend payers.'],
['A put feature on a preference share lowers its value to the investor.', 'The right to sell the share back at a set price protects the investor and raises its value.'],
['Free cash flow to the firm should be discounted at the cost of equity.', 'Cash flow available to all capital providers is discounted at WACC; the cost of equity is for cash flow to equity.']]]],
gen: [
['Constant growth value', (R) => {
  const b = R.step(0.3, 0.7, 0.1), roe = R.step(0.08, 0.14, 0.01), g = b * roe, r = +(g + R.step(0.03, 0.06, 0.005)).toFixed(4), e1 = R.step(2, 8, 0.5), d1 = e1 * (1 - b), v = d1 / (r - g);
  return { q: `A company is expected to earn ${F.usd(e1)} per share next year. It retains ${F.pct(b, 0)} of earnings and earns a return on equity of ${F.pct(roe, 0)}. Investors require ${F.pct(r, 1)}. Using the constant growth model, the value of a share is closest to:`,
    a: F.usd(v), w: [F.usd(e1 / (r - g)), F.usd(d1 / r), F.usd(d1 * (1 + g) / (r - g))],
    e: [`Growth = retention × ROE = ${F.n(b, 1)} × ${F.pct(roe, 0)} = ${F.pct(g, 1)}.`, `Next year’s dividend = ${F.n(e1)} × (1 − ${F.n(b, 1)}) = ${F.n(d1)}.`, `V_{0} = ${F.n(d1)} ÷ (${F.n(r, 3)} − ${F.n(g, 3)}) = ${F.usd(v)}. Earnings are not dividends: only the payout is discounted.`] };
}],
['Preference share value', (R) => {
  const par = R.pick([25, 50, 100]), rate = R.step(0.04, 0.08, 0.005), r = R.step(0.045, 0.09, 0.005);
  if (Math.abs(rate - r) < 0.004) return null;
  const d = par * rate;
  return { q: `A non-callable, non-convertible perpetual preference share has a par value of $${par} and pays an annual dividend of ${F.pct(rate, 1)} of par. Investors require a return of ${F.pct(r, 1)}. Its value is closest to:`,
    a: F.usd(d / r), w: [F.usd(par), F.usd(par * r / rate), F.usd(d / (1 + r))],
    e: [`Annual dividend = ${F.pct(rate, 1)} × ${par} = ${F.usd(d)}.`, `Value of a perpetuity = D ÷ r = ${F.n(d)} ÷ ${F.n(r, 3)} = ${F.usd(d / r)}.`, `The share trades ${rate > r ? 'above' : 'below'} par because its dividend rate is ${rate > r ? 'higher' : 'lower'} than the required return.`] };
}],
['Two-stage dividend model', (R) => {
  const d0 = R.step(1, 3, 0.25), g1 = R.step(0.08, 0.2, 0.02), g2 = R.step(0.02, 0.04, 0.005), r = R.step(0.08, 0.12, 0.01), d1 = d0 * (1 + g1), d2 = d1 * (1 + g1), d3 = d2 * (1 + g2), tv = d3 / (r - g2), v = d1 / (1 + r) + (d2 + tv) / Math.pow(1 + r, 2);
  return { q: `A company has just paid a dividend of ${F.usd(d0)}. Dividends are expected to grow ${F.pct(g1, 0)} a year for two years and ${F.pct(g2, 1)} a year after that. The required return is ${F.pct(r, 0)}. The value of a share today is closest to:`,
    a: F.usd(v), w: [F.usd(tv), F.usd(d1 / (1 + r) + d2 / Math.pow(1 + r, 2) + tv / Math.pow(1 + r, 3)), F.usd(d0 * (1 + g2) / (r - g2))],
    e: [`D_{1} = ${F.n(d1, 4)}, D_{2} = ${F.n(d2, 4)}, D_{3} = ${F.n(d2, 4)} × ${F.n(1 + g2, 3)} = ${F.n(d3, 4)}.`, `Terminal value at the end of year 2 = ${F.n(d3, 4)} ÷ (${F.n(r)} − ${F.n(g2, 3)}) = ${F.n(tv)}.`,
      `V_{0} = ${F.n(d1, 4)} ÷ ${F.n(1 + r)} + (${F.n(d2, 4)} + ${F.n(tv)}) ÷ ${F.n(1 + r)}^{2} = ${F.usd(v)}.`, 'The terminal value belongs at the end of year 2, alongside D_{2}.'] };
}]] },

/* 7 */
{ t: 'Relative Value Equity Valuation Approaches', tag: 'changed',
gist: 'Multiples ask a simple question: what does the market pay for a unit of earnings, book value, sales or cash flow, and is this company’s multiple justified?',
pts: [
'**Method of comparables**: compare a company’s multiple with those of similar companies or with its own history. **Method of forecasted fundamentals**: derive the multiple the company deserves from a discounted cash flow model.',
'**Justified forward P/E** = payout ratio ÷ (r − g). It rises with growth and payout and falls with the required return.',
'**Price multiples**: P/E (most used; fails when earnings are negative or distorted), P/B (useful for financial companies), P/S (always positive but blind to costs), price to cash flow (harder to manipulate than earnings).',
'**Enterprise value multiples** such as EV/EBITDA compare companies with different leverage, because both numerator and denominator are before financing.',
'**Peers** should share industry, business model, growth and risk. A multiple is only as good as the comparison group.',
'**Trailing** multiples use the last twelve months; **forward** multiples use the next twelve and are preferred when earnings are changing.'],
f: [['Justified forward P/E', 'P_{0} ÷ E_{1} = payout ratio ÷ (r − g)'],
['Forward P/E', 'price ÷ expected earnings per share'],
['Equity value from EV', 'enterprise value − debt + cash']],
trap: ['A low P/E can mean cheap, or it can mean low growth or high risk. Check the fundamentals.', 'Enterprise value multiples value the whole firm: take off net debt before comparing with the share price.'],
qs: [
['Multiples concepts', 'Two companies in the same industry differ mainly in how much debt they carry. The multiple best suited to comparing their valuations is:', 'enterprise value to EBITDA', 'price to earnings', 'price to book value', 'Enterprise value and EBITDA are both measured before financing, so the ratio is not distorted by leverage. Earnings and book value per share both depend on capital structure.',
  ['Earnings are measured after interest, so more debt changes the P/E even when the businesses are alike.', 'The book value of equity depends on how much of the company is financed with debt.']],
['Multiples concepts', 'A company’s P/E is well below the average of its peers. Using the method of comparables, the most appropriate inference is that the share:', 'may be undervalued, provided its growth and risk are similar to those of the peers', 'is certainly undervalued', 'has higher expected growth than its peers', 'A low multiple suggests relative cheapness only if the companies are truly comparable. Lower growth or higher risk would justify a lower multiple.',
  ['A low multiple can be deserved. Weaker growth or higher risk would justify it.', 'Higher expected growth usually goes with a higher P/E, not a lower one.']]],
st: [['Multiples concepts', [
'All else equal, a higher expected growth rate justifies a higher price-to-earnings ratio.',
'Price-to-sales can be used for a company that is currently reporting losses.',
'A forward P/E uses expected earnings for the next twelve months.'], [
['A higher required return on equity justifies a higher price-to-earnings ratio.', 'A higher required return lowers the present value of future earnings and so lowers the justified multiple.'],
['The method of comparables derives a multiple from the company’s own discounted cash flows.', 'That is the method of forecasted fundamentals; comparables use the multiples of similar companies.'],
['Price-to-earnings is the most reliable multiple for companies with negative earnings.', 'A P/E is meaningless when earnings are negative; price-to-sales or enterprise value multiples are used instead.']]]],
gen: [
['Justified P/E', (R) => {
  const pay = R.step(0.3, 0.7, 0.05), g = R.step(0.02, 0.06, 0.005), r = +(g + R.step(0.03, 0.06, 0.005)).toFixed(4), pe = pay / (r - g);
  return { q: `A company pays out ${F.pct(pay, 0)} of its earnings as dividends. Dividends are expected to grow ${F.pct(g, 1)} a year indefinitely and investors require a return of ${F.pct(r, 1)}. The justified forward P/E is closest to:`,
    a: F.n(pe, 1), w: [F.n(pay * (1 + g) / (r - g), 1), F.n(1 / (r - g), 1), F.n(pay / r, 1)],
    e: ['Divide the constant growth model by next year’s earnings: P_{0} ÷ E_{1} = payout ÷ (r − g).', `= ${F.n(pay)} ÷ (${F.n(r, 3)} − ${F.n(g, 3)}) = ${F.n(pe, 1)}.`, 'Multiplying the payout by (1 + g) would give the trailing multiple, P_{0} ÷ E_{0}.'] };
}],
['Using multiples', (R) => {
  const ebitda = R.int(10, 60) * 10, mult = R.step(6, 12, 0.5), debt = R.int(10, 80) * 10, cash = R.int(8, 40) * 10, sh = R.int(4, 12) * 10, ev = ebitda * mult, eq = ev - debt + cash;
  if (eq < ev * 0.3) return null;
  return { q: `Comparable companies trade at an average EV/EBITDA of ${F.n(mult, 1)}. The company being valued has EBITDA of $${N(ebitda)} million, debt of $${N(debt)} million, cash of $${N(cash)} million and ${sh} million shares. The implied value per share is closest to:`,
    a: F.usd(eq / sh), w: [F.usd(ev / sh), F.usd((ev - debt - cash) / sh), F.usd((ev + debt - cash) / sh)],
    e: [`Enterprise value = ${F.n(mult, 1)} × ${N(ebitda)} = $${N(ev)} million.`, `Equity value = ${N(ev)} − ${N(debt)} + ${N(cash)} = $${N(eq)} million.`, `Value per share = ${N(eq)} ÷ ${sh} = ${F.usd(eq / sh)}.`] };
}],
['Trailing and forward P/E', (R) => {
  const e0 = R.step(1.5, 6, 0.25), g = R.pick([-0.2, -0.1, 0.1, 0.15, 0.2, 0.25, 0.3]), pe = R.int(10, 24), p = +(e0 * pe).toFixed(2), fwd = p / (e0 * (1 + g));
  return { q: `A share trades at ${F.usd(p)}. Earnings per share over the last twelve months were ${F.usd(e0)}, and analysts expect them to ${g > 0 ? 'rise' : 'fall'} by ${F.pct(Math.abs(g), 0)} over the next twelve months. The forward P/E is closest to:`,
    a: F.n(fwd, 1), w: [F.n(pe, 1), F.n(pe * (1 + g), 1)],
    e: [`Expected earnings = ${F.n(e0)} × ${F.n(1 + g)} = ${F.n(e0 * (1 + g))}.`, `Forward P/E = ${F.n(p)} ÷ ${F.n(e0 * (1 + g))} = ${F.n(fwd, 1)}.`, `The trailing P/E is ${F.n(pe, 1)}. When earnings are expected to ${g > 0 ? 'grow, the forward multiple is lower' : 'fall, the forward multiple is higher'}.`] };
}]] },

/* 8 */
{ t: 'Financial Statement Forecasting in Equity Valuation', tag: 'new',
gist: 'A valuation is a forecast with a discount rate attached. This module links the modeling skills from financial statement analysis to a price per share.',
pts: [
'**Why forecast**: every valuation model needs future earnings or cash flows, and the forecast shows which assumptions the value rests on.',
'**Build it up**: forecast revenue from its drivers (price × volume, by segment), then margins, working capital and capital spending, then financing, to reach free cash flow.',
'**Match the model to the company**: stable dividend payers suit a dividend model; companies with changing leverage or no dividends suit free cash flow; banks suit price-to-book or residual income; cyclical companies need normalized earnings; loss-making growth companies are often valued on sales.',
'**From forecast to value**: discount the explicit forecast years, add a **terminal value** (a growth formula or an exit multiple) to get enterprise value, subtract net debt, and divide by the share count.',
'**Scenarios**: weight bull, base and bear values by their probabilities instead of relying on one case.',
'The terminal value is usually most of the total, so test the long-run growth and margin assumptions hardest.'],
f: [['Equity value per share', '(enterprise value − debt + cash) ÷ shares outstanding'],
['Terminal value', 'FCF_{n+1} ÷ (WACC − g)'],
['Scenario value', 'Σ probability × value in that scenario']],
trap: ['A terminal growth rate above the economy’s long-run growth implies the company eventually becomes the economy.', 'The scenario-weighted value is not the same as the value in the most likely scenario.'],
qs: [
['Forecasting for valuation', 'A company plans to change its capital structure substantially over the next five years. The most suitable cash flow model for valuing its equity is one based on:', 'free cash flow to the firm, discounted at WACC, less the value of debt', 'dividends, discounted at the cost of equity', 'the current price-to-earnings ratio of the market', 'Free cash flow to the firm is measured before financing, so it is less distorted by changing leverage. Equity is found by subtracting debt from the value of the firm.',
  ['Dividends and the cost of equity both shift as leverage changes, which makes this approach hard to apply here.', 'A market multiple is a relative valuation shortcut, not a cash flow model, and it ignores the company’s changing financing.']],
['Forecasting for valuation', 'In a ten-year discounted cash flow model, the terminal value typically accounts for:', 'a large share of the estimated value, making long-run assumptions critical', 'a negligible share of the estimated value', 'exactly the same share as each of the ten forecast years', 'Most of a growing company’s value lies beyond the explicit forecast period. Small changes in the terminal growth rate or margin can move the result more than any single forecast year.',
  ['The terminal value covers every year after the forecast period, so it is rarely small.', 'Nothing ties the terminal value to the weight of one year. It is often larger than the forecast years combined.']]],
st: [['Forecasting for valuation', [
'A probability-weighted valuation combines the values from several scenarios according to how likely each is.',
'For a cyclical company, valuation is more reliable when based on earnings normalized over the cycle.',
'Subtracting net debt from enterprise value gives the value of equity.'], [
['A terminal growth rate well above the long-run growth of the economy is a conservative assumption.', 'It is aggressive: no company can outgrow the economy forever.'],
['A dividend discount model is the natural choice for a company that pays no dividends.', 'With no dividends to discount, a free cash flow model is more suitable.'],
['Once a base case is built, there is no benefit in considering alternative scenarios.', 'Scenarios show how sensitive the value is to the assumptions and give a range instead of a point.']]]],
gen: [
['Scenario-weighted value', (R) => {
  const base = R.int(30, 90), bull = Math.round(base * R.step(1.25, 1.6, 0.05)), bear = Math.round(base * R.step(0.4, 0.75, 0.05)), p = R.pick([[0.1, 0.5, 0.4], [0.4, 0.5, 0.1], [0.15, 0.45, 0.4], [0.35, 0.45, 0.2], [0.1, 0.6, 0.3]]);
  const v = p[0] * bull + p[1] * base + p[2] * bear;
  if (Math.abs(v - base) < 2 || Math.abs(v - (bull + base + bear) / 3) < 1.5) return null;
  return { q: `An analyst values a share under three scenarios:\nBull case (probability ${F.pct(p[0], 0)}): $${bull}\nBase case (${F.pct(p[1], 0)}): $${base}\nBear case (${F.pct(p[2], 0)}): $${bear}\nThe probability-weighted value per share is closest to:`,
    a: F.usd(v), w: [F.usd(base), F.usd((bull + base + bear) / 3)],
    e: [`Weight each value by its probability: ${F.n(p[0])} × ${bull} + ${F.n(p[1])} × ${base} + ${F.n(p[2])} × ${bear}.`, `= ${F.n(p[0] * bull)} + ${F.n(p[1] * base)} + ${F.n(p[2] * bear)} = ${F.usd(v)}.`, 'The base case alone ignores the other outcomes, and a simple average ignores how likely each one is.'] };
}],
['Terminal value', (R) => {
  const fcf = R.int(5, 40) * 10, g = R.step(0.02, 0.04, 0.005), w = R.step(0.07, 0.1, 0.005), n = 5, tv = fcf * (1 + g) / (w - g), pvt = tv / Math.pow(1 + w, n);
  return { q: `An analyst’s model shows free cash flow to the firm of $${N(fcf)} million in year 5, growing at ${F.pct(g, 1)} a year afterward. WACC is ${F.pct(w, 1)}. The terminal value at the end of year 5 is closest to:`,
    a: `$${N(tv)} million`, w: [`$${N(fcf / (w - g))} million`, `$${N(pvt)} million`, `$${N(fcf * (1 + g) / w)} million`],
    e: [`Next year’s cash flow = ${N(fcf)} × ${F.n(1 + g, 3)} = ${F.n(fcf * (1 + g), 1)}.`, `Terminal value = ${F.n(fcf * (1 + g), 1)} ÷ (${F.n(w, 3)} − ${F.n(g, 3)}) = $${N(tv)} million, as of the end of year 5.`, `It still has to be discounted five years to today, which gives $${N(pvt)} million.`] };
}]] },

/* 9 */
{ t: 'Industry and Competitive Analysis',
gist: 'A company’s prospects are bounded by its industry. Define the industry, size it up, work out why it is or is not profitable, and place the company within it.',
pts: [
'**Steps**: define the industry; survey its size, growth, profitability and market shares; analyze its structure; assess outside influences; evaluate each company’s competitive position.',
'**Classification**: commercial schemes such as GICS and ICB group companies by products and services. Analysts also group by sensitivity to the business cycle (**cyclical** or **defensive**), by statistical similarity of returns, or by geography.',
'**Life cycle**: embryonic, growth, shakeout, mature, decline. Growth slows and price competition rises as an industry matures.',
'**Porter’s five forces**: threat of new entrants, bargaining power of suppliers, bargaining power of customers, threat of substitutes, and rivalry among existing competitors. Weak forces mean high, durable profits.',
'**PESTLE**: political, economic, social, technological, legal and environmental influences.',
'**Competitive strategies**: cost leadership, differentiation, or focus on a niche.'],
trap: ['High barriers to entry do not guarantee profits if rivalry among existing firms is fierce.', 'A substitute comes from outside the industry and meets the same need in a different way.'],
qs: [
['Industry analysis concepts', 'Video conferencing reduces demand for business air travel. In Porter’s five forces framework applied to airlines, this is best classified as:', 'the threat of substitutes', 'the threat of new entrants', 'rivalry among existing competitors', 'A product from another industry that satisfies the same need is a substitute. New entrants would be new airlines, and rivalry concerns competition between existing airlines.',
  ['New entrants would be additional airlines starting up, not a different way of meeting the same need.', 'Rivalry is competition among the airlines already in the industry.']],
['Industry analysis concepts', 'An industry has slowing growth, falling prices and excess capacity, and weaker firms are failing or being acquired. The industry is most likely in which life-cycle stage?', 'Shakeout', 'Growth', 'Embryonic', 'Slowing growth with overcapacity and consolidation marks the shakeout stage. In the growth stage demand is rising quickly and prices are not under such pressure.',
  ['In the growth stage demand rises quickly, prices hold up and there is room for most competitors.', 'An embryonic industry has slow early growth, high prices and few competitors.']]],
st: [['Industry analysis concepts', [
'Industries with high barriers to entry tend to have greater pricing power.',
'Defensive industries have earnings that are relatively stable across the business cycle.',
'A new data-protection law affecting an industry is a legal factor in a PESTLE analysis.'], [
['Strong bargaining power of customers tends to raise an industry’s profitability.', 'Powerful customers force prices down, which lowers industry profitability.'],
['In the mature stage of the life cycle, industry growth is at its fastest.', 'Growth is fastest in the growth stage; mature industries grow slowly.'],
['A cost leadership strategy relies on charging premium prices for unique products.', 'Premium pricing for unique products is differentiation; cost leadership competes on low cost.']]]] },

/* 10 */
{ t: 'Company Analysis: Past, Present, and Future', tag: 'changed',
gist: 'Understand how the company makes money today before forecasting tomorrow: what drives revenue, how costs behave, how much capital the business needs and how it is financed.',
pts: [
'**Revenue**: break it into drivers, such as volume × price by product or region, and separate organic growth from acquisitions. **Pricing power** shows in the ability to raise prices without losing volume.',
'**Operating profitability**: split costs into fixed and variable. With high fixed costs, profit moves by more than sales: that is **operating leverage**.',
'**Working capital**: the cash conversion cycle shows how much cash growth will absorb.',
'**Capital investment**: compare capital spending with depreciation. Spending needed just to stand still is maintenance; anything above it is for growth.',
'**Capital structure**: debt adds **financial leverage**, so net income moves by more than operating income.',
'**Forecasting**: project the drivers, not the totals, and test the result with scenarios.'],
f: [['Degree of operating leverage', '%Δ operating income ÷ %Δ sales'],
['Degree of financial leverage', '%Δ net income ÷ %Δ operating income'],
['Degree of total leverage', 'operating leverage × financial leverage']],
trap: ['Leverage cuts both ways: the same multiple applies to a fall in sales.', 'Revenue growth bought through acquisitions says little about the health of the existing business.'],
qs: [
['Company analysis concepts', 'Two companies have the same sales and operating profit. Company A’s costs are mostly fixed; Company B’s are mostly variable. If sales fall 10% at both, operating profit will most likely fall by:', 'more at Company A', 'more at Company B', 'the same amount at both', 'Fixed costs do not shrink when sales fall, so Company A’s profit absorbs the whole drop in contribution. That is operating leverage working in reverse.',
  ['Company B’s variable costs fall along with sales, which cushions its profit.', 'The drop in sales is the same, but the two cost structures pass different amounts of it through to profit.']],
['Company analysis concepts', 'A company’s capital spending has been below its depreciation expense for several years. The most likely interpretation is that the company is:', 'underinvesting in its asset base', 'expanding its productive capacity', 'building up excess working capital', 'Depreciation approximates the wear on existing assets. Spending less than that suggests the asset base is shrinking or aging, which can flatter cash flow now at the expense of the future.',
  ['Expanding capacity would require capital spending above depreciation.', 'Working capital concerns inventory, receivables and payables, not spending on long-lived assets.']]],
st: [['Company analysis concepts', [
'A company with pricing power can raise prices without a proportionate loss of sales volume.',
'Organic growth excludes revenue added through acquisitions.',
'Higher financial leverage makes net income more sensitive to changes in operating income.'], [
['A company with mostly variable costs has high operating leverage.', 'High operating leverage comes from a high proportion of fixed costs.'],
['A lengthening cash conversion cycle frees up cash as a company grows.', 'A longer cycle ties up more cash in receivables and inventory.'],
['Capital spending equal to depreciation indicates that a company is investing heavily for growth.', 'It roughly maintains the existing asset base; growth requires spending above depreciation.']]]],
gen: [
['Operating and financial leverage', (R) => {
  const dol = R.step(1.5, 4, 0.5), dfl = R.step(1.1, 2, 0.1), ds = R.pick([-10, -8, -5, 4, 5, 6, 8, 10]), k = R.bool();
  return { q: `A company has a degree of operating leverage of ${F.n(dol, 1)} and a degree of financial leverage of ${F.n(dfl, 1)}. If sales ${ds > 0 ? 'rise' : 'fall'} by ${Math.abs(ds)}%, ${k ? 'operating income' : 'net income'} will change by approximately:`,
    a: P(k ? ds * dol : ds * dol * dfl, 1), w: k ? [P(ds * dol * dfl, 1), P(ds, 1), P(ds * dfl, 1)] : [P(ds * dol, 1), P(ds * (dol + dfl), 1), P(ds * dfl, 1)],
    e: [`Operating income changes by operating leverage × change in sales = ${F.n(dol, 1)} × ${F.n(ds, 0)}% = ${P(ds * dol, 1)}.`, `Net income changes by a further factor of financial leverage: ${P(ds * dol, 1)} × ${F.n(dfl, 1)} = ${P(ds * dol * dfl, 1)}.`, `Total leverage is the product, ${F.n(dol * dfl)}, not the sum.`] };
}]] },

/* 11 */
{ t: 'Equity Analyst Research Reports', tag: 'new',
gist: 'A research report packages an opinion and the reasoning behind it. Know what a full report contains, who writes reports and why, and why two competent analysts can reach different values.',
pts: [
'**Contents**: a recommendation and target price, the investment thesis, company and industry background, financial analysis and forecasts, valuation with its assumptions, and risks to the view.',
'An **initiating coverage** report is comprehensive. Later **update** reports are short: what changed, the revised estimates and whether the recommendation stands.',
'**Sell-side** reports come from brokers and banks, are distributed to clients, carry buy, hold or sell ratings, and can be conflicted by banking relationships.',
'**Buy-side** reports are written inside asset managers for their own portfolio managers. They are not published and conclude with a portfolio decision.',
'**Activist short-seller** reports argue that a share is overvalued or its accounts misleading. The authors profit if the price falls, so weigh the evidence and the incentive.',
'**Why values differ**: different assumptions about revenue growth, profitability, investment needs and financing, and different choices of model.'],
f: [['Expected total return', '(target price − current price + expected dividends) ÷ current price']],
trap: ['A “buy” rating compares expected return with the required return or with other shares, not with zero.', 'An independent report is not automatically unbiased: ask how the author is paid.'],
qs: [
['Research report concepts', 'Compared with a sell-side research report, a buy-side research report is most likely:', 'written for internal use in managing the firm’s own portfolios', 'distributed widely to institutional and retail clients', 'paid for by the company that is the subject of the report', 'Buy-side research supports the investment decisions of the asset manager that produces it and stays inside the firm. Sell-side research is distributed to the broker’s clients.',
  ['Wide distribution to clients describes sell-side research.', 'Research paid for by the company it covers is issuer-paid research, a separate category.']],
['Research report concepts', 'An investment firm publishes a report alleging accounting irregularities at a company and discloses that it holds a short position in the shares. A reader should most appropriately:', 'evaluate the evidence carefully, recognizing that the author gains if the price falls', 'disregard the report because short sellers are not permitted to publish research', 'treat the report as unbiased because the position was disclosed', 'Disclosure reveals the incentive; it does not remove it. The claims may still be correct, so the analyst should test them against the company’s filings.',
  ['Short sellers are free to publish research, and their claims are sometimes correct.', 'Disclosure tells the reader about the conflict. It does not remove the author’s interest in a lower price.']]],
st: [['Research report concepts', [
'An initiating coverage report usually contains a full analysis of the company, its industry and its valuation.',
'Two analysts using the same valuation model can reach different values because they use different assumptions.',
'A research report should set out the main risks to its recommendation.'], [
['Sell-side analysts produce research solely for their own firm’s portfolio managers.', 'That describes buy-side analysts; sell-side research goes to the broker’s clients.'],
['An update report repeats the full industry and company analysis of the initial report.', 'Updates are brief and concentrate on what has changed.'],
['Activist short sellers profit when the share price of the company they write about rises.', 'They hold short positions and profit when the price falls.']]]],
gen: [
['Target price and expected return', (R) => {
  const p = R.int(20, 90), tp = Math.round(p * R.step(0.85, 1.3, 0.05)), d = R.step(0.4, 3, 0.2), ret = (tp - p + d) / p;
  if (tp === p) return null;
  return { q: `A share trades at $${p}. An analyst’s 12-month target price is $${tp} and she expects dividends of ${F.usd(d)} per share over the period. The expected total return implied by her report is closest to:`,
    a: F.pct(ret, 1), w: [F.pct((tp - p) / p, 1), F.pct((tp - p + d) / tp, 1), F.pct(d / p, 1)],
    e: ['Expected total return = (target price − current price + dividends) ÷ current price.', `= (${tp} − ${p} + ${F.n(d)}) ÷ ${p} = ${F.pct(ret, 1)}.`, `Price change alone is ${F.pct((tp - p) / p, 1)}; the dividend yield adds ${F.pct(d / p, 1)}.`] };
}]] },

/* 12 */
{ t: 'The CAPM, Market Model, and Other Factor-Based Equity Models', tag: 'new',
gist: 'What return should investors require from a share? Factor models answer by pricing the risks that cannot be diversified away: one factor in the CAPM, several in the models that followed.',
pts: [
'**CAPM**: E(R_{i}) = R_{f} + β_{i}[E(R_{m}) − R_{f}]. Only systematic risk, measured by beta, earns a premium.',
'**Beta** = Cov(R_{i}, R_{m}) ÷ Var(R_{m}) = ρ_{i,m} × σ_{i} ÷ σ_{m}. The market’s beta is 1.',
'**Market model**: regress the share’s returns on the market’s, R_{i} = α_{i} + β_{i}R_{m} + ε_{i}. The slope is beta; the residual is company-specific risk.',
'**Total variance** = systematic variance (β^{2}σ_{m}^{2}) + unsystematic variance.',
'**Arbitrage pricing theory** allows several systematic factors and needs fewer assumptions than the CAPM, but it does not say what the factors are.',
'**Multi-factor models**: macroeconomic (surprises in growth, inflation), fundamental (size, value, momentum) and statistical. Fama–French adds size and value to the market factor; Carhart adds momentum.'],
f: [['CAPM', 'E(R_{i}) = R_{f} + β_{i}[E(R_{m}) − R_{f}]'],
['Beta', 'β_{i} = Cov(R_{i}, R_{m}) ÷ σ_{m}^{2} = ρ_{i,m}σ_{i} ÷ σ_{m}'],
['Multi-factor required return', 'R_{f} + β_{1} × premium_{1} + β_{2} × premium_{2} + …']],
trap: ['The market risk premium is E(R_{m}) − R_{f}, not the market return itself.', 'A volatile share can have a low beta if its moves are unrelated to the market.'],
qs: [
['Factor model concepts', 'Compared with the CAPM, arbitrage pricing theory most likely:', 'allows more than one systematic risk factor but does not identify the factors', 'assumes that only total risk is priced', 'requires stronger assumptions about investors’ preferences', 'Arbitrage pricing theory rests on a no-arbitrage argument with few assumptions and permits several factors, leaving their identity to the analyst. The CAPM specifies a single factor, the market.',
  ['Neither model prices total risk. Both reward only systematic risk.', 'It needs weaker assumptions: no arbitrage, without the CAPM’s conditions on investors’ preferences and the market portfolio.']],
['Factor model concepts', 'In the Fama–French three-factor model, the factors in addition to the market are:', 'size and value', 'momentum and liquidity', 'inflation and industrial production', 'Fama and French added the return of small over large companies and of high over low book-to-market companies. Momentum was added later by Carhart; inflation and production are macroeconomic factors.',
  ['Momentum is the fourth factor in Carhart’s model, and liquidity appears in other extensions.', 'These are macroeconomic variables of the kind used in macroeconomic factor models.']]],
st: [['Factor model concepts', [
'According to the CAPM, investors are compensated only for bearing systematic risk.',
'In the market model regression, the slope coefficient is the share’s beta.',
'A fundamental factor model uses company characteristics such as size and book-to-market as factors.'], [
['A share with a beta of 1.5 is expected to be 50% less volatile than the market.', 'A beta of 1.5 means its returns tend to move 1.5 times as much as the market’s.'],
['Unsystematic risk earns a risk premium because it cannot be diversified away.', 'Unsystematic risk can be diversified away, which is why it earns no premium.'],
['The Carhart model differs from the Fama–French model by removing the size factor.', 'Carhart keeps market, size and value and adds a momentum factor.']]]],
gen: [
['CAPM required return', (R) => {
  const rf = R.step(1.5, 4.5, 0.5), rm = rf + R.step(4, 7, 0.5), b = R.step(0.6, 1.8, 0.1);
  if (b === 1) return null;
  return { q: `The risk-free rate is ${P(rf, 1)}, the expected return on the market is ${P(rm, 1)} and a share has a beta of ${F.n(b, 1)}. Using the CAPM, the required return on the share is closest to:`,
    a: P(rf + b * (rm - rf)), w: [P(rf + b * rm), P(b * rm), P(b * (rm - rf))],
    e: [`Market risk premium = ${F.n(rm, 1)} − ${F.n(rf, 1)} = ${P(rm - rf, 1)}.`, `Required return = ${F.n(rf, 1)} + ${F.n(b, 1)} × ${F.n(rm - rf, 1)} = ${P(rf + b * (rm - rf))}.`, 'Multiplying beta by the whole market return, instead of by the premium, overstates the answer.'] };
}],
['Beta', (R) => {
  const rho = R.step(0.3, 0.9, 0.05), si = R.int(18, 45), sm = R.int(12, 22), b = rho * si / sm;
  return R.bool()
    ? { q: `A share’s returns have a standard deviation of ${si}% and a correlation of ${F.n(rho)} with the market. The market’s standard deviation is ${sm}%. The share’s beta is closest to:`, a: F.n(b), w: [F.n(rho * sm / si), F.n(si / sm), F.n(rho)],
        e: ['Beta = correlation × (share’s standard deviation ÷ market’s standard deviation).', `= ${F.n(rho)} × ${si} ÷ ${sm} = ${F.n(b)}.`, `Without the correlation, ${si} ÷ ${sm} = ${F.n(si / sm)} would treat all of the share’s volatility as market risk.`] }
    : { q: `The covariance of a share’s returns with the market’s returns is ${F.n(rho * si * sm, 1)} (in %²). The market’s standard deviation is ${sm}%. The share’s beta is closest to:`, a: F.n(b), w: [F.n(rho * si), F.n(rho * sm / si)],
        e: ['Beta = covariance with the market ÷ variance of the market.', `Market variance = ${sm}^{2} = ${sm * sm}.`, `Beta = ${F.n(rho * si * sm, 1)} ÷ ${sm * sm} = ${F.n(b)}. Dividing by the standard deviation instead of the variance is the usual slip.`] };
}],
['Multi-factor required return', (R) => {
  const rf = R.step(2, 4, 0.5), bm = R.step(0.8, 1.4, 0.1), bs = R.step(-0.3, 0.8, 0.1), bv = R.step(-0.4, 0.7, 0.1), pm = R.step(4, 6, 0.5), ps = R.step(1.5, 3, 0.5), pv = R.step(2, 4, 0.5);
  if (Math.abs(bs) < 0.05 || Math.abs(bv) < 0.05) return null;
  const r = rf + bm * pm + bs * ps + bv * pv;
  return { q: `An analyst uses a three-factor model with a risk-free rate of ${P(rf, 1)}.\nMarket: sensitivity ${F.n(bm, 1)}, premium ${P(pm, 1)}\nSize: sensitivity ${F.n(bs, 1)}, premium ${P(ps, 1)}\nValue: sensitivity ${F.n(bv, 1)}, premium ${P(pv, 1)}\nThe required return on the share is closest to:`,
    a: P(r), w: [P(rf + bm * pm), P(bm * pm + bs * ps + bv * pv), P(rf + (bm + bs + bv) * pm)],
    e: [`Factor contributions: ${F.n(bm, 1)} × ${F.n(pm, 1)} = ${F.n(bm * pm)}; ${F.n(bs, 1)} × ${F.n(ps, 1)} = ${F.n(bs * ps)}; ${F.n(bv, 1)} × ${F.n(pv, 1)} = ${F.n(bv * pv)}.`, `Required return = ${F.n(rf, 1)} + ${F.n(bm * pm)} + (${F.n(bs * ps)}) + (${F.n(bv * pv)}) = ${P(r)}.`, 'A negative sensitivity lowers the required return; the market term alone is the CAPM answer.'] };
}]] }

] });
})();
