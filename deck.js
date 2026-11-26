window.DECK = {
 "course": {
  "title": "IFM Flashcards",
  "shortName": "IFM Cards",
  "examDate": "2026-12-09",
  "examLabel": "Exam",
  "storageKey": "ifm-leitner-v1",
  "iconColor": "#2f5bd3",
  "lang": "en",
  "url": "https://raphnu.github.io/ifm-flashcards/"
 },
 "settings": {
  "intervals": [
   1,
   2,
   4,
   7,
   12
  ],
  "onWrong": "back-one",
  "math": false
 },
 "topics": [
  {
   "id": "w1",
   "number": "W1",
   "short": "W1",
   "name": "External accounts & current account · MCQ"
  },
  {
   "id": "w2",
   "number": "W2",
   "short": "W2",
   "name": "International financial markets & FOREX · MCQ"
  },
  {
   "id": "w3",
   "number": "W3",
   "short": "W3",
   "name": "What determines exchange rates? · MCQ"
  },
  {
   "id": "w4",
   "number": "W4",
   "short": "W4",
   "name": "Forward exchange & international investment · Open"
  },
  {
   "id": "w6",
   "number": "W6",
   "short": "W6",
   "name": "Market structures & informed trading · MCQ"
  },
  {
   "id": "w8",
   "number": "W8",
   "short": "W8",
   "name": "FX microstructure & order flow · Open"
  }
 ],
 "cards": [
  {
   "id": "t3-g1-1",
   "topics": [
    "w2"
   ],
   "src": "G1",
   "type": "open",
   "q": "The exchange rate rises from $1.10 to $1.20 per euro. Which currency has appreciated? How does this affect the dollar price of European exports and the euro price of US exports, if producers keep their prices unchanged?",
   "a": "<p>The <b>euro appreciated</b> and the <b>dollar depreciated</b>: one euro now buys $1.20 instead of $1.10. Always name the pair.</p>\n<ul>\n<li><b>European exports get dearer for Americans.</b> Dollar price = euro price × rate. €50 costs $55 at 1.10 and $60 at 1.20 (about +9%).</li>\n<li><b>US exports get cheaper for Europeans.</b> Euro price = dollar price ÷ rate. $45 costs €40.91 at 1.10 and €37.50 at 1.20 (about −8%).</li>\n</ul>\n<p>Rule: an appreciation raises the relative price of a country's exports and lowers the relative price of its imports. A depreciation does the reverse.</p>"
  },
  {
   "id": "t4-c-horizons",
   "topics": [
    "w3"
   ],
   "src": "Concept",
   "type": "open",
   "q": "What drives exchange rates in the short run versus the long run? What links the two?",
   "a": "<ul>\n<li><b>Short run</b> (seconds to months): prices are sticky; <b>asset demand</b> drives the rate through interest differentials and expectations (UIP, asset market approach).</li>\n<li><b>Long run</b> (years to decades): prices are flexible; <b>relative price levels and money supplies</b> drive it (PPP, monetary approach).</li>\n<li><b>Overshooting</b> links the two.</li>\n</ul>"
  },
  {
   "id": "t4-g2-1",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "\"Short-run pressures on market exchange rates result mainly from gradual changes in flows of international trade in goods and services.\" Do you agree or disagree? Why?",
   "a": "<p><b>Disagree.</b> Currency demand has two sources:</p>\n<ul>\n<li><b>Trade demand</b>, which adjusts slowly because goods take time to move.</li>\n<li><b>Asset demand</b>, which adjusts almost instantly because portfolios can be rebalanced in seconds.</li>\n</ul>\n<p>Asset demand is much faster and larger, so short-run moves come mainly from interest rate differentials and expectations, not from gradual trade flows. Trade flows matter at longer horizons.</p>"
  },
  {
   "id": "t4-g2-2",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "If PPP fails so badly in the short run, why is it still taught as the central long-run theory of exchange rates?",
   "a": "<p>Because it works as a <b>long-run anchor</b>. Over decades relative PPP holds reasonably well: for 1975–2019, low-inflation currencies (CHF, JPY, DEM) appreciated and high-inflation ones depreciated, roughly one-for-one with the inflation gap. Deviations are persistent but not permanent: <b>half-life of about 3–4 years</b>.</p>\n<p>It fails short-run for four reasons:</p>\n<ol>\n<li>Trade barriers and transport costs</li>\n<li>Nontradables (about ¾ of output in advanced economies)</li>\n<li>Pricing to market by firms with market power</li>\n<li>Different consumption baskets</li>\n</ol>\n<p>It is also the base of the monetary approach. So: a long-run anchor, not a short-run predictor.</p>"
  },
  {
   "id": "t4-g2-3",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "The 2022 dollar surge has been attributed to safe-haven flows, to PPP correction, and to overshooting. Which explanation is most convincing, and how would you distinguish between them empirically?",
   "a": "<p>Judgement question: give an argument and a test for each.</p>\n<ul>\n<li><b>Safe-haven flows</b> (asset demand): dollar rises with global risk, together with other safe havens (CHF, JPY). <i>Test:</i> correlate dollar moves with risk indicators; does the dollar rise on risk-off days regardless of interest rates?</li>\n<li><b>Overshooting</b>: a monetary surprise causes a jump beyond the long-run level, then gradual reversal. <i>Test:</i> event studies around policy surprises (Ruth 2020: surprise 0.25% cut → immediate ~1% dollar fall, then partial recovery).</li>\n<li><b>PPP correction</b>: slow movement of the real rate toward PPP. <i>Test:</i> measure the gap to PPP before the surge; is the move gradual and proportional to the gap?</li>\n</ul>\n<p><b>Conclusion:</b> PPP correction is too slow (half-life 3–4 years) for a fast surge, so the fast part is better explained by asset-market forces (interest differentials, safe haven) with overshooting dynamics. The three can operate together.</p>"
  },
  {
   "id": "t4-g2-4",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "Why can structural models not beat a random walk at short horizons? Is this a failure of the models or a feature of the market?",
   "a": "<p><b>Mostly a feature of the market.</b> Exchange rates are asset prices driven by news and expectations. Predicting next month's rate means predicting next month's news, which is unpredictable by definition. An efficient price already contains known information, so the best forecast is close to \"no change\".</p>\n<p><b>Partly a model limit:</b> slow-moving fundamentals (money, income, prices) explain little of daily and monthly changes (the \"disconnect\" puzzle, <b>Meese & Rogoff 1983</b>).</p>\n<p>Models remain useful for long-run direction and for understanding mechanisms.</p>"
  },
  {
   "id": "t4-g2-5",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "Dornbusch's overshooting is rational, yet it produces volatility that looks like inefficiency. Where is the line between rational overshooting and speculative bubbles?",
   "a": "<p><b>Why rational:</b> investors anticipate the long-run level and know prices are sticky. After a permanent money supply increase the interest rate falls and expected depreciation rises, so the currency jumps past its long-run value, then returns as prices adjust.</p>\n<p><b>The line.</b> Overshooting:</p>\n<ol>\n<li>follows an identifiable shock,</li>\n<li>is tied to a fundamentals-based long-run target,</li>\n<li>reverses at a speed consistent with price stickiness.</li>\n</ol>\n<p>A <b>bubble</b> is a self-fulfilling move away from fundamentals with no such anchor or reversion.</p>\n<p>Hard to draw empirically. Evidence for rational overshooting: <b>Frankel (1979)</b>, 10% surprise money increase → 12.3% jump; <b>Bjørnland (2009)</b>, \"Dornbusch was right\".</p>"
  },
  {
   "id": "t4-g2-6",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "Should central banks target exchange rates? Discuss with reference to the trade-off between inflation control and exchange rate stability.",
   "a": "<ul>\n<li><b>For a target:</b> price discipline and predictability for trade and investment. A credible peg anchors inflation expectations and import prices.</li>\n<li><b>Cost:</b> loss of monetary independence. To defend the rate the bank must adjust interest rates or intervene, so it cannot freely respond to domestic shocks (<b>the trilemma</b>), and reserves can run out.</li>\n<li><b>Floating:</b> freedom to target inflation and output, but depreciation raises import prices and volatility makes trade planning harder.</li>\n</ul>\n<p><b>It depends on</b> the main shocks, the central bank's credibility, and how open the economy is.</p>"
  },
  {
   "id": "t4-g2-7",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "Why has exchange rate pass-through fallen in many countries? What does this imply for the usefulness of PPP as a long-run anchor?",
   "a": "<p><b>Mechanism from the deck: pricing to market.</b> Firms with market power absorb currency moves in their margins and keep local prices stable.</p>\n<p>Other commonly given reasons (not detailed in the deck): lower, more credible inflation; invoicing in a few dominant currencies.</p>\n<p><b>Implication:</b> if exchange rate changes pass less into prices, price levels and exchange rates drift further apart, so PPP deviations become larger and more persistent. PPP is a weaker anchor: still a long-run reference, but convergence is slower.</p>"
  },
  {
   "id": "t4-g2-8",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "What would the Balassa-Samuelson effect predict for China and India over the next twenty years? What could cause the prediction to fail?",
   "a": "<p><b>The effect:</b> high productivity growth in tradables raises wages economy-wide. Nontradables (services) are labour-intensive and cannot import productivity, so their prices rise. The price level rises with income per capita.</p>\n<p><b>Prediction:</b> China's and India's price levels and <b>real exchange rates rise</b> toward richer-country levels, either through nominal appreciation or through domestic inflation above foreign inflation.</p>\n<p><b>Could fail if:</b></p>\n<ul>\n<li>tradables productivity growth stalls,</li>\n<li>productivity gains are not passed to wages,</li>\n<li>wage growth is held down or the exchange rate is managed,</li>\n<li>measurement and basket differences distort the comparison.</li>\n</ul>"
  },
  {
   "id": "t4-g2-9",
   "topics": [
    "w3"
   ],
   "src": "G2",
   "type": "open",
   "q": "In the monetary approach, a rise in the domestic interest rate depreciates the currency. In the asset market approach, it appreciates the currency. Reconcile these two results.",
   "a": "<p>Ask <b>why the rate rose</b> (Fisher effect).</p>\n<ul>\n<li><b>Monetary tightening with sticky prices</b> (real rate rises): investors move into domestic assets → currency <b>appreciates</b> in the short run. (Asset market approach.)</li>\n<li><b>Higher expected inflation:</b> nominal rate rises one-for-one (R − R* = expected inflation differential), real rate unchanged, price level will be higher → by relative PPP the currency <b>depreciates</b>. (Monetary approach.)</li>\n</ul>\n<p>The two results answer different cases and different horizons.</p>"
  },
  {
   "id": "t4-g1-10",
   "topics": [
    "w2"
   ],
   "src": "G1",
   "type": "open",
   "q": "A US investor can earn 5% on a dollar deposit or 3% on a euro deposit. The euro is expected to appreciate by 4% against the dollar. Which deposit offers the higher expected dollar return? Explain the calculation and the risk.",
   "a": "<p>Expected dollar return on euros = R€ + expected euro appreciation = 3% + 4% = <b>7%</b> (exactly 1.03 × 1.04 − 1 = 7.12%).</p>\n<p>7% > 5%, so the <b>euro deposit wins by about 2 points</b>.</p>\n<p>Check: R$ − R€ − expected dollar depreciation = 5 − 3 − 4 = −2 (negative → euro deposit pays more).</p>\n<p><b>Risk:</b> the 4% is only an expectation; nothing locks it in (uncovered position). If the euro appreciates by less than 2%, the dollar deposit wins; if the euro falls, the investor can lose money.</p>"
  },
  {
   "id": "t4-g1-11",
   "topics": [
    "w2"
   ],
   "src": "G1",
   "type": "open",
   "q": "The Fed raises interest rates, but the dollar depreciates immediately afterward. Why might this happen? Distinguish an anticipated rate increase from unexpected information about future monetary policy.",
   "a": "<p>Interest parity: R$ = R€ + (E<sup>e</sup> − E)/E; today's spot rate E is what adjusts.</p>\n<ul>\n<li>An <b>anticipated</b> hike is already priced in, so it moves nothing when it happens.</li>\n<li><b>New information</b> moves E. If the Fed signals fewer or slower future hikes than expected (forward guidance), investors revise expected future rates and the expected exchange rate; the return on dollar assets falls relative to the alternative → the dollar depreciates today.</li>\n</ul>\n<p><b>Course example:</b> ECB and Fed both delivered the expected 25bp hike and EURUSD still fell 1.12%: the surprise relative to expectations moved the rate, not the hike itself.</p>"
  },
  {
   "id": "t5-g1-1",
   "topics": [
    "w2",
    "w4"
   ],
   "src": "G1",
   "type": "open",
   "q": "A US company must pay a European supplier €500,000 in three months. Which exchange rate movement would increase its dollar costs? How could a forward contract protect it, and what benefit would it give up?",
   "a": "<p>It owes euros, so it is hurt if the <b>euro appreciates</b>. Dollar cost = 500,000 × rate at payment.</p>\n<p><b>Forward:</b> agree now to buy €500,000 in 3 months at forward rate F. Cost is known today: 500,000 × F.<br>Example F = $1.20 → locked at $600,000. If spot ends at $1.25, unhedged cost = $625,000, so the forward saves $25,000.</p>\n<p><b>Given up:</b> the gain from a favourable move. If spot ends at $1.15, unhedged = $575,000 and the hedger pays $25,000 more. Hedging removes risk in both directions.</p>\n<p>Course parallel (Best Buy): unhedged = +$5.50 or −$3.50 per radio depending on the yen; a 30-day forward locks in $3.70.</p>"
  },
  {
   "id": "t5-c-premium",
   "topics": [
    "w4"
   ],
   "src": "Concept",
   "type": "open",
   "q": "How do you calculate the forward premium on a foreign currency? Spot is $1.00/SFr and forward is $1.02/SFr: what is it?",
   "a": "<p><b>Forward premium = (F − S) / S</b>, with rates in domestic currency per foreign unit.</p>\n<p>Positive = forward <b>premium</b>; negative = forward <b>discount</b>.</p>\n<p>(1.02 − 1.00) / 1.00 = <b>+2%</b>: the franc is at a 2% forward premium.</p>"
  },
  {
   "id": "t5-c-covered",
   "topics": [
    "w4"
   ],
   "src": "Concept",
   "type": "open",
   "q": "Define the covered return on a foreign investment, the covered interest differential, and covered interest parity (CIP).",
   "a": "<ul>\n<li><b>Covered return</b> ≈ foreign interest rate + forward premium (the forward premium is the gain or loss from locking in the conversion back).</li>\n<li><b>Covered interest differential</b> = covered foreign return − domestic return. Positive → the foreign investment is better after cover.</li>\n<li><b>CIP:</b> the differential is zero, so domestic rate ≈ foreign rate + forward premium. A higher foreign rate must come with a forward <b>discount</b> on the foreign currency.</li>\n</ul>"
  },
  {
   "id": "t5-c-arbitrage",
   "topics": [
    "w4"
   ],
   "src": "Concept",
   "type": "open",
   "q": "The covered interest differential favours the foreign country. Walk through covered interest arbitrage and explain what it does to rates.",
   "a": "<ol>\n<li>Borrow at home.</li>\n<li>Convert to foreign currency at spot.</li>\n<li>Invest abroad.</li>\n<li>Sell the foreign proceeds forward.</li>\n</ol>\n<p>Essentially riskless (as long as nobody defaults). The flows push toward CIP: <b>foreign rate falls, domestic rate rises</b>, and spot/forward rates move to close the gap.</p>"
  },
  {
   "id": "t5-c-worked",
   "topics": [
    "w4"
   ],
   "src": "Concept",
   "type": "open",
   "q": "US rate 3%, British rate 4%, spot $1.50/£, forward $1.50/£. What is the covered return in Britain, the covered differential, and what forward rate would CIP require?",
   "a": "<p>Forward premium = 0, so covered British return = 4% + 0% = <b>4%</b> vs 3% at home → <b>+1 point</b> covered advantage for Britain.</p>\n<p>CIP requires the pound at a forward <b>discount</b> of about 1%: forward ≈ <b>$1.485/£</b>.</p>"
  },
  {
   "id": "t5-c-uip",
   "topics": [
    "w4"
   ],
   "src": "Concept",
   "type": "open",
   "q": "State uncovered interest parity (UIP). How does it differ from CIP, and what does the evidence say about each?",
   "a": "<p><b>UIP:</b> domestic rate ≈ foreign rate + <b>expected</b> appreciation of the foreign currency, (E<sup>e</sup> − S)/S.</p>\n<p>Same as CIP but with the <b>expected future spot rate</b> instead of the forward rate. Expectations are not observable, so UIP is harder to test.</p>\n<p><b>Evidence:</b> CIP held closely for major currencies with free capital flows, with larger deviations in crises and under post-crisis bank regulation. UIP holds much less tightly.</p>"
  },
  {
   "id": "t5-mcq-01",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "A person is exposed to exchange-rate risk when:",
   "options": [
    "They exchange currencies only in the spot market",
    "Their income, wealth, or net worth can change because of unpredictable future exchange-rate movements",
    "They invest only in domestic assets",
    "They know exactly what the future exchange rate will be"
   ],
   "correct": 1,
   "explain": "Unpredictable exchange-rate changes can alter a person's income, wealth, or net worth."
  },
  {
   "id": "t5-mcq-02",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Which statement correctly distinguishes hedging from speculation?",
   "options": [
    "Hedging increases exchange-rate exposure, while speculation eliminates it",
    "Hedging and speculation both eliminate exchange-rate risk",
    "Hedging reduces or eliminates an existing exposure, while speculation deliberately takes or maintains an exposed position",
    "Speculation can only be conducted through forward contracts"
   ],
   "correct": 2,
   "explain": "Hedging reduces or eliminates a foreign-currency exposure; speculation means taking or keeping a net position exposed to currency movements."
  },
  {
   "id": "t5-mcq-03",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "An investor holding a net asset position in a foreign currency is described as:",
   "options": [
    "Short the foreign currency",
    "Long the foreign currency",
    "Covered",
    "At parity"
   ],
   "correct": 1,
   "explain": "A net foreign-currency asset position is long; a net liability position is short."
  },
  {
   "id": "t5-mcq-04",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "What is a forward foreign exchange contract?",
   "options": [
    "An agreement to exchange currencies immediately at a predetermined rate",
    "An agreement to exchange currencies in the future at whatever spot rate exists then",
    "An agreement made today to exchange currencies on a future date at an exchange rate established today",
    "An agreement that gives the holder the right, but not the obligation, to exchange currencies"
   ],
   "correct": 2,
   "explain": "Agreed now, currencies exchanged in the future, rate fixed now. (The \"right but not obligation\" option describes an option contract.)"
  },
  {
   "id": "t5-mcq-05",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Which statement about the forward exchange rate and the future spot exchange rate is correct?",
   "options": [
    "They must always be equal",
    "The forward rate is known today, whereas the future spot rate is uncertain today",
    "The future spot rate is known today, whereas the forward rate is uncertain",
    "A forward contract automatically adjusts to the future spot rate"
   ],
   "correct": 1,
   "explain": "The forward rate is agreed today; the future spot rate can end up above, below, or equal to it."
  },
  {
   "id": "t5-mcq-06",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "A U.S. company must pay £500,000 to a British supplier in three months. How could it hedge using the forward market?",
   "options": [
    "Sell £500,000 forward",
    "Buy £500,000 forward",
    "Buy dollars forward",
    "Wait three months and purchase pounds in the spot market"
   ],
   "correct": 1,
   "explain": "A future pound liability is offset by agreeing now to buy pounds forward."
  },
  {
   "id": "t5-mcq-07",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "A U.S. company expects to receive €2 million from a European customer in 90 days. Which forward position would hedge its exposure?",
   "options": [
    "Buy €2 million forward",
    "Sell €2 million forward",
    "Borrow €2 million today",
    "Buy additional euro-denominated assets"
   ],
   "correct": 1,
   "explain": "A future euro receivable is hedged by selling the euros forward."
  },
  {
   "id": "t5-mcq-08",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "A speculator believes the British pound will depreciate substantially over the next three months. Which position is consistent with this?",
   "options": [
    "Buy pounds forward",
    "Sell pounds forward",
    "Buy pounds spot and hold them",
    "Take a long position in pounds"
   ],
   "correct": 1,
   "explain": "Selling pounds forward lets the speculator buy them more cheaply in the spot market later and deliver them at the higher forward price."
  },
  {
   "id": "t5-mcq-09",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Which statement correctly describes a covered international investment?",
   "options": [
    "The investor waits to use the future spot rate",
    "The investor eliminates exchange-rate exposure by locking in the future currency conversion using a forward contract",
    "The investor does not convert currencies",
    "The investor is guaranteed to earn more than on a domestic investment"
   ],
   "correct": 1,
   "explain": "A forward contract locks in the rate at which the foreign investment's proceeds are converted back into the home currency."
  },
  {
   "id": "t5-mcq-10",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "An uncovered international investment differs from a covered investment primarily because:",
   "options": [
    "It contains no foreign financial asset",
    "It must involve borrowing",
    "The future proceeds are converted using the future spot rate rather than a forward rate locked in today",
    "It has no exchange-rate risk"
   ],
   "correct": 2,
   "explain": "The conversion is exposed to the future spot rate, which is unknown when the investment is made."
  },
  {
   "id": "t5-mcq-11",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "The forward premium on a foreign currency is based on:",
   "options": [
    "The difference between domestic and foreign inflation",
    "The proportionate difference between its forward exchange rate and current spot exchange rate",
    "The difference between expected and actual future spot rates",
    "Only the foreign country's interest rate"
   ],
   "correct": 1,
   "explain": "Forward premium = (F − S) / S, the proportionate difference between the current forward and spot values."
  },
  {
   "id": "t5-mcq-12",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "The spot rate is $1.00/SFr and the forward rate is $1.02/SFr. The Swiss franc is:",
   "options": [
    "At a forward discount",
    "At a forward premium",
    "At uncovered interest parity",
    "Depreciating by exactly 2% in the spot market"
   ],
   "correct": 1,
   "explain": "The franc is worth more dollars forward ($1.02) than spot ($1.00): a 2% forward premium."
  },
  {
   "id": "t5-mcq-13",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "A U.S. investor compares a domestic investment with a covered British investment. The covered interest differential is positive in favour of Britain. This means:",
   "options": [
    "The domestic investment provides the higher covered return",
    "The British investment provides the higher covered return",
    "The investor necessarily faces greater exchange-rate risk by investing in Britain",
    "Covered interest parity already holds"
   ],
   "correct": 1,
   "explain": "A positive covered interest differential means the covered foreign investment offers the higher return. It is covered, so there is no extra exchange-rate risk."
  },
  {
   "id": "t5-mcq-14",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "What is covered interest arbitrage?",
   "options": [
    "Investing abroad while deliberately remaining exposed to exchange-rate risk",
    "Exploiting a covered interest differential using spot and forward currency transactions together with investments or borrowing",
    "Predicting future exchange rates and buying currency options",
    "Investing only in currencies with high interest rates"
   ],
   "correct": 1,
   "explain": "It is essentially riskless as long as nobody defaults on the contracts."
  },
  {
   "id": "t5-mcq-15",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "British 90-day rates are 4% and U.S. 90-day rates are 3%. The pound has no forward premium or discount. What opportunity exists?",
   "options": [
    "Covered investment in Britain offers a higher return",
    "Covered investment in the United States offers a higher return",
    "Both investments necessarily earn exactly the same return",
    "The pound must immediately appreciate in the spot market"
   ],
   "correct": 0,
   "explain": "Britain pays 4% vs 3%, with no currency gain or loss on the forward: a 1 percentage-point covered advantage."
  },
  {
   "id": "t5-mcq-16",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Under covered interest parity, if the British interest rate is higher than the comparable U.S. rate, the pound should generally:",
   "options": [
    "Trade at a forward premium sufficient to reinforce the interest advantage",
    "Trade at a forward discount that offsets the interest advantage",
    "Have identical spot and forward exchange rates",
    "Appreciate in the future by exactly the interest differential"
   ],
   "correct": 1,
   "explain": "The forward discount on the pound offsets the higher British rate, removing the arbitrage opportunity."
  },
  {
   "id": "t5-mcq-17",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Many investors exploit a covered interest arbitrage opportunity by moving funds from U.S. investments into British investments. Which pressures should occur?",
   "options": [
    "U.S. interest rates fall and British interest rates rise",
    "U.S. interest rates rise and British interest rates fall",
    "Both countries' interest rates must rise",
    "Neither country's interest rate is affected"
   ],
   "correct": 1,
   "explain": "Funds leaving the U.S. push U.S. rates up; funds flowing into British assets push British rates down, closing the differential."
  },
  {
   "id": "t5-mcq-18",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "What is the key difference between covered interest parity (CIP) and uncovered interest parity (UIP)?",
   "options": [
    "CIP uses the current forward exchange rate, while UIP involves the expected future spot exchange rate",
    "CIP uses the expected future spot rate, while UIP uses the forward rate",
    "UIP eliminates exchange-rate risk whereas CIP does not",
    "There is no difference; they are two names for the same relationship"
   ],
   "correct": 0,
   "explain": "CIP: forward rate (observable, locked in). UIP: expected future spot rate (unobservable, risk remains)."
  },
  {
   "id": "t5-mcq-19",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Why is uncovered interest parity more difficult to test empirically than covered interest parity?",
   "options": [
    "Current spot exchange rates cannot be observed",
    "Interest rates cannot be observed",
    "Investors' expected future spot exchange rates cannot be directly observed",
    "Forward exchange rates cannot be observed"
   ],
   "correct": 2,
   "explain": "Spot rates, forward rates and market interest rates are observable; expectations are not."
  },
  {
   "id": "t5-mcq-20",
   "topics": [
    "w4"
   ],
   "src": "MCQ",
   "type": "mcq",
   "q": "Which statement best reflects the empirical evidence in Chapter 18?",
   "options": [
    "Both covered and uncovered interest parity always hold exactly",
    "CIP has generally held relatively closely for major currencies with liberalized capital flows (with larger deviations in crises and under newer banking constraints); UIP holds much less tightly",
    "Uncovered interest parity performs better empirically than covered interest parity",
    "Neither relationship has any empirical usefulness"
   ],
   "correct": 1,
   "explain": "CIP is close for major currencies; UIP is a rougher empirical approximation."
  },
  {
   "id": "t6-g1-5",
   "topics": [
    "w2"
   ],
   "src": "G1",
   "type": "open",
   "q": "A central bank maintains a fixed exchange rate, but market pressure is pushing its currency toward depreciation. Which currency should it buy and which sell? What happens to its reserves, and why may this be hard to sustain?",
   "a": "<p>It <b>buys its own currency and sells foreign currency</b> (usually the currency it pegs to). Its FX <b>reserves fall</b> with each sale.</p>\n<p><b>Hard to sustain:</b></p>\n<ul>\n<li>Reserves are limited; with a fundamental disequilibrium, financing only delays adjustment (Mexico 1994: reserves ~$30bn → $6bn, then the peso fell ~33%).</li>\n<li>Without sterilization the money supply shrinks, raising rates and hurting output.</li>\n</ul>\n<p>Eventually the bank must adjust policy, devalue, or float.</p>"
  },
  {
   "id": "t10-g5-1",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "What distinguishes a continuous market from a call market?",
   "a": "<ul>\n<li><b>Continuous:</b> trade any time it is open; a trade executes as soon as buyer and seller agree (NYSE, Nasdaq, forex, futures).</li>\n<li><b>Call:</b> orders accumulate; when the market is \"called\", everything executes at once at the <b>single price</b> that matches the most buyers and sellers.</li>\n</ul>\n<p><b>Trade-off:</b> call markets are better at <b>price discovery</b> (all orders in before the price is set); continuous markets are better at <b>flexibility</b> (trade exactly when you need to).</p>"
  },
  {
   "id": "t10-g5-2",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "Why does a continuous market still run a single call at the open?",
   "a": "<p>Overnight, orders pile up and information accumulates. A call uses all of them together to set <b>one fair opening price</b> before switching to continuous trading. It borrows the call mechanism's price-discovery strength exactly when it is most needed.</p>"
  },
  {
   "id": "t10-g5-3",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "What separates a dealer market from an order-driven market?",
   "a": "<ul>\n<li><b>Dealer (quote-driven):</b> a dealer trades for own account, quotes bid and ask, profits from the <b>spread</b>; dealers provide liquidity and set the price.</li>\n<li><b>Order-driven (auction):</b> no dealer; price emerges from traders' competing <b>limit orders</b> in an order book. Precedence rules decide who trades; pricing rules decide at what price.</li>\n</ul>\n<p>Example: sells at $50.10, $50.05, $50.02; buys at $50.00, $49.95. A new buy at $50.02 matches the best sell instantly.</p>\n<p>Most real markets are <b>hybrids</b> (NYSE mostly order-driven with designated market makers; Nasdaq began as dealer, now displays public limit orders). A <b>broker</b> differs from a dealer: never takes the other side or risks own capital.</p>"
  },
  {
   "id": "t10-g5-4",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "Why does market price differ from fundamental value?",
   "a": "<ul>\n<li><b>Market value</b>: the clearing price observed now, an observable fact.</li>\n<li><b>Fundamental value</b>: risk-adjusted expected present value of all future cash flows; nobody knows it for sure, it is always an estimate.</li>\n</ul>\n<p>Prices drift from fundamental value because of <b>uninformed (noise) traders</b> and because values change constantly with news. Markets close the gap through informed traders trading on their estimates.</p>"
  },
  {
   "id": "t10-g5-5",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "Why might an informed trader be correct about value yet still lose money in the short run?",
   "a": "<p>Being right ≠ profiting. Example: you value an asset at €60, it trades at €50, you buy; noise traders panic-sell on a rumour and it falls to €40. Right in the long run, losing in the short run.</p>\n<p>Prices can move further away before the market corrects, so profiting takes <b>capital and risk management</b> to survive until prices converge.</p>"
  },
  {
   "id": "t10-g5-6",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "What distinguishes a value trader from a news trader?",
   "a": "<ul>\n<li><b>Value traders</b> estimate <b>fundamental values</b> (sales, costs, management, rates); buy if undervalued, sell if overvalued. Large, pyramid-shaped organisations with layers of review → <b>slow</b>, but estimate well; liquidity providers of last resort.</li>\n<li><b>News traders</b> estimate <b>how new information will change prices</b>. Need speed (flat organisations, headline-reading algorithms); usually right on direction, poor on size; most common mistake: trading on <b>stale news</b>.</li>\n</ul>"
  },
  {
   "id": "t10-g5-7",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "Why does informed trading depend on uninformed traders to remain profitable?",
   "a": "<p>Trading among the informed is <b>zero-sum</b>; someone must be on the losing side. Informed trading pays only when trading with the <b>uninformed</b>, and more uninformed traders → more profit.</p>\n<p>Reinforcing loop: more uninformed → more profit for informed → more informed trading → more informative prices.</p>\n<p>Resolves \"if prices are informative, why trade?\": uninformed traders keep pushing prices slightly away from fundamental value, leaving profit for the informed.</p>"
  },
  {
   "id": "t10-g5-8",
   "topics": [
    "w6"
   ],
   "src": "G5",
   "type": "open",
   "q": "What is the trade-off between liquidity and informative prices?",
   "a": "<p>Informative prices help allocate capital, but come from informed trading, which raises <b>adverse-selection risk</b> for everyone else. Market makers respond by <b>widening spreads</b> → less liquidity.</p>\n<p>Reducing informed trading (e.g. restricting insider trading) restores liquidity but makes prices less informative.</p>\n<p><b>Public information</b> helps: it lowers the cost of being informed and cuts informed traders' profits from the uninformed.</p>"
  },
  {
   "id": "t14-c-orderflow",
   "topics": [
    "w8"
   ],
   "src": "Concept",
   "type": "open",
   "q": "What is order flow, and what did Evans & Lyons (2002) find about it?",
   "a": "<p><b>Order flow</b> = net signed trading pressure (buyer-initiated minus seller-initiated trades).</p>\n<p>Lyons (2001): macro models assume everyone has the same information and reads it the same way; relax either and trading reveals information.</p>\n<ul>\n<li>Macro variables explain very little daily: interest differentials ≤1% of daily DM/$ and ¥/$ moves.</li>\n<li><b>Evans & Lyons (2002):</b> order flow explains ~<b>64%</b> of daily USD/DEM and ~<b>46%</b> of USD/JPY changes.</li>\n<li>Price impact ≈ <b>+0.5% per $1bn</b> of net dollar buying.</li>\n</ul>"
  },
  {
   "id": "t14-disc-1",
   "topics": [
    "w8"
   ],
   "src": "Disc",
   "type": "open",
   "q": "Causality: does order flow cause exchange-rate movements, or vice versa?",
   "a": "<p><b>Both directions matter.</b></p>\n<ul>\n<li><b>Trading moves prices:</b> trades carry information; dealers learn from them (Payne 2003; Evans & Lyons 2002). But a high R² shows association, not one-way causality.</li>\n<li><b>Prices trigger trading:</b> falling prices trigger selling that amplifies the fall. <b>Osler (2005)</b>: trends accelerate around stop-loss clusters, stronger and longer-lasting than take-profit orders. <b>Sterling flash event, Oct 2016</b>: pound −~9% vs dollar then largely recovered; BIS linked it to options hedging, stop-losses and thin liquidity.</li>\n</ul>\n<p><b>Conclusion:</b> causation runs both ways, so causal inference has limits.</p>"
  },
  {
   "id": "t14-disc-2",
   "topics": [
    "w8"
   ],
   "src": "Disc",
   "type": "open",
   "q": "Macroeconomic fundamentals: can order flow replace traditional macroeconomic explanations?",
   "a": "<p><b>No, they are complementary: order flow is the messenger, not the rival.</b></p>\n<ul>\n<li><b>Messenger view</b> (Evans & Lyons): fundamentals feed through order flow to the rate; order flow is the <i>proximate</i> cause, fundamentals the underlying one. Adding order flow makes the interest-differential effect significant again.</li>\n<li><b>Love & Payne (2008):</b> roughly ⅓ to ⅔ of the effect of public macro news travels through trading.</li>\n<li><b>Rime, Sarno & Sojli (2010):</b> order flow forecasts next-day rates (out-of-sample Sharpe 1.06 vs −1.27 random walk): \"votes backed by money, not polls\".</li>\n</ul>\n<p><b>Limits:</b> Evans & Lyons fit is same-day (explains, doesn't forecast); Rime et al. use one year and one platform; if hedging and liquidity trades count as fundamentals, the view is hard to disprove.</p>\n<p><b>Summary:</b> fundamentals are what moves currencies; order flow is how the information reaches prices.</p>"
  },
  {
   "id": "t14-disc-3",
   "topics": [
    "w8"
   ],
   "src": "Disc",
   "type": "open",
   "q": "Persistence: are order-flow effects temporary or permanent?",
   "a": "<p><b>It depends on the mechanism, not volume alone.</b> Lyons (2001):</p>\n<ul>\n<li><b>Payoff (fundamental) information</b> → potentially <b>persistent</b>.</li>\n<li><b>Dealer inventory effects</b> → usually <b>temporary</b> (reverse as inventories rebalance).</li>\n<li><b>Portfolio-balance effects</b> → potentially <b>persistent</b> (required risk compensation changes).</li>\n</ul>\n<p><b>Evidence:</b> Berger et al. (2008): link stronger at short horizons, weaker longer, without proving full reversal. Breedon & Vitale (2010): portfolio-balance explains much of it. Froot & Ramadorai (2005): institutional flows correlate with transitory expected-return shocks, not permanent intrinsic-value shocks. Not contradictory: each studies different trading.</p>\n<p><b>Limits:</b> institutional flows ≠ all FX trading; the split depends on model assumptions; a lasting change need not mean private information. Long-run, rates re-anchor to PPP.</p>"
  },
  {
   "id": "w1-l1-01",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "The balance of payments records economic transactions between:",
   "options": [
    "A country's citizens and foreign citizens, by nationality",
    "Residents of a country (households and firms, whatever their nationality) and the rest of the world",
    "Only the government of a country and foreign governments",
    "Only firms that export goods and the rest of the world"
   ],
   "correct": 1,
   "explain": "Residency, not nationality, decides what is recorded: a foreign-owned firm resident in the country counts as a resident."
  },
  {
   "id": "w1-l1-02",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "In the balance of payments, a credit (+) entry is recorded for:",
   "options": [
    "An item for which the country must pay a foreigner, creating demand for foreign currency",
    "An item for which the country must be paid, creating a supply of foreign currency",
    "Any purchase of a foreign asset by a resident",
    "Any import of goods or services"
   ],
   "correct": 1,
   "explain": "A credit is anything the country gets paid for (exports, selling assets to foreigners); it sets up a payment into the country and so a supply of foreign currency. Debits create demand for foreign currency."
  },
  {
   "id": "w1-l1-03",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Which of these is recorded in the capital account (not the current or financial account)?",
   "options": [
    "Exports of services",
    "Dividends received from foreign shares",
    "The sale of a patent or trademark to a foreign firm",
    "A resident buying foreign government bonds"
   ],
   "correct": 2,
   "explain": "The capital account records capital transfers and acquisitions/disposals of non-produced, non-financial assets such as patents, trademarks and copyrights. Dividends are primary income (current account); bonds are the financial account."
  },
  {
   "id": "w1-l1-04",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "The current account includes:",
   "options": [
    "Net exports of goods and services, net primary income and net current transfers",
    "Only exports and imports of goods",
    "Flows of financial assets and official reserves",
    "Capital transfers such as debt forgiveness"
   ],
   "correct": 0,
   "explain": "Current account = net exports (goods & services) + net primary income (income, interest, dividends) + net current transfers (no counterpart, private or public)."
  },
  {
   "id": "w1-l1-05",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "A US resident imports a $1,000 fax machine from Olivetti, which deposits the check in a US bank. How is this recorded in the US balance of payments?",
   "options": [
    "Current account −$1,000; financial account +$1,000 (US asset sale)",
    "Current account +$1,000; financial account −$1,000",
    "Capital account −$1,000; financial account +$1,000",
    "Only the current account changes, by −$1,000"
   ],
   "correct": 0,
   "explain": "Double entry: the import is a current-account debit, and the bank deposit now owned by Olivetti is a US asset sold to a foreigner, a financial-account credit."
  },
  {
   "id": "w1-l1-06",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "US banks forgive a $5,000 debt owed by the government of Bygonia. How is this recorded in the US balance of payments?",
   "options": [
    "Current account −$5,000; financial account +$5,000",
    "Capital account −$5,000 (transfer payment); financial account +$5,000 (reduction in claims on Bygonia)",
    "Financial account −$5,000; capital account +$5,000",
    "It is not recorded because no money changes hands"
   ],
   "correct": 1,
   "explain": "Debt forgiveness is a capital transfer (capital account debit); the banks' claims on Bygonia fall, which counts as a US asset sale (financial account credit)."
  },
  {
   "id": "w1-l1-07",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Interest and dividends earned on a country's foreign assets are recorded in:",
   "options": [
    "The financial account, together with the principal",
    "The capital account",
    "The current account (primary income)",
    "Official reserves"
   ],
   "correct": 2,
   "explain": "The financial account reports only the principal amounts of assets traded; the earnings on them go in the current account."
  },
  {
   "id": "w1-l1-08",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Which transaction is a financial inflow (credit) for the US?",
   "options": [
    "A US resident buys shares of a foreign company",
    "A foreign resident increases her holdings of US bonds",
    "A US bank lends to a foreign firm",
    "A foreign resident sells US bonds she owned"
   ],
   "correct": 1,
   "explain": "Foreigners buying domestic assets means the country receives money: a credit. Residents buying foreign assets, or foreigners selling domestic assets, are debits (outflows)."
  },
  {
   "id": "w1-l1-09",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Since national saving S = I_d + I_f, a country's current account balance equals:",
   "options": [
    "Domestic investment minus national saving",
    "National saving minus domestic investment (net foreign investment)",
    "Government saving minus private saving",
    "Exports minus domestic investment"
   ],
   "correct": 1,
   "explain": "CA = I_f = S − I_d: the part of national saving not invested at home is lent abroad. A surplus makes the country a net lender to the rest of the world."
  },
  {
   "id": "w1-l1-10",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "With national expenditure E = C + I_d + G, the current account is approximately:",
   "options": [
    "Y + E",
    "E − Y",
    "Y − E, i.e. X − M",
    "C − G"
   ],
   "correct": 2,
   "explain": "From Y = E + X − M, CA ≈ X − M = Y − E: the gap between national product and national spending."
  },
  {
   "id": "w1-l1-11",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "A country wants to reduce its current account deficit but its GDP (Y) cannot rise much. By CA ≈ Y − E, what has to happen?",
   "options": [
    "National expenditure E must fall (e.g. fewer imports, more exports)",
    "National expenditure E must rise",
    "Official reserves must rise",
    "Nothing: the current account is always balanced"
   ],
   "correct": 0,
   "explain": "Reducing a CA deficit means raising Y relative to E; if Y can't rise much, E must fall."
  },
  {
   "id": "w1-l1-12",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "The official settlements (overall) balance B = CA + FA (private financial account). If B is in surplus, then:",
   "options": [
    "The country's official reserve assets fall",
    "The country accumulates official reserve assets (or foreign official holdings of its assets fall)",
    "The current account must also be in surplus",
    "The financial account must be in deficit"
   ],
   "correct": 1,
   "explain": "B + OR = 0, so any overall surplus is matched by official reserve flows: the country's reserves rise or foreign official holdings of its assets fall. A deficit is the reverse."
  },
  {
   "id": "w1-l1-13",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Using the course's US figures for 2021 ($bn): exports 2,533; imports 3,394; income received 1,091; income paid 916; net unilateral transfers −136. What is the current account balance?",
   "options": [
    "−861",
    "−822",
    "−686",
    "+175"
   ],
   "correct": 1,
   "explain": "2,533 − 3,394 + 1,091 − 916 − 136 = −822. (−861 is only the goods and services balance.)"
  },
  {
   "id": "w1-l1-14",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Which pair of terms describes flows rather than stocks?",
   "options": [
    "Creditor / debtor",
    "Lender / borrower",
    "Net international investment position",
    "Stock of foreign assets"
   ],
   "correct": 1,
   "explain": "A nation is a lender or borrower according to its current account over a period (flows), and a creditor or debtor according to its net stock of foreign assets (stocks), recorded in the international investment position."
  },
  {
   "id": "w1-l1-15",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "In 2021 the US had a current account of about −$822bn and a net international investment position of about −$18,101bn. The US was therefore:",
   "options": [
    "A net lender and a net creditor",
    "A net borrower and a net creditor",
    "A net borrower and a net debtor",
    "A net lender and a net debtor"
   ],
   "correct": 2,
   "explain": "CA deficit → net borrower (flow); negative net investment position → net debtor (stock)."
  },
  {
   "id": "w1-l1-16",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Why does the balance of payments separate official international reserves from private financial flows?",
   "options": [
    "Because official reserves are not real assets",
    "To focus on the monetary task of regulating currency values",
    "Because official reserves are always in surplus",
    "Because all government assets are counted as reserves"
   ],
   "correct": 1,
   "explain": "Official reserves are money-like assets held by monetary authorities and accepted between them; separating them shows how the authorities act on the currency's value. Non-monetary government assets stay in the private category."
  },
  {
   "id": "w2-g1-01",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "EUR/USD is quoted in direct (American) terms at $1.25 per euro. The same rate in indirect (European) terms is:",
   "options": [
    "€1.25 per dollar",
    "€0.80 per dollar",
    "$0.80 per euro",
    "€0.25 per dollar"
   ],
   "correct": 1,
   "explain": "Indirect terms are the inverse: 1 / 1.25 = €0.80 per dollar. Direct terms = dollars per unit of foreign currency."
  },
  {
   "id": "w2-g1-02",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "The pound moves from $1.50 to $1.25. What happens to the dollar price of a £50 sweater, with UK prices unchanged?",
   "options": [
    "It rises from $75.00 to $87.50",
    "It falls from $75.00 to $62.50",
    "It stays at $75.00",
    "It falls from $75.00 to $40.00"
   ],
   "correct": 1,
   "explain": "£50 × $1.25 = $62.50. The pound has depreciated, so UK exports get cheaper for Americans."
  },
  {
   "id": "w2-g1-03",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "An appreciation of a country's currency, other things equal:",
   "options": [
    "Lowers the relative price of its exports and raises the relative price of its imports",
    "Raises the relative price of its exports and lowers the relative price of its imports",
    "Leaves relative prices unchanged",
    "Raises the prices of both its exports and imports"
   ],
   "correct": 1,
   "explain": "Appreciation makes exports dearer for foreigners and imports cheaper at home; depreciation does the reverse."
  },
  {
   "id": "w2-g1-04",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Which participant sits at the center of the foreign exchange market?",
   "options": [
    "Central banks",
    "Commercial banks",
    "Retail tourists",
    "Stock exchanges"
   ],
   "correct": 1,
   "explain": "Almost every sizable international transaction debits and credits bank accounts, so most FX trades exchange bank deposits. Central banks trade little volume but are watched closely for policy clues."
  },
  {
   "id": "w2-g1-05",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "The US dollar is on one side of about 88% of all FX trades (April 2019), and currency shares add up to 200%. Why?",
   "options": [
    "The dollar is a vehicle currency, and each trade involves two currencies",
    "US law requires FX trades to settle in dollars",
    "Only US banks are allowed to deal in foreign exchange",
    "The figures are double-counted by mistake"
   ],
   "correct": 0,
   "explain": "Banks trading francs for yen usually go via the dollar, which is cheaper than finding a direct counterparty. A vehicle currency denominates contracts between parties who don't live in the issuing country. Each trade has two currencies, so shares sum to 200%."
  },
  {
   "id": "w2-g1-06",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Average daily global FX trading in April 2019, and the largest trading location, were:",
   "options": [
    "$600 billion; the United States",
    "$6.6 trillion; the United Kingdom",
    "$6.6 trillion; Japan",
    "$1.37 trillion; the United Kingdom"
   ],
   "correct": 1,
   "explain": "Daily trading grew from $600bn (1989) to $6.6tn (2019). By location: UK $3.58tn, US $1.37tn, Japan $376bn per day."
  },
  {
   "id": "w2-g1-07",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "A euro sells for $1.10 in New York and $1.20 in London. What does arbitrage do?",
   "options": [
    "Nothing, because the markets are in different countries",
    "Traders buy euros in New York and sell them in London until the gap closes",
    "Traders buy euros in London and sell them in New York",
    "The central bank must intervene to close the gap"
   ],
   "correct": 1,
   "explain": "Buy where it's cheap, sell where it's dear: €1m bought for $1.1m and sold for $1.2m earns $100,000. The extra demand in New York and supply in London close the gap within moments."
  },
  {
   "id": "w2-g1-08",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "A currency swap is:",
   "options": [
    "The right, but not the obligation, to buy currency at a set rate",
    "A spot sale of a currency combined with a forward repurchase",
    "An exchange-traded promise to deliver currency on a specified date",
    "Two simultaneous spot trades in different markets"
   ],
   "correct": 1,
   "explain": "Swap = spot sale + forward repurchase (Toyota example). Futures are exchange-traded delivery promises; options give a right but not an obligation."
  },
  {
   "id": "w2-g1-09",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "In currency options, a put option:",
   "options": [
    "Fixes the rate at which you can buy a currency",
    "Fixes the rate at which you can sell a currency",
    "Obliges you to sell the currency at expiration",
    "Is traded only on the spot market"
   ],
   "correct": 1,
   "explain": "A put fixes a selling rate, a call fixes a buying rate, up to the expiration date. Forwards, swaps, futures and options are all financial derivatives."
  },
  {
   "id": "w2-g1-10",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Best Buy sells a radio for $100 and owes ¥9,000 per radio in 30 days. The 30-day forward rate is $0.0107 per yen. Its locked-in profit per radio is:",
   "options": [
    "$5.50",
    "$3.70",
    "−$3.50",
    "$9.63"
   ],
   "correct": 1,
   "explain": "Cost = 9,000 × $0.0107 = $96.30, so profit = $3.70 whatever the spot rate does. Unhedged it would be $5.50 at $0.0105 or a $3.50 loss at $0.0115."
  },
  {
   "id": "w2-g1-11",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "The dollar interest rate is 10%, the euro rate 5%, the spot rate $1.10/€ and the expected rate in a year $1.165/€. The expected dollar return on a euro deposit is about:",
   "options": [
    "5%",
    "10%",
    "11%",
    "16.5%"
   ],
   "correct": 2,
   "explain": "R€ + (Eᵉ − E)/E = 5% + (1.165 − 1.10)/1.10 = 5% + 5.9% ≈ 11% (exactly 11.2%). So euro deposits beat the 10% dollar rate despite the lower interest rate."
  },
  {
   "id": "w2-g1-12",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Dollar rate 10%, euro rate 6%, expected dollar depreciation 8%. Which deposit has the higher expected return?",
   "options": [
    "Dollar deposits, by 4 points",
    "Euro deposits, by 4 points",
    "Both are equal",
    "Dollar deposits, by 12 points"
   ],
   "correct": 1,
   "explain": "R$ − R€ − expected dollar depreciation = 10 − 6 − 8 = −4: negative, so euro deposits pay 4 points more."
  },
  {
   "id": "w2-g1-13",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "In the interest parity condition R$ = R€ + (Eᵉ − E)/E, which variable adjusts to restore equilibrium?",
   "options": [
    "The dollar interest rate R$",
    "The euro interest rate R€",
    "Today's spot exchange rate E",
    "The expected future rate Eᵉ"
   ],
   "correct": 2,
   "explain": "R$, R€ and Eᵉ are set by monetary policy and by expectations formed elsewhere; only today's spot rate is free to move."
  },
  {
   "id": "w2-g1-14",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Other things equal, a rise in the euro interest rate R€:",
   "options": [
    "Appreciates the dollar against the euro",
    "Depreciates the dollar against the euro (E in $/€ rises)",
    "Has no effect on the exchange rate",
    "Lowers the expected future exchange rate"
   ],
   "correct": 1,
   "explain": "Higher R€ shifts the euro-return schedule right; the new equilibrium has more dollars per euro. A rise in R$ does the opposite, and a rise in Eᵉ works like a rise in R€."
  },
  {
   "id": "w2-g1-15",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Markets expect the dollar to be worth less next year (Eᵉ in $/€ rises). Today's exchange rate:",
   "options": [
    "Does not change until the expected move actually happens",
    "Rises today: the dollar depreciates on the news",
    "Falls today: the dollar appreciates",
    "Changes only if interest rates change too"
   ],
   "correct": 1,
   "explain": "A higher expected future rate raises the expected return on euro deposits at every current E, so E rises today. Expectations move the rate now, not only later."
  },
  {
   "id": "w2-g1-16",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Under a fixed (pegged) regime, a deliberate decrease in the currency's official par value is called:",
   "options": [
    "A depreciation",
    "A devaluation",
    "An appreciation",
    "A revaluation"
   ],
   "correct": 1,
   "explain": "Depreciation and appreciation are market-driven moves under floating. Devaluation (down) and revaluation (up) are deliberate policy changes to a defended par value."
  },
  {
   "id": "w2-g1-17",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "USDJPY carry trade: borrow yen at 1.25% and invest in dollars at 3.75%. Roughly what USDJPY move would wipe out the carry?",
   "options": [
    "A 2.5% rise in USDJPY",
    "A 2.5% fall in USDJPY (yen appreciates)",
    "A 5% fall in USDJPY",
    "Any change at all"
   ],
   "correct": 1,
   "explain": "Carry ≈ 3.75% − 1.25% = 2.5%. Return ≈ carry + (E₁ − E₀)/E₀, so a USDJPY decline of about 2.5% eliminates it; a rise adds to the return."
  },
  {
   "id": "w2-g1-18",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Denmark keeps the krone inside a ±2.25% band around its euro parity, under ERM II. This is an example of:",
   "options": [
    "A freely floating currency",
    "A par value defended within a band by official intervention",
    "A currency union",
    "Exchange controls"
   ],
   "correct": 1,
   "explain": "Officials declare a par value and hold the rate in a narrow band (tighter than ERM II's formal ±15%) by intervening; intervention is an official-reserves entry in the BoP financial account."
  },
  {
   "id": "w2-g1-19",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "In the market for pounds, an American buying pounds to pay for UK exports is recorded in the UK balance of payments as:",
   "options": [
    "A debit",
    "A credit",
    "An official reserve transaction",
    "Nothing, since it's a US transaction"
   ],
   "correct": 1,
   "explain": "Demand for £ comes from foreigners buying UK goods or assets: each purchase of £ is a credit in the UK BoP. UK residents selling £ for $ are debits."
  },
  {
   "id": "w2-g1-20",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Savers judge assets on three characteristics. Which list is right?",
   "options": [
    "Return, risk and liquidity",
    "Return, volume and nationality",
    "Price, color and maturity only",
    "Risk, inflation and taxes only"
   ],
   "correct": 0,
   "explain": "Return (percentage increase in value, ideally in real terms), risk (variability it adds to wealth) and liquidity (ease of selling it or swapping it for goods: cash most liquid, a house illiquid)."
  },
  {
   "id": "w3-g2-01",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "Why does the course use one framework for the short run and another for the long run?",
   "options": [
    "Because exchange rates are fixed in the short run",
    "Because asset demand for a currency adjusts almost instantly while trade demand and goods prices adjust slowly",
    "Because interest rates only matter in the long run",
    "Because PPP holds exactly in the short run"
   ],
   "correct": 1,
   "explain": "Portfolios rebalance in seconds; goods take time to move and prices are sticky. Short run: asset market, interest differential, UIP. Long run: flexible prices, inflation differential, PPP."
  },
  {
   "id": "w3-g2-02",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "In the short-run asset market approach, which change makes the domestic currency depreciate?",
   "options": [
    "A rise in the domestic interest rate",
    "A rise in the foreign interest rate",
    "A fall in the expected future spot rate (domestic per foreign)",
    "A fall in the foreign interest rate"
   ],
   "correct": 1,
   "explain": "A higher foreign rate moves funds toward foreign assets, so e (domestic per foreign) rises. So does a higher expected future spot rate. What matters is the differential i − if, not either level."
  },
  {
   "id": "w3-g2-03",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "US rate 9%, Swiss rate 5%, spot $1.200/SFr, expected future spot $1.212/SFr (90 days), so UIP holds. The US rate rises to 11% with everything else unchanged. The spot rate:",
   "options": [
    "Rises to about $1.206/SFr (dollar depreciates)",
    "Falls to about $1.194/SFr (dollar appreciates)",
    "Stays at $1.200/SFr",
    "Jumps to $1.212/SFr"
   ],
   "correct": 1,
   "explain": "Investors buy dollars until the franc's expected appreciation is about 6% annualised: (1.212 − 1.194)/1.194 ≈ 1.5% per quarter ≈ 6% a year, so 5% + 6% = 11%."
  },
  {
   "id": "w3-g2-04",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "In the money market Ms/P = L(R, Y), with prices sticky, a rise in the money supply:",
   "options": [
    "Raises the interest rate and appreciates the currency",
    "Lowers the interest rate and depreciates the currency",
    "Raises the price level immediately, leaving the exchange rate unchanged",
    "Has no effect because money demand adjusts"
   ],
   "correct": 1,
   "explain": "Ms up → excess money supply → R falls → domestic assets less attractive → depreciation. A money supply cut does the opposite."
  },
  {
   "id": "w3-g2-05",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "Aggregate real money demand L(R, Y):",
   "options": [
    "Rises with the interest rate and falls with real income",
    "Falls with the interest rate and rises with real income",
    "Depends only on the price level",
    "Rises with both the interest rate and real income"
   ],
   "correct": 1,
   "explain": "A higher R raises the opportunity cost of holding money; higher real income means more transactions to finance."
  },
  {
   "id": "w3-g2-06",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "A sweater costs $45 in New York and £30 in London. If the exchange rate is $1.45 per pound, what happens under the Law of One Price?",
   "options": [
    "Nothing: prices are already equal",
    "Importers buy sweaters in London (where they cost $43.50) and sell them in New York until prices equalise",
    "Importers buy in New York and sell in London",
    "The pound must depreciate further"
   ],
   "correct": 1,
   "explain": "The LOOP rate is $45 / £30 = $1.50/£. At $1.45 the London sweater costs $43.50, so arbitrage buys in London. At $1.55 ($46.50) it would flow the other way."
  },
  {
   "id": "w3-g2-07",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "For which goods does the Law of One Price hold well?",
   "options": [
    "Haircuts and housing",
    "Heavily traded commodities such as gold, metals, crude oil and farm commodities",
    "Branded manufactured goods sold by firms with market power",
    "All goods, once converted into a common currency"
   ],
   "correct": 1,
   "explain": "Arbitrage in these goods is fast and cheap. It fails for most other products because of transport costs, trade barriers and pricing to market."
  },
  {
   "id": "w3-g2-08",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "A reference basket costs $200 in the US and €160 in Europe. Absolute PPP predicts an exchange rate of:",
   "options": [
    "$0.80 per euro",
    "$1.25 per euro",
    "$1.60 per euro",
    "$3.75 per euro"
   ],
   "correct": 1,
   "explain": "e = P / Pf = 200 / 160 = $1.25/€. If the US price level tripled to $600, PPP would predict $3.75/€."
  },
  {
   "id": "w3-g2-09",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "US inflation is 10% over a year and European inflation is 5%. Relative PPP predicts that the dollar:",
   "options": [
    "Appreciates 5% against the euro",
    "Depreciates 5% against the euro",
    "Depreciates 15% against the euro",
    "Stays unchanged against the euro"
   ],
   "correct": 1,
   "explain": "%Δe = π − πf = 10% − 5% = 5% depreciation of the dollar, leaving relative purchasing power unchanged. Low-inflation currencies tend to appreciate."
  },
  {
   "id": "w3-g2-10",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "Why is relative PPP often more useful than absolute PPP?",
   "options": [
    "It holds exactly in the short run",
    "It does not require identical reference baskets in the two countries, only comparable rates of change",
    "It ignores inflation",
    "It applies only to nontradables"
   ],
   "correct": 1,
   "explain": "Absolute PPP needs the same basket to cost the same everywhere; relative PPP only needs price changes to be comparable."
  },
  {
   "id": "w3-g2-11",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "The half-life of a PPP deviation is about three to four years. If the exchange rate is 10% away from PPP today, then in three to four years it will be about:",
   "options": [
    "0% away",
    "5% away",
    "10% away",
    "20% away"
   ],
   "correct": 1,
   "explain": "Half-life = time for the deviation to halve. PPP is a long-run anchor, not a short-run predictor."
  },
  {
   "id": "w3-g2-12",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "Which of these is NOT one of the four reasons the course gives for PPP failing?",
   "options": [
    "Trade barriers and transport costs",
    "Nontradables such as haircuts and housing",
    "Central bank independence",
    "Different consumption baskets across countries"
   ],
   "correct": 2,
   "explain": "The four reasons: trade barriers and transport costs, nontradables (about three-quarters of output in advanced economies), imperfect competition and pricing to market, and different consumption baskets."
  },
  {
   "id": "w3-g2-13",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "The Balassa-Samuelson effect explains why:",
   "options": [
    "Poor countries have higher price levels than rich ones",
    "Price levels, expressed in one currency, rise with real income per capita",
    "PPP holds exactly for nontradables",
    "Exchange rates overshoot"
   ],
   "correct": 1,
   "explain": "High tradables productivity in rich countries raises wages economy-wide; labour-intensive nontradables can't import productivity, so their prices rise. So market exchange rates understate poor countries' living standards, which is why the ICP computes PPP-based comparisons."
  },
  {
   "id": "w3-g2-14",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "In the monetary approach e = (Ms/Ms_f) · (k_f/k) · (Y_f/Y), ignoring k, a 10% cut in the British money supply should eventually:",
   "options": [
    "Depreciate the pound by 10%",
    "Appreciate the pound by 10%",
    "Leave the pound unchanged",
    "Appreciate the pound by more than 10% permanently"
   ],
   "correct": 1,
   "explain": "All elasticities are 1: relative money supplies pass one-for-one into the exchange rate in the long run."
  },
  {
   "id": "w3-g2-15",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "In the monetary approach, a rise in home real GDP appreciates the home currency, but only if:",
   "options": [
    "It comes from the demand side, e.g. higher government spending",
    "It comes from the supply side, e.g. higher productivity",
    "Money supplies grow at different rates",
    "Prices are sticky"
   ],
   "correct": 1,
   "explain": "A demand-driven rise may raise inflation or import demand, which weakens the currency, so the effect is ambiguous. The quantity-theory result is long-run and assumes supply-driven income growth."
  },
  {
   "id": "w3-g2-16",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "According to the Fisher effect, if expected home inflation rises by 2 points:",
   "options": [
    "The home nominal interest rate rises 2 points, the real rate is unchanged and the currency depreciates",
    "The real interest rate rises 2 points and the currency appreciates",
    "The nominal interest rate falls 2 points",
    "Nothing happens to interest rates"
   ],
   "correct": 0,
   "explain": "R − Rf = expected inflation differential. Higher expected inflation means a higher future price level, so by PPP a weaker currency. This resolves the paradox: why the rate rose decides the direction."
  },
  {
   "id": "w3-g2-17",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "The money supply's growth rate rises permanently. What happens on impact, according to the monetary approach with the Fisher effect?",
   "options": [
    "The interest rate falls and the currency appreciates",
    "The interest rate jumps up and stays higher, and the currency depreciates immediately, then keeps depreciating faster",
    "Nothing happens until prices start rising",
    "The currency appreciates because interest rates are higher"
   ],
   "correct": 1,
   "explain": "Investors revise expected future depreciation at once, so E jumps and then follows a steeper path; the nominal interest rate settles permanently higher by Δπ."
  },
  {
   "id": "w3-g2-18",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "The central bank unexpectedly and permanently raises the money supply by 10%. With sticky prices, the exchange rate (domestic per foreign):",
   "options": [
    "Depreciates by exactly 10% at once and stays there",
    "Depreciates by more than 10% at first, then appreciates back to a 10% depreciation",
    "Depreciates by less than 10% at first, then by more",
    "Does not move until prices adjust"
   ],
   "correct": 1,
   "explain": "Dornbusch overshooting. Frankel (1979): a surprise 10% money increase gave an immediate ~12.3% jump, then a gradual return to 10%."
  },
  {
   "id": "w3-g2-19",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "Which two channels together cause exchange-rate overshooting?",
   "options": [
    "The trade channel and the fiscal channel",
    "The interest rate channel (money up, rate down) and the expectations channel (higher expected future rate)",
    "The inflation channel and the productivity channel",
    "The reserve channel and the sterilisation channel"
   ],
   "correct": 1,
   "explain": "Both push toward depreciation at once, so the initial move exceeds the long-run level. As prices rise, the real money supply falls, the interest rate recovers and the currency appreciates back."
  },
  {
   "id": "w3-g2-20",
   "topics": [
    "w3"
   ],
   "src": "G2 slides",
   "type": "mcq",
   "q": "Ruth (2020) finds that a surprise 0.25% cut in US short-term rates leads to:",
   "options": [
    "No change in the dollar",
    "An immediate dollar depreciation of about 1%, followed by a gradual recovery",
    "A gradual dollar appreciation",
    "An immediate 25% dollar depreciation"
   ],
   "correct": 1,
   "explain": "Consistent with overshooting, as are Bjørnland (2009) and the earlier Frankel (1979) estimate."
  },
  {
   "id": "w3-disc-01",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Fama (1984) regressed spot-rate changes on the forward premium. Under UIP the slope β should be 1. What did he find?",
   "options": [
    "β close to 1 for all currencies",
    "β mostly negative: high-interest currencies tended to appreciate further",
    "β exactly 0",
    "β above 2"
   ],
   "correct": 1,
   "explain": "The forward premium puzzle: e.g. Germany −2.60, Belgium −1.42, France −1.38. The forward premium didn't just fail to predict the move, it pointed the wrong way."
  },
  {
   "id": "w3-disc-02",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Chinn & Meredith (2004) re-ran Fama's regression for G-7 currencies using 5–10 year government bond yields. They found:",
   "options": [
    "The same negative coefficients",
    "Much more support for UIP at long horizons (panel coefficients around 0.6–0.7)",
    "That UIP fails more strongly at long horizons",
    "That order flow explains everything"
   ],
   "correct": 1,
   "explain": "The rejection of UIP is horizon-specific: short-maturity coefficients averaged about −0.8, long-horizon ones 0.62–0.68."
  },
  {
   "id": "w3-disc-03",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Andersen, Bollerslev, Diebold & Vega (2003) used 5-minute exchange-rate data around 41 macro announcements. They found that a Fed tightening:",
   "options": [
    "Has no effect on the dollar",
    "Is followed by a quick jump appreciation of the dollar and little movement after",
    "Depreciates the dollar slowly over months",
    "Only affects the yen"
   ],
   "correct": 1,
   "explain": "Right sign, right timing: high-frequency confirmation of the asset market approach at the instant news arrives."
  },
  {
   "id": "w3-disc-04",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "What is Rogoff's (1996) \"PPP puzzle\"?",
   "options": [
    "PPP never holds in any sample",
    "Deviations die out with a half-life of 3–5 years: too slow for nominal price stickiness, yet real rates are too volatile to be explained by slow real shocks",
    "PPP holds within a few days",
    "PPP only fails for commodities"
   ],
   "correct": 1,
   "explain": "Later papers respond with longer data (Lothian & Taylor), non-linear adjustment (Taylor, Peel & Sarno), aggregation bias (Imbs et al.: 11 months) or doubts about the estimates themselves (Murray & Papell)."
  },
  {
   "id": "w3-disc-05",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Imbs, Mumtaz, Ravn & Rey (2005), \"PPP strikes back\", argue that once heterogeneity across goods is taken into account, the half-life of PPP deviations is about:",
   "options": [
    "11 months",
    "3–5 years",
    "Over 10 years",
    "Infinite"
   ],
   "correct": 0,
   "explain": "Aggregating goods with very different adjustment speeds biases the estimated half-life upward."
  },
  {
   "id": "w3-disc-06",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Taylor, Peel & Sarno (2001) explain slow PPP reversion with non-linear adjustment. The idea is:",
   "options": [
    "Large deviations persist while small ones close quickly",
    "Small deviations persist because arbitrage isn't worth its transaction costs, while large ones snap back quickly",
    "Adjustment speed is constant",
    "PPP only holds under fixed exchange rates"
   ],
   "correct": 1,
   "explain": "Linear unit-root tests have low power under such non-linear adjustment, which is why many studies can't reject a random walk."
  },
  {
   "id": "w3-disc-07",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Engel & Rogers (1996) compared prices of matched goods in US and Canadian cities. Crossing the US–Canada border added as much price volatility as:",
   "options": [
    "About 25 miles of distance",
    "About 250 miles",
    "2,500 or more miles",
    "No extra volatility"
   ],
   "correct": 2,
   "explain": "The \"border effect\": trade costs are not zero, so the Law of One Price fails for individual goods, undermining PPP at its micro-foundation."
  },
  {
   "id": "w3-disc-08",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Cavallo, Neiman & Rigobon (2014) found that the Law of One Price:",
   "options": [
    "Holds under pegged exchange rates but not in currency unions",
    "Holds quite well within currency unions, but not outside them, even for pegged currencies",
    "Never holds for retail goods",
    "Holds everywhere once converted at market rates"
   ],
   "correct": 1,
   "explain": "Deviations come from separate currencies and pricing zones, not from exchange-rate volatility itself."
  },
  {
   "id": "w3-disc-09",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Mark (1995) found that monetary fundamentals predict exchange-rate changes best at horizons of about:",
   "options": [
    "One day",
    "One quarter",
    "3–4 years",
    "Never"
   ],
   "correct": 2,
   "explain": "Little power quarter to quarter, but real power at 3–4 years. Kilian (1999) argues this may be a statistical artefact of overlapping observations and persistent series."
  },
  {
   "id": "w3-disc-10",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Engel & West (2005) reconcile the Meese–Rogoff result with fundamentals mattering. Their argument is that:",
   "options": [
    "Fundamentals are irrelevant for exchange rates",
    "In forward-looking models with persistent fundamentals, the exchange rate should look like a random walk even when fundamentals determine it",
    "Random walks can always be beaten with enough data",
    "Only order flow matters"
   ],
   "correct": 1,
   "explain": "Hard to forecast does not mean fundamentals don't matter. They also find exchange rates help forecast later fundamentals."
  },
  {
   "id": "w3-disc-11",
   "topics": [
    "w3"
   ],
   "src": "Wk3 discussion",
   "type": "mcq",
   "q": "Evans & Lyons (2002) found that, for the DM/$ rate, order flow explains about 64% of daily changes. How much does the interest differential explain?",
   "options": [
    "About 64% as well",
    "About 30%",
    "Less than 1%",
    "About 45%"
   ],
   "correct": 2,
   "explain": "Order flow, not the interest gap, dominates daily moves. A $1bn net dollar purchase raises the DM price of the dollar by about 0.5%."
  },
  {
   "id": "w6-g5-01",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Harris says every market answers three questions: when can you trade, how is your trade matched, and what do you know while trading. These correspond to:",
   "options": [
    "Trading sessions, execution systems, market information systems",
    "Brokers, dealers, exchanges",
    "Spot, forward, swap",
    "Weak, semistrong, strong efficiency"
   ],
   "correct": 0,
   "explain": "Timing → trading sessions; matching → execution systems; information → market information systems."
  },
  {
   "id": "w6-g5-02",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "In a call market:",
   "options": [
    "Trades execute the moment a buyer and seller agree",
    "Orders accumulate and are all executed at once, at the single price that matches the most buyers and sellers",
    "A dealer quotes bid and ask prices continuously",
    "A broker searches for a counterparty"
   ],
   "correct": 1,
   "explain": "Like pari-mutuel betting: bets are placed in advance and the odds are set for everyone when the window closes."
  },
  {
   "id": "w6-g5-03",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "What is the main trade-off between call and continuous markets?",
   "options": [
    "Call markets win on flexibility; continuous markets win on price discovery",
    "Call markets win on price discovery; continuous markets win on flexibility",
    "Call markets are cheaper; continuous markets are more transparent",
    "There is no trade-off"
   ],
   "correct": 1,
   "explain": "In a call every order is in before the price is set, so it reflects all demand at once; continuous trading lets you trade exactly when you need to. That's why continuous markets open with a single call."
  },
  {
   "id": "w6-g5-04",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "What is the essential difference between a broker and a dealer?",
   "options": [
    "A broker sets prices; a dealer never does",
    "A broker never risks own capital or becomes the counterparty; a dealer trades for its own account",
    "A dealer works only in call markets",
    "There is no difference"
   ],
   "correct": 1,
   "explain": "A broker searches for a counterparty for you (real estate, large blocks); a dealer is the counterparty and profits from the bid-ask spread, like a bookmaker."
  },
  {
   "id": "w6-g5-05",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "In an order-driven market, sell limit orders sit at $50.10, $50.05 and $50.02, and buy orders at $50.00 and $49.95. A new buy order at $50.02 arrives. What happens?",
   "options": [
    "It waits in the book behind $50.00",
    "It executes immediately against the $50.02 sell order",
    "It executes at $50.10",
    "A dealer must take the other side"
   ],
   "correct": 1,
   "explain": "It matches the best (lowest) sell order instantly. Precedence rules decide who trades with whom; pricing rules decide at what price."
  },
  {
   "id": "w6-g5-06",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Which description of NYSE and Nasdaq is right?",
   "options": [
    "Both are pure dealer markets",
    "Both are pure call markets",
    "Both are hybrids: NYSE is mostly order-driven with designated market makers; Nasdaq began as a dealer market and now displays public limit orders",
    "Both are brokered markets"
   ],
   "correct": 2,
   "explain": "Most real markets are hybrids of the quote-driven, order-driven and brokered models."
  },
  {
   "id": "w6-g5-07",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Pre-trade transparency means:",
   "options": [
    "Traders learn trade prices only after trades happen",
    "Traders can see quotes and orders before a trade happens",
    "Regulators see all trades",
    "Prices are published with a 15-minute delay"
   ],
   "correct": 1,
   "explain": "Pre-trade (ex ante) = quotes and orders visible beforehand; post-trade (ex post) = trades reported afterwards. A market can have one without the other."
  },
  {
   "id": "w6-g5-08",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Why do large US investment banks make noticeably more money trading bonds than stocks?",
   "options": [
    "Bonds are riskier",
    "Bond markets are less transparent, which favours dealers",
    "Bonds trade only in call markets",
    "Stock trading is taxed"
   ],
   "correct": 1,
   "explain": "OTC corporate and municipal bonds are fairly opaque, and less transparency means more profit for dealers. US equities and options are transparent both pre- and post-trade."
  },
  {
   "id": "w6-g5-09",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Fundamental value is best defined as:",
   "options": [
    "The last traded price",
    "The risk-adjusted expected present value of all future cash flows",
    "The book value of the firm",
    "The average of bid and ask"
   ],
   "correct": 1,
   "explain": "Market value is an observable fact; fundamental value is always an uncertain estimate. Markets exist to close the gap."
  },
  {
   "id": "w6-g5-10",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Which trading style estimates relative differences in fundamental values and enforces the law of one price?",
   "options": [
    "Value traders",
    "News traders",
    "Technical traders",
    "Arbitrageurs"
   ],
   "correct": 3,
   "explain": "Arbitrageurs buy and sell similar instruments (government vs corporate bonds, gold in London vs New York) priced inconsistently with each other."
  },
  {
   "id": "w6-g5-11",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "The most common mistake of news traders is:",
   "options": [
    "Trading too slowly",
    "Trading on stale information already reflected in prices",
    "Using too many economists",
    "Never trading on public news"
   ],
   "correct": 1,
   "explain": "Pseudo-informed traders think they are informed but trade on news already in the price. News traders usually get the direction right but misjudge the size."
  },
  {
   "id": "w6-g5-12",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Why are value traders typically slow traders?",
   "options": [
    "They use only technical analysis",
    "Pyramid-shaped organisations with layers of review check that assumptions are comparable and estimates unbiased",
    "They are not allowed to trade on news",
    "They only trade in call markets"
   ],
   "correct": 1,
   "explain": "The research and oversight take time. Because they know values well, value traders act as liquidity providers of last resort."
  },
  {
   "id": "w6-g5-13",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "According to Harris, the most profitable informed traders are:",
   "options": [
    "Fast and aggressive",
    "Precise and orthogonal: right exactly when others are not",
    "Those using the same information as everyone else",
    "Those who trade only with other informed traders"
   ],
   "correct": 1,
   "explain": "Traders using the same information reach the same estimates; uncorrelated (orthogonal) estimates are worth more. There is usually a trade-off between precision and orthogonality."
  },
  {
   "id": "w6-g5-14",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Semistrong-form market efficiency means prices reflect:",
   "options": [
    "All information in past prices only",
    "All publicly available information",
    "All public and private information",
    "No information at all"
   ],
   "correct": 1,
   "explain": "Weak = past prices (charts are useless); semistrong = all public information; strong = public and private information, where informed trading wouldn't pay."
  },
  {
   "id": "w6-g5-15",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "An informed trader has a large order and the information will soon become public. Which execution strategy fits, and what is its cost?",
   "options": [
    "Stealth trading; it risks the edge leaking before the order is done",
    "Aggressive trading; a large sudden order signals information and moves the price against the trader",
    "Stealth trading; it signals information to the market",
    "Aggressive trading; it has no cost"
   ],
   "correct": 1,
   "explain": "Racing public release calls for speed (aggressive), at the cost of market impact. Stealth trading splits the order to hide in the noise, at the cost of execution risk."
  },
  {
   "id": "w6-g5-16",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Harris's resolution of the paradox \"if prices are informative, why trade?\" is:",
   "options": [
    "Fundamental values are well known, so no one needs to trade",
    "Prices aren't always fully informative: uninformed traders keep pushing them slightly away from fundamental value, leaving profit for informed traders",
    "Informed traders trade only for liquidity reasons",
    "Regulators require trading"
   ],
   "correct": 1,
   "explain": "The first explanation (values well known) is weak because values change constantly."
  },
  {
   "id": "w6-g5-17",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Why do technical trading strategies tend to fade in efficient markets?",
   "options": [
    "Technical traders are banned",
    "When value and news traders notice others profiting from their mistakes, they adjust, and the pattern disappears",
    "Patterns in prices are always real and persistent",
    "Technical traders only trade in call markets"
   ],
   "correct": 1,
   "explain": "Information-oriented technical traders pick up what value and news traders leave behind, but those traders learn. And our eyes see patterns where none exist."
  },
  {
   "id": "w6-g5-18",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Which is NOT a benefit of public information listed by Harris?",
   "options": [
    "Prices reflect information faster",
    "It lowers the cost of being an informed trader",
    "It increases the profits informed traders make from uninformed traders",
    "Prices can become more informative still"
   ],
   "correct": 2,
   "explain": "Public information decreases informed traders' profits from the uninformed. That's why markets require firms to report and governments run statistical agencies."
  },
  {
   "id": "w6-g5-19",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "In an open-book market:",
   "options": [
    "Only the single best bid and offer are shown",
    "The entire limit order book is visible to everyone",
    "Orders are hidden from all outsiders",
    "Only dealers can see the order book"
   ],
   "correct": 1,
   "explain": "Closed-book markets hide the book from outsiders; \"top of book\" shows only the best price, while a full open book shows every price level (depth)."
  },
  {
   "id": "w4-disc-01",
   "topics": [
    "w4"
   ],
   "src": "Wk4 discussion",
   "type": "open",
   "q": "Covered interest parity held almost perfectly before 2007. What happened after, and what three challenges does recent research pose to Pugel's view?",
   "a": "<p><b>The record:</b> deviations of 0.07–0.23 pp pre-2007 (essentially zero), 2–3 pp around Lehman (2008), and a band of about 1 pp post-crisis. Pugel explains them by counterparty risk and bank regulation, but not why they persisted, show a seasonal pattern, or vary across currencies.</p><ol><li><b>Du, Tepper & Verdelhan (2018):</b> tested CIP with repos and KfW bonds, ruling out credit risk and transaction costs. They still found arbitrage profits of 9–20 bp, spiking at quarter-ends (regulatory reporting dates). The deviation is <b>the price of regulatory capital</b>.</li><li><b>Accominotti et al. (2026):</b> 19 currencies, 1963–2025. Large deviations were the norm; <b>2000–2006 was the exception</b>. The real question is why CIP held then. Deviations map to intermediary frictions.</li><li><b>Du & Schreger (2022):</b> the driver is the <b>dollar's global role</b>. When the dollar strengthens, non-US banks' dollar funding costs rise and deviations widen. CIP deviations measure dollar funding pressure, not a market failure.</li></ol>"
  },
  {
   "id": "w4-disc-02",
   "topics": [
    "w4"
   ],
   "src": "Wk4 discussion",
   "type": "open",
   "q": "What is the forward premium puzzle, and how puzzling is it really?",
   "a": "<p><b>Fama (1984):</b> if the forward rate were an unbiased predictor, regressing exchange-rate changes on the forward premium would give a slope of 1. Slopes were far below 1, often <b>negative</b>: high-interest currencies tended to <b>appreciate</b>, the opposite of UIP. This is the core empirical rejection of UIP and implies carry trades earn systematic excess returns.</p><p><b>Zigraiova et al. (2021)</b>, a meta-analysis of 3,643 estimates from 91 studies: after correcting for publication and misspecification bias, slopes are 0.23–0.45 for developed countries and 0.95–1.16 for emerging markets (close to 1).</p><p><b>Verdict:</b> the puzzle is much less pervasive than thought, but a slope below 1 for developed currencies is still a rejection.</p>"
  },
  {
   "id": "w4-disc-03",
   "topics": [
    "w4"
   ],
   "src": "Wk4 discussion",
   "type": "open",
   "q": "Does uncovered interest parity really hold? Discuss the recent evidence.",
   "a": "<p><b>Conditional benchmark, not a universal rule.</b></p><ul><li><b>Engel, Kazakova, Wang & Xiang (2022):</b> the link between interest differentials and currency returns is unstable and disappears near the zero lower bound; inflation differentials predict returns instead. <i>Regime matters.</i></li><li><b>Baillie, Diebold, Kapetanios & Kim (2023):</b> a better-specified dynamic test gives positive, stable UIP coefficients. Part of the \"failure\" may be a <i>testing artifact</i>. Baillie, Kapetanios & Kim (2026): UIP holds in the <i>long run</i>.</li><li><b>Aziz (2024):</b> OECD panel; UIP holds better at short rates once <i>capital controls and exchange-rate regimes</i> are modelled.</li></ul><p>The old \"UIP is dead\" verdict is too strong, but universal UIP isn't proven either. Open question: under what conditions should UIP hold?</p>"
  },
  {
   "id": "w4-disc-04",
   "topics": [
    "w4"
   ],
   "src": "Wk4 discussion",
   "type": "open",
   "q": "Why are carry-trade returns negatively skewed? Use the August 2024 yen carry unwind.",
   "a": "<p><b>Brunnermeier, Nagel & Pedersen (2008):</b> carry trades are unwound suddenly when risk appetite and funding liquidity fall, so returns are steady most of the time with occasional crashes.</p><p><b>August 2024 (BIS):</b> the yen carry position was about ¥40 trillion ($250bn), likely underestimated. The unwind was amplified by procyclical deleveraging and margin increases.</p><p><b>Implication for UIP:</b> the investors who would arbitrage the UIP gap face funding constraints exactly when losses arrive, which challenges the marginal-investor assumption.</p>"
  },
  {
   "id": "w4-disc-05",
   "topics": [
    "w4"
   ],
   "src": "Wk4 discussion",
   "type": "open",
   "q": "To what extent does international investment without cover (UIP) explain investment decisions and exchange-rate movements?",
   "a": "<p><b>Only partly.</b> An uncovered investor makes two bets: the interest rate earned and the exchange rate at maturity. Pugel's expected uncovered differential EUD = (1 + i<sub>UK</sub>) · e<sup>ex</sup>/e − (1 + i<sub>US</sub>); UIP holds when EUD = 0.</p><ul><li><b>Explains:</b> the structure of the decision, a clear benchmark, and the long-run anchor.</li><li><b>Doesn't explain:</b> short-run moves, where high-rate currencies often fail to depreciate (forward premium puzzle).</li><li><b>Risk premia:</b> currency returns load on dollar, carry and momentum factors (Lustig, Roussanov & Verdelhan 2011); only a few of 100+ candidate factors are priced, mostly volatility, uncertainty and liquidity (Nucera, Sarno & Zinna 2024).</li></ul><p>Covered investment is close to arbitrage; uncovered investment is a risk-return choice, and UIP is the limiting case where that trade-off disappears. Its failures are informative about risk premia, funding limits and frictions.</p>"
  },
  {
   "id": "w8-g7-01",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "Compare the goods-market, asset-market and microstructure approaches to exchange rates. Which assumptions does microstructure relax?",
   "a": "<ul><li><b>Goods market</b> (pre-1970s): currency demand comes from trade in goods and services.</li><li><b>Asset market</b> (from the 1970s): from purchases and sales of assets; focus on expected returns and public macro fundamentals.</li><li><b>Microstructure</b> (from the 1990s): also asset trades, but focuses on how trading reveals information and sets the price.</li></ul><p><b>Three assumptions relaxed</b> (Lyons 2001):</p><ol><li><b>Information:</b> not all relevant information is public.</li><li><b>Players:</b> participants differ in motives, beliefs and horizons.</li><li><b>Institutions:</b> how trading is organised and observed affects prices.</li></ol><p>Complementary, not competing: the hybrid model ΔP = f(i, m, z) + g(X, I, Z) + ε combines fundamentals with order flow X and dealer inventories I.</p>"
  },
  {
   "id": "w8-g7-02",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "What is the Meese–Rogoff puzzle, and how does the microstructure approach respond to it?",
   "a": "<p><b>Meese & Rogoff (1983):</b> structural macro models (money, interest rates, output) failed to beat a random walk at 1–12 month horizons, even using realised future values of their variables. Meese (1990): the share of monthly or quarterly changes current models explain is \"essentially zero\".</p><p><b>Microstructure response:</b> open the black box between fundamentals and the price. Non-dealers learn about fundamentals, which shapes their trades, so order flow carries the information; dealers infer it from the flow and revise quotes. Order flow is the <b>missing link</b>: the proximate cause, with information as the underlying cause.</p><p><b>Evidence:</b> daily DM/$ changes regressed on interdealer order flow give R² above 60% (May–Aug 1996).</p>"
  },
  {
   "id": "w8-g7-03",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "Distinguish trading volume from signed order flow. A dealer quoting EUR/USD sees A buy €10m, B buy €10m and C sell €5m: compute both and explain why identical orders can carry different information.",
   "a": "<ul><li><b>Volume</b> (unsigned, directionally blind): 10 + 10 + 5 = <b>€25m</b>.</li><li><b>Signed order flow</b> (buyer- minus seller-initiated): +10 + 10 − 5 = <b>+€15m</b>.</li></ul><p>A buys because it expects the euro to appreciate (information about value); B buys to pay a supplier (a liquidity need); C reduces euro exposure. A's and B's orders look identical but differ in information content, so the dealer must infer it from an imperfect signal.</p>"
  },
  {
   "id": "w8-g7-04",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "Why is FX trading volume so large? Explain hot-potato trading.",
   "a": "<p>FX turnover is huge (about $9.6 trillion a day, BIS 2025). After a customer trade, dealers pass the unwanted position from dealer to dealer to manage inventory: a €50m customer sale passes through banks A to D as €50m, €40m, €30m, €20m, recording <b>€140m</b> of volume from one €50m trade (Lyons 2001; Burnham 1991).</p><p><b>Key point:</b> high volume does not mean an equal amount of new information entered the market. Much of it is inventory redistribution, which is why signed order flow, not volume, is the informative measure.</p>"
  },
  {
   "id": "w8-g7-05",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "Define private information in the FX market and give the two types, with examples.",
   "a": "<p><b>Private information</b> is (1) not known by all participants at the same time and (2) a superior forecast: it gives lower conditional variance than public information alone.</p><ul><li><b>Payoff information (about V₁):</b> e.g. a central bank intervening quietly through a commercial dealer; multinationals' commercial flows revealing trade-balance data weeks before official statistics.</li><li><b>Non-payoff interim information (about P₁):</b> divergent interpretations of the same public news, aggregated through order flow; dealers' superior knowledge of their own and others' inventories. Changes in aggregate inventory require a risk premium, so the price must adjust even if expected payoffs are unchanged.</li></ul><p><b>Price = E[V₁] / (1 + d):</b> order flow moves the price either through the numerator (payoff news) or the denominator (discount rate: inventory effects, which are temporary, and portfolio balance, which is persistent).</p>"
  },
  {
   "id": "w8-g7-06",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "What four types of empirical evidence show that order flow is informative?",
   "a": "<ol><li><b>Price effects and persistence:</b> a strong positive relationship between order flow and exchange-rate changes that persists over time.</li><li><b>Spreads:</b> dealers widen bid-ask spreads against certain order flow, protecting themselves from informed traders.</li><li><b>Volatility and trading halts:</b> comparing volatility when trading is halted and when it's open isolates the information revealed by trading itself.</li><li><b>Dealer surveys:</b> dealers say they extract information from the flow they see and update their beliefs about the currency's value.</li></ol><p>Private information is broadcast gradually: customer → dealer → interdealer market → the whole market.</p>"
  },
  {
   "id": "w8-g7-07",
   "topics": [
    "w8"
   ],
   "src": "G7 slides",
   "type": "open",
   "q": "What did Evans & Lyons (2005) find about customer order flow, and what are the limits of the order-flow approach?",
   "a": "<ul><li><b>Explanatory power:</b> customer order flow models reach R² of 50–60%+ across major pairs, against under 5% for traditional macro models at daily/weekly horizons.</li><li><b>Price impact:</b> a $1bn net customer buy imbalance gives an immediate, permanent appreciation of about 0.5% (no mean reversion in impulse responses).</li><li><b>Leading indicator:</b> today's customer order flow anticipates macro surprises (GDP growth, inflation, money supply) 1–4 quarters ahead, so it carries fundamental payoff signals, not just dealer noise.</li></ul><p><b>Limits:</b> signed order flow is proprietary data held by major desks; it rules short and medium horizons, but in the long run (3–5+ years) rates re-anchor to PPP; and modern high-frequency trading adds automated market-making noise that has to be filtered out.</p>"
  }
 ]
};
