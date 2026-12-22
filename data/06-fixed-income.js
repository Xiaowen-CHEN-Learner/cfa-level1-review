/* Topic 6 — Fixed Income (19 modules; 11–14% of the exam) */
(function () {
const F = CFA.F, M = CFA.M, P = (x, d) => F.n(x, d) + '%';
const N = x => F.n(x, 0), pw = Math.pow;

CFA.add({ id: 'fi', name: 'Fixed Income', short: 'Fixed Inc', w: [11, 14], s: 2,
mods: [

/* 1 */
{ t: 'Fixed-Income Instrument Features',
gist: 'A bond is a contract. Its features (issuer, maturity, par, coupon, currency) fix the cash flows, and its legal terms decide what protects the lender.',
pts: [
'**Basic features**: issuer, maturity (money market up to one year, capital market beyond), par value, coupon rate and frequency, and currency.',
'**Yield measures**: current yield = annual coupon ÷ price; yield to maturity is the single discount rate that prices all the cash flows.',
'The **indenture** is the legal contract. It names the source of repayment, any collateral and the covenants.',
'**Affirmative covenants** say what the issuer must do (pay on time, maintain assets, comply with laws). **Negative covenants** restrict what it may do (more debt, pledging assets, large dividends, asset sales).',
'**Secured** bonds have a claim on specific collateral; **unsecured** bonds have only a general claim.'],
f: [['Current yield', 'annual coupon ÷ bond price']],
trap: ['Negative covenants protect bondholders more because they stop the issuer from adding risk.', 'Current yield ignores the gain or loss as price converges to par.'],
qs: [
['Bond features and covenants', 'A bond indenture forbids the issuer from pledging its assets to other lenders. This provision is best described as:', 'a negative covenant', 'an affirmative covenant', 'a credit enhancement', 'A restriction on what the issuer may do is a negative covenant; this one is a negative pledge clause. Affirmative covenants are promises to do something.',
  ['An affirmative covenant requires the issuer to do something, such as pay its taxes or insure its assets. This clause forbids an action.', 'A credit enhancement adds support for repayment, such as a guarantee or extra collateral. A restriction on the issuer is a covenant.']],
['Bond features and covenants', 'A bond trades at a discount to par. Its current yield is most likely:', 'above its coupon rate and below its yield to maturity', 'below its coupon rate and above its yield to maturity', 'equal to its coupon rate', 'Dividing the coupon by a price below par gives more than the coupon rate. Yield to maturity is higher still because it also counts the gain as the price rises to par.',
  ['That ordering belongs to a bond trading at a premium.', 'Current yield equals the coupon rate only when the bond trades at par.']]],
st: [['Bond features and covenants', [
'An affirmative covenant requires the issuer to take a specified action, such as paying taxes and maintaining its assets.',
'A secured bond gives the holder a claim on specified collateral if the issuer defaults.',
'A bond trading at a premium has a current yield below its coupon rate.'], [
['Money market securities have original maturities of more than one year.', 'Money market securities mature in one year or less; longer maturities are capital market securities.'],
['A limit on the amount of additional debt the issuer may take on is an affirmative covenant.', 'It restricts the issuer, so it is a negative covenant.'],
['The indenture is an informal summary of a bond’s terms with no legal force.', 'It is the legal contract between the issuer and the bondholders.']]]],
gen: [
['Current yield', (R) => {
  const c = R.step(2, 8, 0.5), p = R.step(88, 112, 0.5);
  if (Math.abs(p - 100) < 2) return null;
  return { q: `A bond with a ${P(c, 1)} annual coupon and par of 100 trades at ${F.n(p, 1)}. Its current yield is closest to:`, a: P(c / p * 100), w: [P(c), P(c * p / 100)],
    e: ['Current yield = annual coupon ÷ price.', `= ${F.n(c, 1)} ÷ ${F.n(p, 1)} = ${P(c / p * 100)}.`, `The bond trades at a ${p < 100 ? 'discount, so current yield is above' : 'premium, so current yield is below'} the ${P(c, 1)} coupon rate.`] };
}]] },

/* 2 */
{ t: 'Fixed-Income Cash Flows and Types',
gist: 'Bonds differ in how principal is repaid, how the coupon is set, and who holds the option to change the deal.',
pts: [
'**Principal**: a bullet repays everything at maturity; a fully amortizing bond repays in level payments; a partially amortizing bond leaves a balloon. A **sinking fund** retires part of the issue on a schedule.',
'**Coupons**: fixed; floating (reference rate + spread, reset each period); step-up; payment-in-kind; zero-coupon; inflation-linked, where principal or coupon follows a price index.',
'**Callable** bonds let the issuer redeem early, so investors demand a higher yield. **Putable** bonds let the investor sell back, so they accept a lower yield.',
'**Convertible** bonds can be exchanged for shares: conversion value = conversion ratio × share price; conversion price = par ÷ conversion ratio.',
'**Where issued**: domestic bonds, foreign bonds (a foreign issuer in the local market) and Eurobonds (issued outside the jurisdiction of the currency).'],
f: [['Conversion value', 'conversion ratio × share price'], ['Conversion price', 'par value ÷ conversion ratio']],
trap: ['The call option belongs to the issuer, the put option to the investor.', 'A floating-rate note has little price risk from interest rates because its coupon resets.'],
qs: [
['Bond structures', 'Compared with an otherwise identical option-free bond, a callable bond will most likely offer investors:', 'a higher yield, because the issuer may redeem it when rates fall', 'a lower yield, because the investor may sell it back when rates rise', 'the same yield, because the call price is set in advance', 'The issuer will call when it can refinance more cheaply, leaving investors to reinvest at lower rates. They are paid for that risk with a higher yield.',
  ['An investor’s right to sell the bond back describes a putable bond, which offers a lower yield.', 'A fixed call price does not remove the cost to the investor: the bond is likely to be called just when reinvestment rates are low.']],
['Bond structures', 'Interest rates rise sharply. The price of which bond is likely to fall least?', 'A floating-rate note that resets quarterly', 'A 10-year fixed-rate bullet bond', 'A 10-year zero-coupon bond', 'The floater’s coupon adjusts to the new rate at the next reset, so its price stays close to par. The zero-coupon bond, with all its cash flow at maturity, is the most sensitive.',
  ['Its coupons are fixed for ten years, so the price must fall until the bond offers the new, higher yield.', 'With no coupons, all of its value comes from one payment ten years away, which makes it the most sensitive of the three.']]],
st: [['Bond structures', [
'A putable bond gives the bondholder the right to sell the bond back to the issuer at a set price.',
'A sinking fund provision reduces credit risk by retiring part of the principal before maturity.',
'A Eurobond is issued outside the jurisdiction of the country in whose currency it is denominated.'], [
['A callable bond trades at a lower yield than an otherwise identical non-callable bond.', 'Investors require a higher yield to compensate for the issuer’s right to call.'],
['In a fully amortizing bond, the entire principal is repaid in one payment at maturity.', 'That is a bullet bond; a fully amortizing bond repays principal gradually through its payments.'],
['The conversion value of a convertible bond is its par value divided by the conversion ratio.', 'That is the conversion price. Conversion value is the conversion ratio times the share price.']]]],
gen: [
['Convertible bonds', (R) => {
  const ratio = R.int(10, 40), sp = R.int(20, 60), cv = ratio * sp, k = R.bool();
  return { q: `A convertible bond with a par value of $1,000 can be converted into ${ratio} common shares. The shares trade at $${sp}. The bond’s ${k ? 'conversion value' : 'conversion price'} is closest to:`,
    a: F.usd(k ? cv : 1000 / ratio), w: k ? [F.usd(1000 / ratio), F.usd(1000)] : [F.usd(cv), F.usd(sp)],
    e: [`Conversion value = conversion ratio × share price = ${ratio} × $${sp} = ${F.usd(cv)}.`, `Conversion price = par ÷ conversion ratio = 1,000 ÷ ${ratio} = ${F.usd(1000 / ratio)}.`, `The shares trade ${sp > 1000 / ratio ? 'above' : 'below'} the conversion price, so converting is ${sp > 1000 / ratio ? '' : 'not yet '}worth more than par.`] };
}]] },

/* 3 */
{ t: 'Fixed-Income Issuance and Trading',
gist: 'Bond markets are larger than equity markets and far less centralized. Most bonds trade through dealers, and how a bond is issued affects how easily it trades later.',
pts: [
'**Segments**: by issuer (government, corporate, structured), credit quality (investment grade is BBB−/Baa3 or better; below that is high yield), maturity, currency and geography.',
'**Indexes** hold thousands of bonds with frequent turnover, which makes them hard to replicate exactly.',
'**Primary market**: public offerings (underwritten, best efforts, auctions for government debt) and private placements. **Shelf registration** lets an issuer sell bonds in batches under one master prospectus.',
'**Secondary market**: mostly over-the-counter through dealers who quote bid and ask prices. A narrower spread means better liquidity.',
'The most recently issued government bonds, called **on-the-run**, are the most liquid and serve as benchmarks.'],
trap: ['Corporate bonds trade mainly through dealers, not on exchanges.', 'BBB− is investment grade; BB+ is high yield.'],
qs: [
['Bond markets', 'An issuer registers a single prospectus and then sells bonds in several separate offerings over the following two years. This method is best described as:', 'shelf registration', 'a private placement', 'a single-price auction', 'Shelf registration allows repeated issues under one master document, which saves time and cost. A private placement is sold to a small group of investors without public registration.',
  ['A private placement is sold directly to a small group of qualified investors, without a public offering.', 'A single-price auction is a way of pricing one issue, used mainly for government debt, not a way of registering several.']],
['Bond markets', 'The secondary market for most corporate bonds is best described as:', 'an over-the-counter market in which dealers quote bid and ask prices', 'a centralized exchange with a public limit order book', 'a periodic auction run by the issuer', 'Bonds are too numerous and varied for exchange trading to dominate. Dealers hold inventory and make markets, and the bid–ask spread reflects liquidity.',
  ['A central order book is how most shares trade. Bonds are too numerous and trade too rarely for one.', 'Auctions by the issuer belong to the primary market, where new debt is sold, not to trading in existing bonds.']]],
st: [['Bond markets', [
'A bond rated BBB− by Standard & Poor’s is considered investment grade.',
'On-the-run government bonds are generally more liquid than older issues of the same maturity.',
'In a private placement, bonds are sold to a limited group of qualified investors.'], [
['Bond indexes are easier to replicate than equity indexes because they contain fewer securities.', 'They contain many more securities, many of them illiquid, which makes replication harder.'],
['A wide bid–ask spread indicates a highly liquid bond.', 'Wide spreads indicate poor liquidity and higher trading costs.'],
['A bond rated BB+ is investment grade.', 'BB+ is the highest high-yield rating; investment grade ends at BBB−.']]]] },

/* 4 */
{ t: 'Fixed-Income Markets for Corporate Issuers',
gist: 'Companies and banks fund themselves at the short end with credit lines, commercial paper and repos, and at the long end with bonds whose terms depend on credit quality.',
pts: [
'**Bank lines**: uncommitted lines are cheap but can be withdrawn; committed lines and revolving credit facilities are more reliable and cost a fee.',
'**Commercial paper** is short-term unsecured debt of strong issuers. It is usually rolled over, which creates **rollover risk**; issuers keep backup credit lines.',
'**Repurchase agreement**: selling a security with an agreement to buy it back at a higher price, in effect a collateralized loan. The lender takes a **haircut** on the collateral.',
'The repo rate and haircut are lower when the collateral is of high quality and in demand, the term is short and the borrower is strong.',
'**Long-term debt**: investment-grade issuers borrow unsecured, at longer maturities and with few covenants. High-yield issuers face more covenants, shorter maturities and often secured or callable structures.'],
f: [['Repo loan', 'collateral value × (1 − haircut)'], ['Repurchase price', 'loan × (1 + repo rate × days ÷ 360)']],
trap: ['From the cash lender’s side the same trade is a reverse repo.', 'Commercial paper is unsecured, so only high-quality issuers can sell it.'],
qs: [
['Corporate funding', 'A company funds itself largely with 60-day commercial paper that it reissues at each maturity. The risk most specific to this funding strategy is:', 'rollover risk', 'reinvestment risk', 'extension risk', 'If investors refuse to buy new paper when the old paper matures, the company must find the cash elsewhere. That is why issuers back commercial paper with committed credit lines.',
  ['Reinvestment risk is an investor’s risk of reinvesting cash at lower rates. Here the company is the borrower.', 'Extension risk affects holders of mortgage-backed securities, whose cash flows arrive later when prepayments slow.']],
['Corporate funding', 'All else equal, a repo rate will most likely be lower when:', 'the collateral is a government bond in high demand', 'the term of the repo is longer', 'the collateral is of lower credit quality', 'High-quality, sought-after collateral reduces the lender’s risk, so the rate and the haircut fall. Longer terms and weaker collateral raise them.',
  ['A longer term usually carries a higher repo rate, as longer loans generally do.', 'Weaker collateral protects the lender less, so the lender asks for a higher rate.']]],
st: [['Corporate funding', [
'A repurchase agreement is economically a loan secured by the securities sold.',
'A committed credit line is a more reliable source of liquidity than an uncommitted line.',
'High-yield bond issues typically carry more restrictive covenants than investment-grade issues.'], [
['Commercial paper is typically secured by the issuer’s fixed assets.', 'Commercial paper is unsecured and issued by high-quality borrowers.'],
['A larger haircut means the borrower receives more cash for the same collateral.', 'A larger haircut means less cash is lent against the collateral.'],
['From the viewpoint of the party lending cash, the transaction is called a repo.', 'The cash lender’s side is a reverse repo; the borrower of cash does the repo.']]]],
gen: [
['Repurchase agreements', (R) => {
  const mv = R.int(5, 50), hc = R.pick([0.01, 0.02, 0.03, 0.05]), rate = R.step(0.02, 0.06, 0.0025), d = R.pick([7, 14, 30, 60, 90]), loan = mv * (1 - hc), rep = loan * (1 + rate * d / 360);
  return { q: `A dealer does a ${d}-day repo using bonds worth $${mv} million as collateral. The haircut is ${F.pct(hc, 0)} and the repo rate is ${F.pct(rate)}. The price at which the dealer repurchases the bonds is closest to:`,
    a: `$${F.n(rep, 4)} million`, w: [`$${F.n(mv * (1 + rate * d / 360), 4)} million`, `$${F.n(loan * (1 + rate), 4)} million`, `$${F.n(loan, 4)} million`],
    e: [`Cash lent = ${mv} × (1 − ${F.n(hc)}) = $${F.n(loan, 4)} million.`, `Interest = ${F.n(loan, 4)} × ${F.pct(rate)} × ${d} ÷ 360 = $${F.n(loan * rate * d / 360, 4)} million.`, `Repurchase price = $${F.n(rep, 4)} million. The haircut reduces the loan, and the rate applies only for ${d} days.`] };
}]] },

/* 5 */
{ t: 'Fixed-Income Markets for Government Issuers',
gist: 'Governments are the largest borrowers and their bonds set the benchmark for everything else. How they issue, and who stands behind the debt, differs between sovereigns and other public bodies.',
pts: [
'**Sovereign debt** is backed by the power to tax. Developed-market sovereigns borrow mainly in their own, stable currencies; emerging-market sovereigns often depend on foreign investors and foreign-currency borrowing.',
'**Auctions**: in a **single-price** auction every winning bidder pays the same cut-off price; in a **multiple-price** auction each pays the price it bid.',
'Bids may be competitive (stating a yield) or non-competitive (accepting the auction result). **Primary dealers** are obliged to take part.',
'**Non-sovereign** governments issue **general obligation** bonds, backed by taxing power, and **revenue** bonds, backed only by a project’s income.',
'**Quasi-government** agencies and **supranational** bodies such as the World Bank also issue, usually with strong ratings.'],
trap: ['Revenue bonds are riskier than general obligation bonds of the same issuer because only one income stream supports them.', 'A single-price auction tends to encourage more aggressive bidding and wider participation.'],
qs: [
['Government debt markets', 'In a government bond auction, all successful bidders pay the same price, set by the lowest accepted bid. This is best described as:', 'a single-price auction', 'a multiple-price auction', 'a private placement', 'One clearing price for all winners defines a single-price auction. In a multiple-price auction each winner pays what it bid.',
  ['In a multiple-price auction each successful bidder pays the price it bid, so bidders pay different prices.', 'A private placement is negotiated directly with a few investors and involves no public bidding.']],
['Government debt markets', 'A city issues bonds to build a toll bridge, to be repaid only from the tolls collected. These bonds are best described as:', 'revenue bonds', 'general obligation bonds', 'supranational bonds', 'Repayment depends on the income of a specific project, not on the city’s general taxing power, so they are revenue bonds.',
  ['General obligation bonds are backed by the issuer’s power to tax, not by the income of one project.', 'Supranational bonds are issued by multilateral bodies such as the World Bank, not by a city.']]],
st: [['Government debt markets', [
'General obligation bonds are supported by the taxing power of the issuing government.',
'A non-competitive bidder in a government auction accepts the yield determined by the auction.',
'Supranational issuers such as the World Bank are owned by several member governments.'], [
['In a multiple-price auction, all winning bidders pay the same price.', 'Each winning bidder pays the price it bid; a uniform price defines a single-price auction.'],
['Emerging-market governments rarely borrow in foreign currencies.', 'They often borrow in foreign currencies and rely on foreign investors, which adds risk.'],
['Revenue bonds are generally safer than general obligation bonds of the same issuer.', 'They depend on a single project’s income, so they carry more risk and usually higher yields.']]]] },

/* 6 */
{ t: 'Fixed-Income Bond Valuation: Prices and Yields',
gist: 'A bond’s price is the present value of its cash flows at the market discount rate. Everything about how prices respond to yields follows from that one sum.',
pts: [
'Price is at **par** when coupon rate = yield, at a **premium** when coupon rate > yield, at a **discount** when coupon rate < yield.',
'Price and yield move **inversely**, and the curve is **convex**: a fall in yield raises the price by more than an equal rise in yield lowers it.',
'For the same change in yield, a **lower coupon** or a **longer maturity** means a larger percentage price change.',
'With yield unchanged, the price is **pulled to par** as maturity approaches.',
'**Full price** = flat (quoted) price + accrued interest. Accrued interest = (days since last coupon ÷ days in the period) × coupon payment.',
'**Matrix pricing** estimates the yield of an illiquid bond by interpolating between the yields of similar traded bonds.'],
f: [['Bond price', 'PV = Σ PMT ÷ (1 + r)^{t} + FV ÷ (1 + r)^{N}'],
['Accrued interest', '(t ÷ T) × PMT'],
['Full price', 'flat price + accrued interest']],
ex: ['A bond pays a 6% coupon semiannually and is quoted at 98.50. Settlement is 60 days into a 180-day coupon period. What does the buyer pay per 100 of par?',
'Each coupon payment is 6 ÷ 2 = 3.00.',
'Accrued interest = 60 ÷ 180 × 3.00 = 1.00.',
'Full price = 98.50 + 1.00 = 99.50.',
'The seller has earned one third of the next coupon, so the buyer compensates the seller for it.'],
trap: ['With semiannual coupons, halve the coupon, halve the yield and double the number of periods.', 'Yield to maturity is the realized return only if the bond is held to maturity, does not default and coupons are reinvested at that same yield.'],
qs: [
['Price–yield relationships', 'Two bonds have the same maturity and the same yield to maturity. Bond X has a 2% coupon and Bond Y an 8% coupon. If yields rise by 1 percentage point, the percentage price decline will most likely be:', 'larger for Bond X', 'larger for Bond Y', 'the same for both bonds', 'A lower coupon puts more of the bond’s value in the distant principal payment, which makes the price more sensitive to the discount rate.',
  ['The higher coupon returns more of the value early, which shortens duration and makes Bond Y less sensitive.', 'Equal maturity and yield do not mean equal sensitivity, because the coupon also affects duration.']],
['Price–yield relationships', 'A bond’s yield falls by 50 basis points and then rises by 50 basis points from the original level. Compared with the price fall in the second case, the price rise in the first case is most likely:', 'larger', 'smaller', 'the same size', 'The price–yield curve is convex, so price gains from falling yields exceed price losses from equal rises in yield.',
  ['A smaller rise would mean negative convexity, which an option-free bond does not have.', 'Equal moves would mean the price-yield relationship is a straight line. It is curved.']]],
st: [['Price–yield relationships', [
'A bond trades at a discount when its coupon rate is below the market discount rate.',
'If its yield does not change, a premium bond’s price falls toward par as maturity approaches.',
'The full price of a bond is the flat price plus accrued interest.'], [
['When market yields rise, the prices of fixed-rate bonds rise.', 'Prices move inversely to yields: higher yields mean lower prices.'],
['A higher-coupon bond is more sensitive to yield changes than a lower-coupon bond of the same maturity.', 'The lower-coupon bond is more sensitive.'],
['Matrix pricing values a bond from its own recent trade prices.', 'It is used when the bond does not trade, by interpolating yields of comparable bonds.']]]],
gen: [
['Bond price from yield', (R) => {
  const n = R.int(2, 10), c = R.step(2, 8, 0.5), y = R.step(2, 9, 0.5);
  if (c === y) return null;
  const p = M.bond(c / 2, y / 200, 2 * n);
  return { q: `A ${n}-year bond pays a ${P(c, 1)} coupon semiannually on par of 100. Its yield to maturity is ${P(y, 1)}, quoted on a semiannual bond basis. The price is closest to:`,
    a: F.n(p), w: [F.n(M.bond(c, y / 100, n)), F.n(M.bond(c / 2, y / 100, 2 * n)), F.n(M.bond(c, y / 200, n))],
    e: [`Work in half-years: N = ${2 * n}, payment = ${F.n(c / 2)}, rate per period = ${P(y / 2)}.`, `Price = PV of ${2 * n} payments of ${F.n(c / 2)} plus PV of 100 = ${F.n(p)}.`, `Calculator: N = ${2 * n}, I/Y = ${F.n(y / 2)}, PMT = ${F.n(c / 2)}, FV = 100, CPT PV. The bond trades at a ${c > y ? 'premium' : 'discount'} because its coupon is ${c > y ? 'above' : 'below'} its yield.`] };
}],
['Accrued interest and full price', (R) => {
  const c = R.step(3, 8, 0.5), flat = R.step(92, 108, 0.25), d = R.int(2, 16) * 10, ai = c / 2 * d / 180;
  return { q: `A bond with a ${P(c, 1)} coupon paid semiannually is quoted at a flat price of ${F.n(flat)} per 100 of par. Settlement falls ${d} days into the 180-day coupon period. The full price is closest to:`,
    a: F.n(flat + ai, 3), w: [F.n(flat - ai, 3), F.n(flat + c * d / 180, 3), F.n(flat, 3)],
    e: [`Coupon payment = ${F.n(c, 1)} ÷ 2 = ${F.n(c / 2)}.`, `Accrued interest = ${d} ÷ 180 × ${F.n(c / 2)} = ${F.n(ai, 3)}.`, `Full price = ${F.n(flat)} + ${F.n(ai, 3)} = ${F.n(flat + ai, 3)}. The buyer pays the seller for the interest earned so far.`] };
}],
['Matrix pricing', (R) => {
  const y2 = R.step(3, 6, 0.1), y5 = +(y2 + R.step(0.6, 1.5, 0.3)).toFixed(2), t = R.pick([3, 4]), est = y2 + (t - 2) / 3 * (y5 - y2);
  return { q: `An analyst needs a yield for an illiquid ${t}-year bond. Comparable bonds of similar credit quality yield ${P(y2)} at 2 years and ${P(y5)} at 5 years. Using linear interpolation, the estimated yield is closest to:`,
    a: P(est), w: [P((y2 + y5) / 2), P(y2 + (5 - t) / 3 * (y5 - y2))],
    e: [`The yield rises ${P(y5 - y2)} over the 3 years between the two comparable bonds, or ${P((y5 - y2) / 3, 3)} a year.`, `The ${t}-year point is ${t - 2} year${t - 2 > 1 ? 's' : ''} beyond the 2-year bond: ${P(y2)} + ${t - 2} × ${P((y5 - y2) / 3, 3)} = ${P(est)}.`, 'A simple average would place the bond at 3.5 years.'] };
}]] },

/* 7 */
{ t: 'Yield and Yield Spread Measures for Fixed-Rate Bonds',
gist: 'A yield is only meaningful with its conventions attached, and a spread only with its benchmark. Convert before you compare.',
pts: [
'**Periodicity**: a yield quoted with m periods a year converts to another periodicity by keeping the effective annual rate the same. More frequent compounding means a lower quoted rate.',
'**Current yield** ignores price changes; **yield to call** assumes redemption on a call date; **yield to worst** is the lowest of the yields to each call date and to maturity.',
'**G-spread**: yield minus the government yield of the same maturity. **I-spread**: yield minus the swap rate.',
'**Z-spread**: the constant spread added to every point on the government spot curve that prices the bond.',
'**Option-adjusted spread** = Z-spread − option value in basis points. For a callable bond it is below the Z-spread, because part of the Z-spread only pays for the call option.'],
f: [['Periodicity conversion', '(1 + APR_{m} ÷ m)^{m} = (1 + APR_{n} ÷ n)^{n}'],
['G-spread', 'bond yield − government benchmark yield'],
['Option-adjusted spread', 'Z-spread − option value (bps)']],
trap: ['A semiannual-basis yield of 6% is an effective annual yield of 6.09%, not 6%.', 'For a callable bond, compare OAS, not Z-spread, with option-free bonds.'],
qs: [
['Yield and spread concepts', 'A callable corporate bond has a Z-spread of 190 basis points. Its option-adjusted spread is most likely:', 'less than 190 basis points', 'more than 190 basis points', 'equal to 190 basis points', 'Part of the Z-spread compensates the investor for having sold a call option to the issuer. Removing the option’s value leaves a smaller spread for credit and liquidity risk.',
  ['The option-adjusted spread exceeds the Z-spread for a putable bond, where the investor holds the option.', 'The two are equal only for a bond with no embedded option.']],
['Yield and spread concepts', 'For a callable bond trading at a premium, yield to worst is best described as:', 'the lowest of the yield to maturity and the yields to each call date', 'the yield assuming the issuer defaults at the next coupon date', 'the highest yield the investor could earn if rates rise', 'Yield to worst is the most conservative yield assuming no default: the lowest outcome among all the dates on which the bond could be redeemed.',
  ['Yield to worst assumes every promised payment is made. It concerns when the bond is redeemed, not default.', 'It is the lowest of the possible yields, a cautious figure, not the highest.']]],
st: [['Yield and spread concepts', [
'The G-spread is the difference between a bond’s yield and the yield on a government bond of the same maturity.',
'Converting a yield from semiannual to quarterly compounding gives a lower quoted annual rate.',
'The Z-spread is a constant spread added to each government spot rate to match the bond’s price.'], [
['The option-adjusted spread of a callable bond is greater than its Z-spread.', 'The value of the call option is subtracted from the Z-spread, so OAS is smaller.'],
['The I-spread measures a bond’s yield against the government bond curve.', 'The I-spread uses the swap rate as its benchmark; the G-spread uses government yields.'],
['A yield of 5% compounded semiannually has an effective annual yield of exactly 5%.', 'The effective annual yield is (1.025)² − 1 = 5.06%.']]]],
gen: [
['Yield conversions', (R) => {
  const y = R.step(3, 9, 0.25) / 100, to = R.pick([[1, 'an annual basis'], [4, 'a quarterly basis'], [12, 'a monthly basis']]), ear = pw(1 + y / 2, 2), conv = to[0] * (pw(ear, 1 / to[0]) - 1);
  return { q: `A bond’s yield to maturity is ${F.pct(y)} on a semiannual bond basis. The equivalent yield quoted on ${to[1]} is closest to:`,
    a: F.pct(conv, 3), w: [F.pct(y, 3), F.pct(2 * y - conv, 3)],
    e: [`Effective annual growth factor = (1 + ${F.n(y, 4)} ÷ 2)^{2} = ${F.n(ear, 6)}.`, `Solve (1 + APR ÷ ${to[0]})^{${to[0]}} = ${F.n(ear, 6)}: APR = ${to[0]} × (${F.n(ear, 6)}^{1/${to[0]}} − 1) = ${F.pct(conv, 3)}.`, `${to[0] > 2 ? 'More' : 'Less'} frequent compounding needs a ${to[0] > 2 ? 'lower' : 'higher'} quoted rate to deliver the same effective yield.`] };
}],
['Yield spreads', (R) => {
  const g = R.step(2, 5, 0.05), s = R.int(12, 50) * 5, sw = R.int(2, 8) * 5, y = g + s / 100;
  return { q: `A corporate bond yields ${P(y)}. The government benchmark of the same maturity yields ${P(g)} and the swap rate for that maturity is ${P(g + sw / 100)}. The bond’s G-spread and I-spread are closest to:`,
    a: `G-spread ${s} bps, I-spread ${s - sw} bps`, w: [`G-spread ${s - sw} bps, I-spread ${s} bps`, `G-spread ${s} bps, I-spread ${s + sw} bps`],
    e: [`G-spread = ${P(y)} − ${P(g)} = ${s} basis points.`, `I-spread = ${P(y)} − ${P(g + sw / 100)} = ${s - sw} basis points.`, 'Swap rates normally sit above government yields, so the I-spread is the smaller of the two.'] };
}],
['Yield spreads', (R) => {
  const z = R.int(20, 60) * 5, opt = R.int(4, 16) * 5;
  return { q: `A callable bond has a Z-spread of ${z} basis points. The embedded call option is worth ${opt} basis points a year. The option-adjusted spread is closest to:`,
    a: `${z - opt} bps`, w: [`${z + opt} bps`, `${z} bps`],
    e: ['OAS = Z-spread − option value.', `= ${z} − ${opt} = ${z - opt} basis points.`, 'The investor has sold the call to the issuer, so part of the Z-spread is payment for the option and is removed.'] };
}]] },

/* 8 */
{ t: 'Yield and Yield Spread Measures for Floating-Rate Instruments',
gist: 'Floaters and money market instruments have quoting conventions of their own. A floater’s price depends on whether its fixed margin still matches what the market requires.',
pts: [
'A **floating-rate note** pays a market reference rate plus a **quoted margin** fixed at issue. The **discount margin** is the spread the market currently requires.',
'At a reset date the note trades at par if quoted margin = discount margin, at a discount if the quoted margin is lower, and at a premium if it is higher.',
'**Discount-rate basis** (Treasury bills, commercial paper): PV = FV × (1 − days ÷ year × discount rate). The rate is stated on face value and understates the investor’s return.',
'**Add-on basis** (deposits, repos): PV = FV ÷ (1 + days ÷ year × add-on rate).',
'To compare instruments, convert each to a **bond equivalent yield**: an add-on rate on a 365-day basis.'],
f: [['Price from a discount rate', 'PV = FV × (1 − days ÷ 360 × DR)'],
['Price from an add-on rate', 'PV = FV ÷ (1 + days ÷ year × AOR)'],
['Bond equivalent yield', '(365 ÷ days) × (FV − PV) ÷ PV']],
trap: ['A discount rate divides the interest by face value, so it is always below the equivalent add-on yield.', 'A floater’s credit deterioration shows up as a discount margin above its quoted margin and a price below par.'],
qs: [
['Floating-rate and money market concepts', 'A floating-rate note has a quoted margin of 80 basis points. Because the issuer’s credit quality has weakened, investors now require a margin of 130 basis points. At the next reset date the note will most likely trade:', 'at a discount to par', 'at a premium to par', 'at par', 'The coupon pays less than the market requires for this credit risk, so the price must fall below par to compensate the buyer.',
  ['A premium needs a quoted margin above the required margin. This note pays 50 basis points less than investors require.', 'The note returns to par at a reset only when the quoted margin equals the required margin.']],
['Floating-rate and money market concepts', 'A 90-day Treasury bill is quoted at a discount rate of 4.00%. Its bond equivalent yield is most likely:', 'higher than 4.00%', 'lower than 4.00%', 'equal to 4.00%', 'The discount rate relates the interest to face value and uses a 360-day year. Restating it on the lower purchase price and a 365-day year gives a higher figure.',
  ['The discount rate understates the return: it divides the discount by face value instead of the smaller amount invested, and uses a 360-day year.', 'The two would match only if they used the same base amount and day count, and they do not.']]],
st: [['Floating-rate and money market concepts', [
'A floating-rate note trades at par on a reset date when its quoted margin equals its discount margin.',
'An add-on rate expresses interest as a percentage of the amount invested.',
'Converting money market rates to a bond equivalent yield allows instruments with different conventions to be compared.'], [
['A discount rate overstates the return an investor earns on a Treasury bill.', 'It understates the return, because it divides the interest by face value instead of by the price paid.'],
['If a floater’s quoted margin is above its discount margin, it trades at a discount.', 'A coupon above the required level makes the note worth more than par.'],
['The discount margin of a floating-rate note is fixed when the note is issued.', 'The quoted margin is fixed at issue; the discount margin changes with the market’s view of the issuer.']]]],
gen: [
['Money market yields', (R) => {
  const d = R.pick([30, 60, 90, 120, 180]), dr = R.step(2, 6, 0.25) / 100, pv = 100 * (1 - d / 360 * dr), bey = 365 / d * (100 - pv) / pv, k = R.bool();
  return { q: `A ${d}-day Treasury bill with a face value of 100 is quoted at a discount rate of ${F.pct(dr)} on a 360-day basis. Its ${k ? 'price' : 'bond equivalent yield'} is closest to:`,
    a: k ? F.n(pv, 3) : F.pct(bey, 3), w: k ? [F.n(100 / (1 + d / 360 * dr), 3), F.n(100 * (1 - dr), 3)] : [F.pct(dr, 3), F.pct(360 / d * (100 - pv) / pv, 3)],
    e: [`Price = 100 × (1 − ${d} ÷ 360 × ${F.n(dr, 4)}) = ${F.n(pv, 3)}.`, `Bond equivalent yield = (365 ÷ ${d}) × (100 − ${F.n(pv, 3)}) ÷ ${F.n(pv, 3)} = ${F.pct(bey, 3)}.`, 'The yield is above the discount rate because it is measured on the price paid and on a 365-day year.'] };
}],
['Money market yields', (R) => {
  const d = R.pick([30, 60, 90, 180]), r = R.step(2, 6, 0.25) / 100, amt = R.int(1, 20), fv = amt * (1 + d / 365 * r);
  return { q: `A bank certificate of deposit for $${amt} million has a term of ${d} days and an add-on rate of ${F.pct(r)} on a 365-day basis. The amount paid at maturity is closest to:`,
    a: `$${F.n(fv, 4)} million`, w: [`$${F.n(amt * (1 + r), 4)} million`, `$${F.n(amt * (1 - d / 365 * r), 4)} million`],
    e: ['With an add-on rate, interest is added to the amount invested.', `Redemption = ${amt} × (1 + ${d} ÷ 365 × ${F.n(r, 4)}) = $${F.n(fv, 4)} million.`, 'Applying the full annual rate ignores that the deposit runs for only part of the year.'] };
}]] },

/* 9 */
{ t: 'The Term Structure of Interest Rates: Spot, Par, and Forward Curves',
gist: 'One yield per bond hides the fact that each cash flow should be discounted at the rate for its own date. Spot, par and forward curves are three views of the same information.',
pts: [
'**Spot rates** are yields on zero-coupon bonds, one for each maturity. Discounting each cash flow at its own spot rate gives the no-arbitrage price.',
'A **par rate** is the coupon rate that makes a bond of that maturity price at par, given the spot curve.',
'A **forward rate** is the rate for a future period implied by today’s spot rates. “2y1y” is the one-year rate two years from now.',
'Link: (1 + z_{A})^{A} × (1 + F_{A,B−A})^{B−A} = (1 + z_{B})^{B}.',
'With an **upward-sloping** spot curve, par rates lie below spot rates and forward rates lie above them. A downward slope reverses the order.'],
f: [['Price from spot rates', 'PV = PMT ÷ (1 + z_{1}) + PMT ÷ (1 + z_{2})^{2} + … + (PMT + FV) ÷ (1 + z_{N})^{N}'],
['Forward rate', '(1 + z_{A})^{A}(1 + F_{A,B−A})^{B−A} = (1 + z_{B})^{B}'],
['Two-year par rate', '(1 − d_{2}) ÷ (d_{1} + d_{2}), where d_{t} = 1 ÷ (1 + z_{t})^{t}']],
ex: ['Spot rates are 2% for one year, 3% for two and 4% for three. Price a 3-year 5% annual-pay bond and find the 2y1y forward rate.',
'Year 1: 5 ÷ 1.02 = 4.902.',
'Year 2: 5 ÷ 1.03^{2} = 4.713.',
'Year 3: 105 ÷ 1.04^{3} = 93.345.',
'Price = 4.902 + 4.713 + 93.345 = 102.960.',
'2y1y forward: 1.04^{3} ÷ 1.03^{2} − 1 = 6.03%, above the 4% spot rate because the curve slopes up.'],
trap: ['A forward rate is not the average of two spot rates; with a rising curve it is above both.', 'A coupon bond’s yield to maturity is a blend of spot rates, pulled toward the rate for its final cash flow.'],
qs: [
['Curve relationships', 'The spot curve is upward sloping. For any given maturity, the most likely ordering of rates is:', 'par rate < spot rate < forward rate', 'forward rate < spot rate < par rate', 'spot rate < par rate < forward rate', 'A par bond’s earlier coupons are discounted at lower spot rates, pulling its yield below the final spot rate. Forward rates must exceed spot rates for the average to rise with maturity.',
  ['That ordering holds when the spot curve slopes downward.', 'The par rate blends the spot rates for every payment date. On a rising curve the earlier, lower rates pull it below the spot rate for that maturity.']],
['Curve relationships', 'A forward rate quoted as “3y2y” refers to:', 'the two-year rate beginning three years from now', 'the three-year rate beginning two years from now', 'the average of the two-year and three-year spot rates', 'The first number is when the loan starts and the second is its length: a two-year rate, three years forward.',
  ['That rate would be written 2y3y. The first number is when the period starts and the second is its length.', 'A forward rate is implied by two spot rates, here the three-year and the five-year. It is not an average of them.']]],
st: [['Curve relationships', [
'A spot rate is the yield on a zero-coupon bond of a given maturity.',
'Pricing a bond with spot rates discounts each cash flow at the rate for its own maturity.',
'A par rate is the coupon rate at which a bond would trade at par given the current spot curve.'], [
['When the spot curve slopes upward, forward rates lie below spot rates.', 'Forward rates lie above spot rates when the curve slopes upward.'],
['A 2y1y forward rate is the two-year rate starting one year from now.', 'It is the one-year rate starting two years from now.'],
['Discounting all of a bond’s cash flows at the longest spot rate always gives the no-arbitrage price.', 'Each cash flow must be discounted at the spot rate for its own date.']]]],
gen: [
['Pricing with spot rates', (R) => {
  const c = R.step(2, 7, 0.5), z1 = R.step(1, 4, 0.25), z2 = z1 + R.step(0.5, 1.25, 0.25), z3 = z2 + R.step(0.5, 1.25, 0.25);
  const a = c / (1 + z1 / 100), b = c / pw(1 + z2 / 100, 2), d = (100 + c) / pw(1 + z3 / 100, 3);
  return { q: `Spot rates are ${P(z1)} for one year, ${P(z2)} for two years and ${P(z3)} for three years. A 3-year bond pays a ${P(c, 1)} annual coupon on par of 100. Its no-arbitrage price is closest to:`,
    a: F.n(a + b + d), w: [F.n(M.bond(c, z1 / 100, 3)), F.n(M.bond(c, z3 / 100, 3))],
    e: [`Year 1: ${F.n(c, 1)} ÷ ${F.n(1 + z1 / 100, 4)} = ${F.n(a, 3)}.`, `Year 2: ${F.n(c, 1)} ÷ ${F.n(1 + z2 / 100, 4)}^{2} = ${F.n(b, 3)}.`, `Year 3: ${F.n(100 + c, 1)} ÷ ${F.n(1 + z3 / 100, 4)}^{3} = ${F.n(d, 3)}.`, `Price = ${F.n(a, 3)} + ${F.n(b, 3)} + ${F.n(d, 3)} = ${F.n(a + b + d)}. Using a single spot rate for every cash flow misprices the bond.`] };
}],
['Forward rates', (R) => {
  const A = R.pick([1, 2, 3]), B = A + R.pick([1, 2]), za = R.step(1.5, 4, 0.25), zb = +(za + R.pick([-0.5, -0.25, 0.25, 0.5, 0.75, 1, 1.25])).toFixed(2);
  const f = (pw(pw(1 + zb / 100, B) / pw(1 + za / 100, A), 1 / (B - A)) - 1) * 100;
  return { q: `The ${A}-year spot rate is ${P(za)} and the ${B}-year spot rate is ${P(zb)}. The implied forward rate “${A}y${B - A}y” is closest to:`,
    a: P(f), w: [P((za + zb) / 2), P(zb), P(za)],
    e: [`(1 + z_{${A}})^{${A}} × (1 + F)^{${B - A}} = (1 + z_{${B}})^{${B}}.`, `(1 + F)^{${B - A}} = ${F.n(1 + zb / 100, 4)}^{${B}} ÷ ${F.n(1 + za / 100, 4)}^{${A}} = ${F.n(pw(1 + zb / 100, B) / pw(1 + za / 100, A), 5)}.`, `F = ${P(f)}. It is ${zb > za ? 'above' : 'below'} both spot rates because the curve slopes ${zb > za ? 'upward' : 'downward'}.`] };
}],
['Par rates', (R) => {
  const z1 = R.step(1, 3, 0.25), z2 = z1 + R.step(1.5, 3, 0.25), d1 = 1 / (1 + z1 / 100), d2 = 1 / pw(1 + z2 / 100, 2), par = (1 - d2) / (d1 + d2) * 100;
  return { q: `The one-year spot rate is ${P(z1)} and the two-year spot rate is ${P(z2)}. The two-year par rate, for an annual-pay bond, is closest to:`,
    a: P(par, 3), w: [P(z2, 3), P((z1 + z2) / 2, 3)],
    e: [`Discount factors: d_{1} = 1 ÷ ${F.n(1 + z1 / 100, 4)} = ${F.n(d1, 5)}; d_{2} = 1 ÷ ${F.n(1 + z2 / 100, 4)}^{2} = ${F.n(d2, 5)}.`, `A par bond satisfies 100 = C × d_{1} + (100 + C) × d_{2}, so C = 100 × (1 − d_{2}) ÷ (d_{1} + d_{2}) = ${P(par, 3)}.`, 'With a rising curve the par rate sits slightly below the two-year spot rate, because the first coupon is discounted at the lower one-year rate.'] };
}]] },

/* 10 */
{ t: 'Interest Rate Risk and Return',
gist: 'A bond investor earns coupons, interest on reinvested coupons and a gain or loss on price. A change in rates pushes the last two in opposite directions, and the holding period decides which one wins.',
pts: [
'**Three sources of return**: coupon and principal payments, reinvestment of coupons, and any capital gain or loss if the bond is sold before maturity.',
'If rates **rise**, reinvestment income goes up but the sale price goes down. If rates **fall**, the reverse.',
'A short holding period is dominated by **price risk**; a long one by **reinvestment risk**.',
'The two offset when the holding period equals the bond’s **Macaulay duration**.',
'**Duration gap** = Macaulay duration − investment horizon. A positive gap means exposure to rising rates; a negative gap means exposure to falling rates.',
'A capital gain or loss is measured against the bond’s **carrying value** on its constant-yield path, not against the purchase price.'],
f: [['Horizon yield', '(total future value ÷ purchase price)^{1/years} − 1'], ['Duration gap', 'Macaulay duration − investment horizon']],
trap: ['A buy-and-hold investor in a coupon bond still faces reinvestment risk.', 'Selling a discount bond above its purchase price is not necessarily a capital gain: compare with the carrying value.'],
qs: [
['Return and risk concepts', 'An investor with a 10-year horizon buys a bond with a Macaulay duration of 6 years. Her main interest rate exposure is to:', 'falling rates, because coupons would be reinvested at lower rates', 'rising rates, because the bond would have to be sold at a lower price', 'neither, because the bond matures before her horizon', 'With a horizon longer than the duration, reinvestment risk outweighs price risk. A fall in rates lowers the income earned on reinvested cash flows by more than any price effect helps.',
  ['Price risk dominates when the horizon is shorter than the Macaulay duration. Here it is longer.', 'The two effects cancel only when the horizon equals the Macaulay duration. With a longer horizon, reinvestment risk remains.']],
['Return and risk concepts', 'An investor buys a 10-year bond and sells it two years later. Interest rates rose right after the purchase and stayed there. Compared with the yield to maturity at purchase, her realized return is most likely:', 'lower, because the loss on price outweighs the extra reinvestment income', 'higher, because coupons were reinvested at higher rates', 'the same, because yield to maturity is locked in at purchase', 'Her two-year horizon is far shorter than the bond’s duration, so there is little time for higher reinvestment income to build up and the price loss dominates.',
  ['Two years is well short of the bond’s duration, so the extra interest earned on coupons is too small to offset the lower sale price.', 'Yield to maturity is earned only if the bond is held to maturity and coupons are reinvested at that same yield.']]],
st: [['Return and risk concepts', [
'Reinvestment risk matters more to an investor with a long holding period than to one with a short holding period.',
'An investor whose horizon equals the bond’s Macaulay duration is largely protected against a single parallel shift in rates.',
'A positive duration gap exposes the investor to rising interest rates.'], [
['An investor who holds a coupon bond to maturity faces no interest rate risk of any kind.', 'The coupons must still be reinvested at uncertain future rates.'],
['When interest rates rise, both reinvestment income and the bond’s market price increase.', 'Reinvestment income rises but the market price falls.'],
['A capital gain is measured relative to the bond’s original purchase price.', 'It is measured against the carrying value on the constant-yield price path at the date of sale.']]]],
gen: [
['Horizon yield', (R) => {
  const c = R.step(3, 8, 0.5), n = R.pick([3, 4, 5]), ri = c + R.pick([-2, -1.5, -1, 1, 1.5, 2]);
  let fv = 100; for (let t = 1; t <= n; t++) fv += c * pw(1 + ri / 100, n - t);
  const real = (pw(fv / 100, 1 / n) - 1) * 100;
  return { q: `An investor buys a ${n}-year, ${P(c, 1)} annual-pay bond at par and holds it to maturity. Right after the purchase, market rates move so that every coupon is reinvested at ${P(ri, 1)}. Her realized annual return is closest to:`,
    a: P(real), w: [P(c), P(ri), P((fv - 100) / n)],
    e: [`Future value of the ${n} coupons reinvested at ${P(ri, 1)}, plus the 100 of principal = ${F.n(fv, 3)}.`, `Realized return = (${F.n(fv, 3)} ÷ 100)^{1/${n}} − 1 = ${P(real)}.`, `It is ${ri < c ? 'below' : 'above'} the ${P(c, 1)} yield at purchase because coupons were reinvested at a ${ri < c ? 'lower' : 'higher'} rate. Holding to maturity removes price risk, not reinvestment risk.`] };
}],
['Duration gap', (R) => {
  const md = R.step(4, 12, 0.5), h = R.pick([2, 3, 5, 7, 10, 13]);
  if (Math.abs(md - h) < 1) return null;
  const pos = md > h;
  return { q: `A bond has a Macaulay duration of ${F.n(md, 1)} years. An investor plans to hold it for ${h} years. The duration gap and the investor’s main exposure are:`,
    a: `${F.n(md - h, 1)} years; ${pos ? 'rising' : 'falling'} interest rates`, w: [`${F.n(md - h, 1)} years; ${pos ? 'falling' : 'rising'} interest rates`, `${F.n(h - md, 1)} years; ${pos ? 'rising' : 'falling'} interest rates`],
    e: [`Duration gap = Macaulay duration − horizon = ${F.n(md, 1)} − ${h} = ${F.n(md - h, 1)} years.`, pos ? 'A positive gap means the bond will be sold well before price and reinvestment effects offset, so price risk dominates.' : 'A negative gap means the horizon is long enough for reinvestment risk to dominate.', `The investor is hurt most by ${pos ? 'rising' : 'falling'} rates.`] };
}]] },

/* 11 */
{ t: 'Yield-Based Bond Duration Measures and Properties',
gist: 'Duration turns “how sensitive is this bond?” into one number: roughly the percentage price change for a one-percentage-point change in yield.',
pts: [
'**Macaulay duration** is the present-value-weighted average time until the cash flows are received.',
'**Modified duration** = Macaulay duration ÷ (1 + yield per period). Estimated %Δprice ≈ −modified duration × Δyield.',
'**Approximate modified duration** = (PV_{−} − PV_{+}) ÷ (2 × Δyield × PV_{0}).',
'**Money duration** = modified duration × full price of the position. **Price value of a basis point** is the change in price for a 1 bp move.',
'Duration is **higher** for longer maturity, lower coupon and lower yield.',
'A zero-coupon bond’s Macaulay duration equals its maturity. A floating-rate note’s duration is about the time to its next reset.'],
f: [['Modified duration', 'ModDur = MacDur ÷ (1 + r)'],
['Price change', '%ΔPV ≈ −AnnModDur × ΔYield'],
['Approximate modified duration', '(PV_{−} − PV_{+}) ÷ (2 × ΔYield × PV_{0})'],
['Money duration', 'AnnModDur × PV^{Full}']],
ex: ['Find the Macaulay and modified duration of a 3-year, 5% annual-pay bond yielding 5%.',
'At a 5% yield the bond is priced at par, 100.',
'Present values of the cash flows: 5 ÷ 1.05 = 4.762; 5 ÷ 1.05^{2} = 4.535; 105 ÷ 1.05^{3} = 90.703.',
'Weight each time by its share of the price: (1 × 4.762 + 2 × 4.535 + 3 × 90.703) ÷ 100 = 2.859 years.',
'Modified duration = 2.859 ÷ 1.05 = 2.723.',
'A 1-point rise in yield lowers the price by about 2.72%.'],
trap: ['The sign is negative: yields up, price down.', 'Duration is a straight-line estimate. For large yield changes add the convexity adjustment.'],
qs: [
['Duration properties', 'Which bond has the highest modified duration, assuming the same yield to maturity?', 'A 20-year zero-coupon bond', 'A 20-year bond with a 6% coupon', 'A 10-year bond with a 6% coupon', 'Longer maturity and lower coupon both raise duration. A zero-coupon bond receives all its cash at maturity, so its Macaulay duration equals its full 20-year term.',
  ['Its coupons return part of the value early, which brings duration below that of the 20-year zero.', 'It has both a shorter maturity and coupons, giving it the lowest duration of the three.']],
['Duration properties', 'A floating-rate note resets its coupon every three months. Its duration is closest to:', 'the time remaining until the next reset date', 'its time to maturity', 'zero at all times', 'After each reset the note is priced near par whatever the level of rates, so it carries rate risk only until the next reset.',
  ['Duration equal to the time to maturity describes a zero-coupon bond. A floater’s coupon adjusts, so its price returns close to par at each reset.', 'Between resets the next coupon is already fixed, so the price still reacts a little to rate changes.']]],
st: [['Duration properties', [
'Macaulay duration is the weighted average time to receipt of a bond’s cash flows, using present values as weights.',
'All else equal, a lower coupon rate results in a higher duration.',
'Money duration measures the change in the value of a position, in currency units, for a change in yield.'], [
['A bond with a higher yield to maturity has a higher duration, all else equal.', 'A higher yield lowers the weight of distant cash flows, so duration is lower.'],
['The Macaulay duration of a zero-coupon bond is less than its maturity.', 'With a single payment at maturity, its Macaulay duration equals its maturity.'],
['Modified duration is Macaulay duration multiplied by one plus the periodic yield.', 'Macaulay duration is divided by one plus the periodic yield.']]]],
gen: [
['Macaulay and modified duration', (R) => {
  const c = R.int(2, 8), y = R.int(2, 8), cf = [c, c, 100 + c], pv = cf.map((x, i) => x / pw(1 + y / 100, i + 1)), p = M.sum(pv), mac = M.sum(pv.map((x, i) => (i + 1) * x)) / p, mod = mac / (1 + y / 100), k = R.bool();
  return { q: `A 3-year bond pays a ${c}% annual coupon and has a yield to maturity of ${y}%. Its ${k ? 'Macaulay' : 'modified'} duration is closest to:`,
    a: F.n(k ? mac : mod, 3), w: [F.n(k ? mod : mac, 3), '3.000', F.n(mac * (1 + y / 100), 3)],
    e: [`Present values of the cash flows: ${pv.map(x => F.n(x, 3)).join(', ')}; price = ${F.n(p, 3)}.`, `Macaulay duration = (1 × ${F.n(pv[0], 3)} + 2 × ${F.n(pv[1], 3)} + 3 × ${F.n(pv[2], 3)}) ÷ ${F.n(p, 3)} = ${F.n(mac, 3)} years.`, `Modified duration = ${F.n(mac, 3)} ÷ ${F.n(1 + y / 100)} = ${F.n(mod, 3)}.`] };
}],
['Duration and price change', (R) => {
  const md = R.step(3, 12, 0.25), dy = R.pick([-100, -75, -50, -25, 25, 50, 75, 100]), chg = -md * dy / 100;
  return { q: `A bond has an annual modified duration of ${F.n(md)}. If its yield to maturity ${dy > 0 ? 'rises' : 'falls'} by ${Math.abs(dy)} basis points, the estimated percentage change in its price is closest to:`,
    a: P(chg), w: [P(-chg), P(chg / 100)],
    e: ['%Δprice ≈ −modified duration × change in yield.', `= −${F.n(md)} × (${F.n(dy / 100)}%) = ${P(chg)}.`, `Yields ${dy > 0 ? 'rose, so the price falls' : 'fell, so the price rises'}.`] };
}],
['Approximate duration', (R) => {
  const p0 = R.step(95, 105, 0.25), dur = R.step(3, 9, 0.25), cx = R.int(4, 18) * 5, up = +(p0 * (1 - dur * 0.001 + 0.5 * cx * 1e-6)).toFixed(3), dn = +(p0 * (1 + dur * 0.001 + 0.5 * cx * 1e-6)).toFixed(3), ap = (dn - up) / (2 * 0.001 * p0);
  return { q: `A bond is priced at ${F.n(p0, 3)}. If its yield falls by 10 basis points the price rises to ${F.n(dn, 3)}; if its yield rises by 10 basis points the price falls to ${F.n(up, 3)}. The bond’s approximate modified duration is closest to:`,
    a: F.n(ap), w: [F.n(ap * 2), F.n(ap / 2), F.n(ap / 10)],
    e: ['Approximate modified duration = (PV_{−} − PV_{+}) ÷ (2 × Δyield × PV_{0}).', `= (${F.n(dn, 3)} − ${F.n(up, 3)}) ÷ (2 × 0.001 × ${F.n(p0, 3)}) = ${F.n(dn - up, 3)} ÷ ${F.n(2 * 0.001 * p0, 4)} = ${F.n(ap)}.`, 'Use the yield change as a decimal (10 bps = 0.001) and do not forget the 2 in the denominator.'] };
}]] },

/* 12 */
{ t: 'Yield-Based Bond Convexity and Portfolio Properties',
gist: 'Duration assumes a straight line; the true price–yield relationship curves. Convexity measures the curve, and it always works in the bondholder’s favor for option-free bonds.',
pts: [
'%Δprice ≈ −ModDur × Δyield + ½ × convexity × (Δyield)^{2}. The second term is positive whichever way yields move.',
'**Approximate convexity** = (PV_{−} + PV_{+} − 2 × PV_{0}) ÷ ((Δyield)^{2} × PV_{0}).',
'With more convexity a bond gains more when yields fall and loses less when they rise. Investors pay for that with a lower yield.',
'Convexity is greater for longer maturity, lower coupon, lower yield, and cash flows that are more spread out.',
'**Portfolio duration** is usually the market-value-weighted average of the bonds’ durations. It is exact only for a parallel shift of the yield curve.'],
f: [['Price change with convexity', '%ΔPV ≈ −AnnModDur × ΔYield + ½ × AnnConvexity × (ΔYield)^{2}'],
['Approximate convexity', '(PV_{−} + PV_{+} − 2PV_{0}) ÷ ((ΔYield)^{2} × PV_{0})'],
['Portfolio duration', 'Σ w_{i} × duration_{i}, with market-value weights']],
trap: ['The convexity term is added in both directions: it shrinks a loss and enlarges a gain.', 'Square the yield change as a decimal: 100 bps is 0.01, and 0.01² is 0.0001.'],
qs: [
['Convexity concepts', 'Two option-free bonds have the same price, yield and duration, but Bond A has greater convexity. If yields change by a large amount in either direction, Bond A will most likely:', 'outperform Bond B whether yields rise or fall', 'outperform Bond B only if yields fall', 'underperform Bond B whether yields rise or fall', 'Greater convexity means a larger price gain when yields fall and a smaller price loss when they rise.',
  ['Convexity also helps when yields rise, because the more convex bond loses less.', 'Underperforming in both directions describes the bond with less convexity.']],
['Convexity concepts', 'Using the market-value-weighted average of individual bond durations as a portfolio’s duration implicitly assumes that:', 'yields at all maturities change by the same amount', 'all the bonds in the portfolio have the same coupon', 'the portfolio contains no zero-coupon bonds', 'The weighted-average measure describes the price response to a parallel shift in the yield curve. Non-parallel moves need other tools, such as key rate durations.',
  ['Coupons are already reflected in each bond’s own duration, so they need not be equal.', 'A zero-coupon bond has a duration like any other bond and can be part of the average.']]],
st: [['Convexity concepts', [
'For an option-free bond, the convexity adjustment to the estimated price change is positive for both increases and decreases in yield.',
'A bond with cash flows spread more widely over time has greater convexity than one with the same duration and concentrated cash flows.',
'Portfolio duration can be estimated as the weighted average of the durations of the bonds held, using market values as weights.'], [
['Duration alone overestimates the price of a bond after a large change in yield.', 'Duration alone underestimates the price in both directions; convexity adds the amount it misses.'],
['Higher convexity is a disadvantage for the holder of an option-free bond.', 'It is an advantage: more gain when yields fall and less loss when they rise.'],
['The weighted-average portfolio duration is accurate for any change in the shape of the yield curve.', 'It is accurate only for parallel shifts.']]]],
gen: [
['Convexity adjustment', (R) => {
  const md = R.step(4, 12, 0.5), cx = R.int(4, 20) * 10, dy = R.pick([-100, -50, 50, 100]), d = dy / 10000, dur = -md * d * 100, con = 0.5 * cx * d * d * 100;
  return { q: `A bond has an annual modified duration of ${F.n(md, 1)} and annual convexity of ${cx}. If its yield ${dy > 0 ? 'rises' : 'falls'} by ${Math.abs(dy)} basis points, the estimated percentage price change, including the convexity adjustment, is closest to:`,
    a: P(dur + con, 3), w: [P(dur, 3), P(dur - con, 3)],
    e: [`Duration effect = −${F.n(md, 1)} × (${F.n(d, 4)}) = ${P(dur, 3)}.`, `Convexity effect = ½ × ${cx} × (${F.n(d, 4)})^{2} = +${P(con, 3)}.`, `Total = ${P(dur, 3)} + ${P(con, 3)} = ${P(dur + con, 3)}. Convexity always adds.`] };
}],
['Portfolio duration', (R) => {
  const mv = [R.int(2, 9), R.int(2, 9), R.int(2, 9)], d = [R.step(1.5, 4, 0.5), R.step(4.5, 8, 0.5), R.step(8.5, 14, 0.5)], tot = M.sum(mv), pd = M.sum(mv.map((x, i) => x * d[i])) / tot;
  if (Math.abs(pd - M.mean(d)) < 0.15) return null;
  return { q: `A portfolio holds three bonds:\nBond 1: market value $${mv[0]} million, modified duration ${F.n(d[0], 1)}\nBond 2: market value $${mv[1]} million, modified duration ${F.n(d[1], 1)}\nBond 3: market value $${mv[2]} million, modified duration ${F.n(d[2], 1)}\nThe portfolio’s modified duration is closest to:`,
    a: F.n(pd), w: [F.n(M.mean(d)), F.n(d[1])],
    e: [`Weights by market value: ${mv.map(x => F.n(x / tot, 3)).join(', ')} of a $${tot} million total.`, `Portfolio duration = ${mv.map((x, i) => `${F.n(x / tot, 3)} × ${F.n(d[i], 1)}`).join(' + ')} = ${F.n(pd)}.`, 'A simple average of the three durations ignores how much is invested in each bond.'] };
}]] },

/* 13 */
{ t: 'Curve-Based and Empirical Fixed-Income Risk Measures',
gist: 'Yield-based duration breaks down when a bond’s cash flows depend on rates or when the curve does not move in parallel. Effective and key rate durations fix those problems; empirical duration checks what really happened.',
pts: [
'**Effective duration** = (PV_{−} − PV_{+}) ÷ (2 × Δcurve × PV_{0}), using a shift in the benchmark curve. It is the right measure for callable and putable bonds and mortgage-backed securities.',
'A **callable** bond has lower effective duration when yields are low, and **negative convexity**: its price is held down near the call price.',
'A **putable** bond has lower effective duration when yields are high, because the put supports the price.',
'**Key rate durations** measure sensitivity to a change at one maturity point on the curve. They capture **shaping risk**, and they add up to the effective duration.',
'**Empirical duration** is estimated from actual price and yield changes. For high-yield bonds it is lower than the analytical figure, because credit spreads tend to move opposite to government yields.'],
f: [['Effective duration', '(PV_{−} − PV_{+}) ÷ (2 × ΔCurve × PV_{0})'], ['Effective convexity', '(PV_{−} + PV_{+} − 2PV_{0}) ÷ ((ΔCurve)^{2} × PV_{0})'], ['Key rate link', 'Σ key rate durations = effective duration']],
trap: ['Modified duration assumes fixed cash flows, so it misstates the risk of a callable bond.', 'In a flight to quality, government yields fall while credit spreads widen: a high-yield bond’s price may hardly move.'],
qs: [
['Curve-based risk concepts', 'An analyst needs an interest rate risk measure for a callable bond. The most appropriate measure is:', 'effective duration', 'Macaulay duration', 'yield-based modified duration', 'A callable bond’s cash flows change when rates change, because the issuer may call it. Effective duration reprices the bond, option included, after shifting the benchmark curve.',
  ['Macaulay duration assumes fixed cash flows. A callable bond’s cash flows change when rates change.', 'Modified duration is based on the bond’s own yield and also assumes the cash flows will not change.']],
['Curve-based risk concepts', 'A portfolio manager expects the yield curve to steepen, with short rates falling and long rates rising. The measure best suited to estimating the effect on her portfolio is:', 'key rate durations', 'portfolio modified duration', 'money duration', 'A single duration number assumes a parallel shift. Key rate durations give the sensitivity to each maturity segment separately, so they handle changes in the curve’s shape.',
  ['A single duration figure assumes a parallel shift, with every yield moving by the same amount.', 'Money duration expresses the same parallel-shift sensitivity in currency terms, so it also misses a change in the curve’s shape.']]],
st: [['Curve-based risk concepts', [
'Effective duration measures price sensitivity to a parallel shift in the benchmark yield curve.',
'When interest rates are low, a callable bond can exhibit negative convexity.',
'The key rate durations of a bond sum to its effective duration.'], [
['The effective duration of a callable bond is higher than that of an otherwise identical option-free bond when rates are low.', 'The likelihood of a call limits the price rise, so effective duration is lower.'],
['Empirical duration is calculated from a bond pricing formula, not from market data.', 'It is estimated statistically from historical price and yield changes.'],
['For high-yield bonds, empirical duration is typically higher than analytical duration.', 'Offsetting moves in credit spreads make their observed sensitivity to benchmark yields lower.']]]],
gen: [
['Effective duration', (R) => {
  const p0 = R.step(98, 106, 0.5), s = R.pick([25, 50]), up = +(p0 - R.step(0.6, 2.4, 0.1)).toFixed(2), dn = +(p0 + R.step(0.3, 1.5, 0.1)).toFixed(2), ed = (dn - up) / (2 * s / 10000 * p0);
  return { q: `A callable bond is priced at ${F.n(p0)}. A pricing model gives ${F.n(dn)} if the benchmark curve shifts down ${s} basis points and ${F.n(up)} if it shifts up ${s} basis points. The bond’s effective duration is closest to:`,
    a: F.n(ed), w: [F.n(ed * 2), F.n(ed / 2)],
    e: ['Effective duration = (PV_{−} − PV_{+}) ÷ (2 × Δcurve × PV_{0}).', `= (${F.n(dn)} − ${F.n(up)}) ÷ (2 × ${F.n(s / 10000, 4)} × ${F.n(p0)}) = ${F.n(dn - up)} ÷ ${F.n(2 * s / 10000 * p0, 4)} = ${F.n(ed)}.`, 'The price rises less than it falls: the call option caps the upside, which is negative convexity.'] };
}],
['Key rate duration', (R) => {
  const k = [R.step(0.2, 0.9, 0.1), R.step(1, 2.5, 0.1), R.step(2.6, 5, 0.1)], i = R.int(0, 2), dy = R.pick([-30, -20, 20, 30, 40]), nm = ['2-year', '5-year', '10-year'], chg = -k[i] * dy / 100;
  return { q: `A bond portfolio has key rate durations of ${F.n(k[0], 1)} at 2 years, ${F.n(k[1], 1)} at 5 years and ${F.n(k[2], 1)} at 10 years. If only the ${nm[i]} rate ${dy > 0 ? 'rises' : 'falls'} by ${Math.abs(dy)} basis points, the portfolio’s value changes by approximately:`,
    a: P(chg, 3), w: [P(-M.sum(k) * dy / 100, 3), P(-chg, 3)],
    e: [`Only the ${nm[i]} key rate moved, so use that key rate duration: ${F.n(k[i], 1)}.`, `Change ≈ −${F.n(k[i], 1)} × (${F.n(dy / 100)}%) = ${P(chg, 3)}.`, `The effective duration, ${F.n(M.sum(k), 1)}, applies only when every rate moves by the same amount.`] };
}]] },

/* 14 */
{ t: 'Credit Risk',
gist: 'Lenders worry about two things: how likely default is and how much they lose if it happens. Spreads are the market’s price for both, plus liquidity.',
pts: [
'**Expected loss** = probability of default × loss given default. Loss given default = exposure × (1 − recovery rate).',
'**Credit spread** compensates for expected loss, for uncertainty about it and for illiquidity.',
'**The Cs of credit**: capacity (ability to pay), capital, collateral, covenants and character. Top-down factors add conditions, country and currency.',
'**Ratings** summarize credit quality, but they lag the market, do not capture price risk and can be wrong.',
'**Spread risk**: %Δprice ≈ −modified duration × Δspread. **Migration risk** is the risk of a downgrade; **liquidity risk** shows in wider bid–ask spreads.',
'Spreads **narrow** in expansions and **widen** in downturns, most of all for high-yield issuers.'],
f: [['Expected loss', 'probability of default × loss given default'],
['Loss given default', '1 − recovery rate'],
['Spread change', '%ΔPV ≈ −AnnModDur × ΔSpread + ½ × AnnConvexity × (ΔSpread)^{2}']],
trap: ['A bond can lose value without defaulting: a downgrade or a wider spread is enough.', 'A higher recovery rate lowers the loss given default; do not multiply by the recovery rate itself.'],
qs: [
['Credit risk concepts', 'In credit analysis, a borrower’s ability to generate cash flow to meet its debt payments on time is best described as its:', 'capacity', 'character', 'collateral', 'Capacity is the ability to pay. Character concerns management’s integrity and track record, and collateral is the assets pledged to the lender.',
  ['Character is the quality and integrity of management and its record of dealing with creditors.', 'Collateral is the assets that back the debt, which matter most if the borrower fails to pay.']],
['Credit risk concepts', 'During an economic contraction, credit spreads on high-yield bonds will most likely:', 'widen by more than spreads on investment-grade bonds', 'narrow by more than spreads on investment-grade bonds', 'stay unchanged, because ratings already reflect the cycle', 'Default risk rises fastest for the weakest issuers in a downturn and investors move to safer assets, so high-yield spreads widen the most.',
  ['Spreads narrow when the economy improves and default risk recedes, not in a contraction.', 'Spreads are market prices and move daily with expected defaults and liquidity. Ratings change slowly.']]],
st: [['Credit risk concepts', [
'Loss given default is the share of exposure that is not recovered after a default.',
'Credit migration risk is the risk that an issuer’s credit quality deteriorates and its rating is lowered.',
'A bond’s yield spread compensates investors for both credit risk and liquidity risk.'], [
['Credit ratings change immediately whenever market prices signal a change in credit quality.', 'Ratings tend to lag the market and are adjusted less frequently.'],
['A higher expected recovery rate increases a bond’s expected loss.', 'A higher recovery rate reduces loss given default and so reduces expected loss.'],
['Credit spreads typically narrow during recessions.', 'Spreads widen in recessions as default risk and risk aversion rise.']]]],
gen: [
['Expected loss', (R) => {
  const pd = R.step(0.5, 6, 0.5), rr = R.pick([30, 40, 50, 60, 70]), el = pd * (1 - rr / 100);
  return { q: `A bond has an annual probability of default of ${P(pd, 1)} and an expected recovery rate of ${rr}%. Its annual expected loss, as a percentage of the amount invested, is closest to:`,
    a: P(el), w: [P(pd * rr / 100), P(pd)],
    e: [`Loss given default = 1 − recovery rate = 1 − ${F.n(rr / 100)} = ${F.pct(1 - rr / 100, 0)}.`, `Expected loss = ${P(pd, 1)} × ${F.n(1 - rr / 100)} = ${P(el)}.`, `A credit spread of roughly ${N(el * 100)} basis points would just cover the expected loss; investors usually ask for more.`] };
}],
['Spread risk', (R) => {
  const md = R.step(2.5, 9, 0.5), ds = R.pick([-60, -40, -25, 25, 50, 75, 100, 150]), chg = -md * ds / 100;
  return { q: `A corporate bond has a modified duration of ${F.n(md, 1)}. Its credit spread ${ds > 0 ? 'widens' : 'narrows'} by ${Math.abs(ds)} basis points while government yields are unchanged. The bond’s price changes by approximately:`,
    a: P(chg), w: [P(-chg), P(chg / md)],
    e: ['A spread change moves the bond’s yield just as a change in benchmark yields would.', `%Δprice ≈ −${F.n(md, 1)} × (${F.n(ds / 100)}%) = ${P(chg)}.`, `Spreads ${ds > 0 ? 'widened, so the price falls' : 'narrowed, so the price rises'}. Longer-duration bonds carry more spread risk.`] };
}]] },

/* 15 */
{ t: 'Credit Analysis for Government Issuers',
gist: 'A government cannot be liquidated, so its credit rests on willingness as well as ability to pay. Different tools apply to sovereigns and to the public bodies below them.',
pts: [
'**Qualitative sovereign factors**: strength of institutions and policy, fiscal flexibility, monetary effectiveness, economic flexibility and external status, such as issuing a reserve currency.',
'**Quantitative factors**: fiscal strength (debt to GDP, interest to revenue), economic growth and stability, and external stability (reserves, external debt, current account).',
'Local-currency debt is usually rated at or above foreign-currency debt, because the government can tax and print its own currency.',
'**General obligation** bonds rely on the issuer’s taxing power and budget. **Revenue** bonds rely on one project and are judged by its **debt service coverage ratio**.',
'Agencies and supranationals are assessed on the strength and likelihood of support from their government backers.'],
f: [['Debt service coverage ratio', 'net revenue available ÷ (interest + principal due)']],
trap: ['A sovereign can default by choice even when it could pay: willingness matters.', 'A country that borrows in a currency it cannot print has no printing-press backstop.'],
qs: [
['Government credit concepts', 'A country’s local-currency sovereign debt is usually rated at least as high as its foreign-currency debt mainly because the government:', 'can raise taxes and create money in its own currency', 'pays lower interest on local-currency debt', 'is not allowed to default on local-currency debt', 'Local-currency obligations can be met through taxation or money creation. Foreign-currency debt must be serviced with foreign exchange the government has to earn or borrow.',
  ['The interest rate reflects the market’s view of risk and inflation. It is not a source of the government’s ability to pay.', 'Nothing forbids it, and governments have defaulted on local-currency debt. They simply have more ways to avoid doing so.']],
['Government credit concepts', 'In analyzing a revenue bond issued to finance an airport, the most relevant measure is the:', 'debt service coverage ratio of the airport', 'ratio of national debt to GDP', 'per capita income of the country', 'A revenue bond is repaid only from the project’s income, so the cushion of net revenue over required debt payments is the key measure.',
  ['Debt to GDP is a measure for sovereign debt. A revenue bond is repaid from the project’s own income.', 'Per capita income helps in judging a government’s tax base, not the cash flow of one project.']]],
st: [['Government credit concepts', [
'A high ratio of government debt to GDP weakens a sovereign’s fiscal strength.',
'Issuing a reserve currency improves a sovereign’s external standing.',
'An independent and credible central bank supports a sovereign’s creditworthiness.'], [
['Sovereign credit analysis considers only a government’s ability to pay, not its willingness.', 'Willingness matters because creditors have limited legal means to force a sovereign to pay.'],
['Revenue bonds are backed by the full taxing power of the issuing government.', 'That describes general obligation bonds; revenue bonds depend on one project’s income.'],
['A large and persistent current account deficit strengthens a country’s external stability.', 'It increases reliance on foreign capital and weakens external stability.']]]],
gen: [
['Debt service coverage', (R) => {
  const rev = R.int(20, 90), opex = Math.round(rev * R.step(0.4, 0.7, 0.05)), ds = R.int(4, 20), dscr = (rev - opex) / ds;
  return { q: `A toll road financed with revenue bonds collects $${rev} million a year and has operating costs of $${opex} million. Interest and principal due on the bonds total $${ds} million a year. The debt service coverage ratio is closest to:`,
    a: F.n(dscr), w: [F.n(rev / ds), F.n(ds / (rev - opex)), F.n(opex / ds)],
    e: [`Net revenue available for debt service = ${rev} − ${opex} = $${rev - opex} million.`, `Coverage = ${rev - opex} ÷ ${ds} = ${F.n(dscr)}.`, dscr < 1 ? 'A ratio below 1 means the project cannot meet its payments from its own income.' : 'The higher the ratio above 1, the larger the cushion for bondholders.'] };
}]] },

/* 16 */
{ t: 'Credit Analysis for Corporate Issuers',
gist: 'Corporate credit analysis asks whether cash flow will cover the debt and, if it does not, where each lender stands in the queue.',
pts: [
'**Qualitative**: business model, industry structure and competition, business risk, and governance, including how management treats creditors.',
'**Quantitative**: profitability and cash flow, **coverage** (EBIT or EBITDA to interest) and **leverage** (debt to EBITDA, cash flow to debt).',
'**Seniority**: first-lien secured, second-lien secured, senior unsecured, senior subordinated, subordinated, junior subordinated. Claims in the same class rank equally (pari passu).',
'Higher seniority brings higher expected **recovery**, although strict priority is not always followed in a reorganization.',
'**Issuer ratings** address overall creditworthiness, usually at the senior unsecured level. **Issue ratings** are notched up or down for seniority and security.',
'**Structural subordination**: debt of a holding company ranks behind the debt of its operating subsidiaries, which sit closer to the cash flow.'],
f: [['Leverage', 'total debt ÷ EBITDA'], ['Coverage', 'EBITDA ÷ interest expense']],
trap: ['Higher coverage and lower leverage both mean better credit quality: keep the directions straight.', 'Two bonds of one issuer can carry different ratings because of seniority.'],
qs: [
['Corporate credit concepts', 'In a liquidation, which claim would normally be paid first?', 'First-lien secured debt', 'Senior unsecured debt', 'Subordinated debt', 'Secured creditors with a first lien are paid from the pledged collateral before unsecured creditors receive anything.',
  ['Senior unsecured creditors rank after secured creditors, who have a claim on specific assets.', 'Subordinated debt ranks below senior debt and is paid only after it.']],
['Corporate credit concepts', 'A holding company’s bonds are rated one notch below the bonds of its operating subsidiary, although both are senior unsecured. The most likely reason is:', 'structural subordination', 'a cross-default clause', 'the holding company’s shorter maturity', 'The subsidiary’s creditors have first call on its assets and cash flow. The parent’s creditors are paid only from what flows up to the holding company.',
  ['A cross-default clause makes a default on one obligation a default on others. It does not change who is paid first.', 'Maturity does not decide ranking in a default, which is what the one-notch gap reflects.']]],
st: [['Corporate credit concepts', [
'A lower ratio of debt to EBITDA indicates lower financial leverage.',
'Claims that rank pari passu have equal standing in bankruptcy.',
'An issue rating can differ from the issuer rating because of the bond’s seniority and security.'], [
['Subordinated debt has a higher expected recovery rate than senior secured debt.', 'Subordinated creditors are paid later and typically recover less.'],
['A lower interest coverage ratio indicates stronger credit quality.', 'Lower coverage means less earnings to pay interest, which is weaker credit quality.'],
['Corporate governance is irrelevant to bondholders because they do not vote.', 'Governance affects how management treats creditors and how reliable the accounts are.']]]],
gen: [
['Leverage and coverage', (R) => {
  const ebitda = R.int(10, 60) * 10, debt = Math.round(ebitda * R.step(1.5, 6, 0.5)), intr = Math.round(debt * R.step(0.04, 0.09, 0.01)), k = R.bool();
  return { q: `A company has EBITDA of $${N(ebitda)} million, total debt of $${N(debt)} million and annual interest expense of $${intr} million. Its ${k ? 'debt-to-EBITDA' : 'EBITDA interest coverage'} ratio is closest to:`,
    a: F.n(k ? debt / ebitda : ebitda / intr, 1) + 'x', w: k ? [F.n(ebitda / debt, 1) + 'x', F.n(debt / intr, 1) + 'x', F.n(ebitda / intr, 1) + 'x'] : [F.n(intr / ebitda, 1) + 'x', F.n(debt / ebitda, 1) + 'x', F.n(debt / intr, 1) + 'x'],
    e: [`Debt-to-EBITDA = ${N(debt)} ÷ ${N(ebitda)} = ${F.n(debt / ebitda, 1)}x. Lower is safer.`, `EBITDA interest coverage = ${N(ebitda)} ÷ ${intr} = ${F.n(ebitda / intr, 1)}x. Higher is safer.`, `The question asks for ${k ? 'leverage' : 'coverage'}: ${F.n(k ? debt / ebitda : ebitda / intr, 1)}x.`] };
}]] },

/* 17 */
{ t: 'Fixed-Income Securitization',
gist: 'Securitization turns a pool of loans into tradable bonds. The key is legal separation: once the loans are sold to a special purpose entity, investors depend on the loans, not on the bank that made them.',
pts: [
'**Process**: an originator makes loans and sells them to a **special purpose entity**, which issues asset-backed securities to investors. A **servicer** collects the payments.',
'The special purpose entity is **bankruptcy remote**: if the originator fails, its creditors cannot reach the loans.',
'**Benefits to issuers**: loans come off the balance sheet, capital is freed, funding can be cheaper and fee income continues.',
'**Benefits to investors**: access to diversified pools, a choice of risk and maturity through tranches, and better liquidity than whole loans.',
'**Benefits to the economy**: more credit at lower cost. **Risks**: weaker lending standards when originators do not hold the loans, and complexity.'],
trap: ['The securities can be rated above the originator because the pool is legally separate from it.', 'The servicer collects payments; the trustee safeguards the assets for investors.'],
qs: [
['Securitization concepts', 'The main reason asset-backed securities can carry a higher credit rating than the bank that originated the loans is that:', 'the loans are held by a bankruptcy-remote special purpose entity', 'the bank guarantees every payment on the securities', 'the servicer replaces any loan that defaults', 'The sale to a separate legal entity removes the loans from the reach of the originator’s creditors. The securities’ credit quality then depends on the pool and its credit enhancement.',
  ['A guarantee from the bank would tie the securities to the bank’s own rating, not lift them above it.', 'The servicer collects payments and follows up late ones. It does not take on the credit risk of the loans.']],
['Securitization concepts', 'In a securitization, the party that collects payments from borrowers and passes them on is the:', 'servicer', 'originator', 'trustee', 'The servicer handles collections and deals with late payers. The originator made the loans, and the trustee protects investors’ interests.',
  ['The originator makes the loans in the first place and sells them to the special purpose entity.', 'The trustee holds the assets on behalf of investors and checks that the terms of the deal are followed.']]],
st: [['Securitization concepts', [
'Securitization allows a bank to remove loans from its balance sheet and free up capital for new lending.',
'Investors in asset-backed securities are paid from the cash flows of the underlying pool of assets.',
'Tranching lets investors choose among securities with different risk and maturity profiles backed by the same pool.'], [
['If the originator goes bankrupt, its creditors have a claim on the assets held by the special purpose entity.', 'The entity is bankruptcy remote, so the originator’s creditors cannot reach the assets.'],
['Securitization reduces the liquidity of the underlying loans.', 'It increases liquidity by turning illiquid loans into tradable securities.'],
['The special purpose entity originates the loans and decides which borrowers qualify.', 'The originator makes the loans; the entity buys them and issues the securities.']]]] },

/* 18 */
{ t: 'Asset-Backed Security (ABS) Instrument and Market Features',
gist: 'Asset-backed securities reshape credit risk. Enhancements protect senior investors, and each type of collateral brings its own cash flow pattern.',
pts: [
'**Internal credit enhancement**: overcollateralization (more assets than bonds), excess spread (loan interest above what the bonds pay) and **subordination**, where junior tranches absorb losses first.',
'**External enhancement**: guarantees or letters of credit from a third party.',
'**Covered bonds** are senior bank debt backed by a segregated pool that stays on the bank’s balance sheet. Investors have **dual recourse**, to the issuer and to the pool, and weak loans must be replaced.',
'**Credit card ABS** are non-amortizing: during a lockout period, principal repayments buy new receivables. **Auto loan ABS** amortize from the start.',
'**Collateralized loan obligations** hold leveraged loans, issue senior, mezzanine and equity tranches, and are run by a collateral manager subject to coverage tests.'],
f: [['Overcollateralization', '(collateral value − bonds issued) ÷ bonds issued'], ['Loss allocation', 'losses hit the lowest tranche first, then move up']],
trap: ['A covered bond stays on the issuer’s balance sheet; an asset-backed security does not.', 'The equity tranche takes the first loss and is the riskiest part of the structure.'],
qs: [
['ABS concepts', 'A securitization issues senior, mezzanine and equity tranches. The first losses on the collateral pool are absorbed by:', 'the equity tranche', 'the senior tranche', 'all tranches in proportion to their size', 'Subordination directs losses to the lowest-ranking tranche first. Senior investors are affected only after the tranches beneath them are wiped out.',
  ['The senior tranche is the last to bear losses, which is why it carries the highest rating.', 'Sharing losses in proportion would defeat the purpose of tranching. Losses run from the bottom tranche up.']],
['ABS concepts', 'Compared with investors in asset-backed securities, investors in covered bonds most likely have:', 'recourse to both the issuing bank and the cover pool', 'recourse only to the cover pool', 'no protection if loans in the pool go bad', 'Covered bonds offer dual recourse, and the bank must replace non-performing assets in the cover pool. Holders of asset-backed securities can look only to the securitized assets.',
  ['Recourse to the pool alone describes asset-backed securities, where the assets have left the originator’s balance sheet.', 'Covered bond investors have more protection, not less: the bank must replace loans in the pool that stop performing.']]],
st: [['ABS concepts', [
'Overcollateralization means the value of the collateral exceeds the face value of the securities issued.',
'Excess spread is the difference between the interest earned on the collateral and the interest paid on the securities.',
'Auto loan asset-backed securities amortize as borrowers repay their loans.'], [
['A letter of credit from a bank is an internal form of credit enhancement.', 'Support from a third party is external credit enhancement.'],
['During the lockout period of a credit card securitization, principal collections are paid out to investors.', 'They are reinvested in new receivables; investors receive only interest during lockout.'],
['The senior tranche offers the highest yield because it bears losses first.', 'The senior tranche bears losses last and offers the lowest yield.']]]],
gen: [
['Credit tranching', (R) => {
  const eq = R.pick([5, 8, 10]), mez = R.pick([10, 15, 20]), sen = 100 - eq - mez, loss = R.int(3, 34), who = R.int(0, 1);
  const lm = Math.min(mez, Math.max(0, loss - eq)), ls = Math.max(0, loss - eq - mez), ans = who ? ls : lm;
  return { q: `A securitization backed by a $100 million loan pool issues $${sen} million of senior notes, $${mez} million of mezzanine notes and $${eq} million of equity. The pool suffers losses of $${loss} million. The loss borne by the ${who ? 'senior' : 'mezzanine'} notes is closest to:`,
    a: `$${ans} million`, w: [`$${F.n(loss * (who ? sen : mez) / 100, 1)} million`, `$${loss} million`, `$${Math.max(0, loss - eq)} million`, '$0 million'],
    e: [`Equity absorbs the first $${Math.min(eq, loss)} million of losses.`, `Mezzanine absorbs the next $${lm} million.`, `Senior notes lose $${ls} million. Losses climb the structure from the bottom; they are not shared in proportion.`] };
}]] },

/* 19 */
{ t: 'Mortgage-Backed Security (MBS) Instrument and Market Features',
gist: 'Mortgage investors are short the homeowner’s option to prepay. That option makes cash flows arrive early when rates fall and late when rates rise, the wrong way round for the investor each time.',
pts: [
'**Prepayment risk** has two faces: **contraction risk** when rates fall (money comes back early and is reinvested at lower rates) and **extension risk** when rates rise (money comes back late while better yields are available).',
'**Loan measures**: loan-to-value and debt-to-income indicate the borrower’s credit risk.',
'**Agency** residential securities carry a guarantee; **non-agency** securities need credit enhancement. A **pass-through** pays investors the pool’s cash flows less servicing fees.',
'**Collateralized mortgage obligations** redistribute prepayment risk. Sequential tranches are repaid in order; **planned amortization class** tranches get stable cash flows because **support** tranches absorb the variation.',
'**Commercial mortgage-backed securities** are backed by non-recourse loans on income-producing property. Key measures are the debt service coverage ratio and loan-to-value. They offer call protection but carry **balloon risk**.'],
f: [['Loan-to-value', 'loan amount ÷ property value'], ['Debt service coverage', 'net operating income ÷ debt service'], ['Single monthly mortality', 'SMM = 1 − (1 − CPR)^{1/12}']],
trap: ['Prepayments do not disappear in a CMO; tranching only moves the risk from one class to another.', 'Balloon risk in commercial mortgages is a form of extension risk.'],
qs: [
['MBS concepts', 'Interest rates fall sharply. An investor holding a mortgage pass-through security is most exposed to:', 'contraction risk', 'extension risk', 'balloon risk', 'Homeowners refinance when rates fall, so principal is returned sooner than expected and must be reinvested at lower rates.',
  ['Extension risk arises when rates rise and prepayments slow, so principal comes back later than expected.', 'Balloon risk is the chance that a borrower cannot refinance a large final payment, mainly on commercial mortgages.']],
['MBS concepts', 'In a collateralized mortgage obligation, the tranche designed to give investors the most predictable cash flows is the:', 'planned amortization class tranche', 'support tranche', 'equity tranche', 'A planned amortization class tranche follows a set repayment schedule as long as prepayments stay within a range. The support tranches take the variation, and with it more prepayment risk.',
  ['The support tranche absorbs the swings in prepayments so that the planned class can stay on schedule. Its cash flows are the least predictable.', 'An equity tranche takes the first credit losses and whatever cash is left over, which is the least certain position.']]],
st: [['MBS concepts', [
'Extension risk is the risk that rising interest rates slow prepayments and lengthen the life of a mortgage security.',
'A lower loan-to-value ratio indicates a larger equity cushion for the lender.',
'Loans backing commercial mortgage-backed securities are typically non-recourse.'], [
['Support tranches have less prepayment risk than planned amortization class tranches.', 'Support tranches absorb prepayment variability so that the planned amortization tranches are protected.'],
['Contraction risk arises when interest rates rise and borrowers prepay more slowly.', 'Contraction risk arises when rates fall and prepayments speed up.'],
['Tranching in a collateralized mortgage obligation eliminates the pool’s prepayment risk.', 'It only redistributes the risk among the tranches.']]]],
gen: [
['Mortgage credit measures', (R) => {
  const val = R.int(20, 90) * 10, loan = Math.round(val * R.step(0.5, 0.85, 0.05)), ds = Math.round(loan * R.step(0.06, 0.09, 0.005) * 10) / 10, noi = Math.round(ds * R.step(1.1, 2, 0.1) * 10) / 10, k = R.bool();
  return { q: `A commercial property is valued at $${N(val)} million and secures a loan of $${N(loan)} million. Net operating income is $${F.n(noi, 1)} million a year and annual debt service is $${F.n(ds, 1)} million. The ${k ? 'loan-to-value ratio' : 'debt service coverage ratio'} is closest to:`,
    a: k ? F.pct(loan / val, 1) : F.n(noi / ds) + 'x', w: k ? [F.pct(val / loan - 1, 1), F.pct((val - loan) / val, 1)] : [F.n(ds / noi) + 'x', F.n((noi - ds) / ds) + 'x'],
    e: [`Loan-to-value = ${N(loan)} ÷ ${N(val)} = ${F.pct(loan / val, 1)}.`, `Debt service coverage = ${F.n(noi, 1)} ÷ ${F.n(ds, 1)} = ${F.n(noi / ds)}x.`, 'Lenders want a low loan-to-value and a high coverage ratio.'] };
}]] }

] });
})();
