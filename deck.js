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
   "short": "MC W1",
   "name": "MC_W1_Lecture1_BalanceOfPayments"
  },
  {
   "id": "w2",
   "short": "MC W2",
   "name": "MC_W2_Group1_FX_Market"
  },
  {
   "id": "w6",
   "short": "MC W6",
   "name": "MC_W6_Group5_MarketStructures_InformedTrading"
  },
  {
   "id": "w4",
   "short": "OQ W4",
   "name": "OQ_W4_Group3_ForwardExchange"
  },
  {
   "id": "w8",
   "short": "OQ W8",
   "name": "OQ_W8_Group8_FX_Microstructure"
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
    "Unpredictable future exchange-rate moves can change their income, wealth or net worth",
    "Their foreign-currency payments are fixed at a future exchange rate already known today",
    "They convert currencies in the spot market, although all their future flows are domestic",
    "Exchange rates are volatile, although none of their income or wealth depends on them"
   ],
   "correct": 0,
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
    "Hedging reduces an existing exposure; speculation deliberately takes or keeps one",
    "Hedging deliberately takes an exposure; speculation reduces an existing one",
    "Hedging uses forward contracts; speculation uses only the spot market",
    "Hedging removes all risk; speculation removes only exchange-rate risk"
   ],
   "correct": 0,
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
    "Long the foreign currency",
    "Short the foreign currency",
    "Covered in the foreign currency",
    "Hedged in the foreign currency"
   ],
   "correct": 0,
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
    "An agreement today to exchange currencies on a future date at a rate fixed today",
    "An agreement today to exchange currencies immediately at a rate fixed today",
    "An agreement today to exchange currencies on a future date at that day's spot rate",
    "A right bought today to exchange currencies on a future date at a rate fixed today"
   ],
   "correct": 0,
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
    "The forward rate is known today; the future spot rate is uncertain today",
    "The future spot rate is known today; the forward rate is uncertain today",
    "Both are known today, because the forward rate equals the expected spot rate",
    "Both are uncertain today, until the contract's value date arrives"
   ],
   "correct": 0,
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
    "Buy £500,000 forward",
    "Sell £500,000 forward",
    "Sell $500,000 forward",
    "Buy £500,000 spot in 3 months"
   ],
   "correct": 0,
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
    "Sell €2 million forward",
    "Buy €2 million forward",
    "Sell $2 million forward",
    "Buy €2 million spot today"
   ],
   "correct": 0,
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
    "Sell pounds forward",
    "Buy pounds forward",
    "Buy pounds spot today",
    "Hold pound bank deposits"
   ],
   "correct": 0,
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
    "The proceeds are converted back at a forward rate locked in when investing",
    "The proceeds are converted back at the spot rate on the maturity date",
    "The proceeds are converted back at today's spot rate, fixed when investing",
    "The proceeds stay in foreign currency, so they never need converting back"
   ],
   "correct": 0,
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
    "Its proceeds are converted at the future spot rate, not a forward rate set today",
    "Its proceeds are converted at a forward rate set today, not the future spot rate",
    "It is funded by borrowing abroad, so it carries no exchange-rate risk at all",
    "It holds domestic assets only, so no currency conversion is ever needed"
   ],
   "correct": 0,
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
    "The proportionate gap between the currency's forward rate and its spot rate",
    "The proportionate gap between the currency's expected and actual future spot rate",
    "The proportionate gap between the home inflation rate and the foreign one",
    "The proportionate gap between the bid and the offer on the currency's spot rate"
   ],
   "correct": 0,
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
    "At a forward premium of 2%",
    "At a forward discount of 2%",
    "At a forward premium of 0.02%",
    "At a forward discount of 0.02%"
   ],
   "correct": 0,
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
    "The covered British return exceeds the US return",
    "The US return exceeds the covered British return",
    "The uncovered British return exceeds the US return",
    "Covered interest parity holds between the two"
   ],
   "correct": 0,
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
    "Using spot and forward trades plus borrowing or investing to exploit a covered interest gap",
    "Using spot trades plus borrowing or investing to exploit an uncovered interest gap",
    "Using forward trades alone to profit from an expected change in the future spot rate",
    "Using spot and forward trades to exploit a gap in one currency's price in two cities"
   ],
   "correct": 0,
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
    "Covered investment in Britain beats the US by about 1 point",
    "Covered investment in the US beats Britain by about 1 point",
    "Both earn the same once the forward cover is included",
    "Covered investment in Britain beats the US by about 4 points"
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
    "Trade at a forward discount that offsets the interest advantage",
    "Trade at a forward premium that adds to the interest advantage",
    "Trade at a forward premium that offsets the interest advantage",
    "Trade at equal spot and forward rates, keeping the advantage"
   ],
   "correct": 0,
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
    "US interest rates rise and British interest rates fall",
    "US interest rates fall and British interest rates rise",
    "Both countries' interest rates rise together",
    "Both countries' interest rates fall together"
   ],
   "correct": 0,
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
    "CIP uses the current forward rate; UIP uses the expected future spot rate",
    "CIP uses the expected future spot rate; UIP uses the current forward rate",
    "CIP uses the current spot rate; UIP uses the current forward rate",
    "CIP uses nominal interest rates; UIP uses real interest rates"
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
    "Investors' expected future spot rates cannot be observed directly",
    "Forward rates for most currencies are not reliably quoted",
    "Interest rates cannot be compared properly across countries",
    "Spot rates move too quickly to be measured precisely"
   ],
   "correct": 0,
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
    "CIP held closely for major currencies (less so in crises); UIP holds much less tightly",
    "UIP held closely for major currencies (less so in crises); CIP holds much less tightly",
    "Both held closely for major currencies, and neither widened during the crises",
    "CIP held closely only for emerging currencies; UIP held closely for major ones"
   ],
   "correct": 0,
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
    "Residents of the country (whatever their nationality) and the rest of the world",
    "Citizens of the country (wherever they live) and the citizens of other countries",
    "The country's government and the governments of the rest of the world",
    "Residents of the country and the rest of the world, for trade in goods only"
   ],
   "correct": 0,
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
    "An item the country is paid for, creating a supply of foreign currency",
    "An item the country must pay for, creating a supply of foreign currency",
    "An item the country is paid for, creating a demand for foreign currency",
    "An item the country must pay for, creating a demand for foreign currency"
   ],
   "correct": 0,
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
    "Selling a patent to a foreign firm",
    "Selling consulting services to a foreign firm",
    "Receiving dividends from a foreign firm",
    "Buying bonds issued by a foreign firm"
   ],
   "correct": 0,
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
    "Net exports of goods and services, net primary income and net transfers",
    "Net exports of goods and services, net capital transfers and net reserves",
    "Net exports of goods only, net primary income and net portfolio flows",
    "Net exports of goods and services, net direct investment and net transfers"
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
    "Current account −$1,000; financial account +$1,000",
    "Current account +$1,000; financial account −$1,000",
    "Capital account −$1,000; financial account +$1,000",
    "Current account −$1,000; capital account +$1,000"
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
    "Capital account −$5,000; financial account +$5,000",
    "Current account −$5,000; financial account +$5,000",
    "Capital account +$5,000; financial account −$5,000",
    "Current account −$5,000; capital account +$5,000"
   ],
   "correct": 0,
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
    "The current account, as primary income",
    "The financial account, with the principal",
    "The capital account, as capital transfers",
    "The current account, as secondary income"
   ],
   "correct": 0,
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
    "A foreign resident increases her holdings of US bonds",
    "A US resident increases his holdings of foreign shares",
    "A US bank increases its lending to a foreign firm",
    "A foreign resident reduces her holdings of US bonds"
   ],
   "correct": 0,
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
    "National saving minus domestic investment",
    "Domestic investment minus national saving",
    "Private saving minus government saving",
    "National saving minus government spending"
   ],
   "correct": 0,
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
    "Y − E",
    "E − Y",
    "Y − C − G",
    "C + I − Y"
   ],
   "correct": 0,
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
    "National spending E must fall relative to output",
    "National spending E must rise relative to output",
    "Domestic investment must rise relative to saving",
    "National saving must fall relative to investment"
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
    "Its official reserves rise (or foreign official claims on it fall)",
    "Its official reserves fall (or foreign official claims on it rise)",
    "Its current account must be in surplus by the same amount",
    "Its private financial account must be in deficit by that amount"
   ],
   "correct": 0,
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
    "Lender / borrower",
    "Creditor / debtor",
    "Asset / liability",
    "Investor / issuer"
   ],
   "correct": 0,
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
    "To show how monetary authorities act on the currency's value",
    "To show how much the government owns abroad in total",
    "To keep all government flows out of the financial account",
    "To show how much gold the private sector holds abroad"
   ],
   "correct": 0,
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
    "It falls from $75.00 to $62.50",
    "It rises from $75.00 to $87.50",
    "It falls from $75.00 to $60.00",
    "It rises from $62.50 to $75.00"
   ],
   "correct": 0,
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
    "Raises the relative price of its exports and lowers that of its imports",
    "Lowers the relative price of its exports and raises that of its imports",
    "Raises the relative price of both its exports and its imports",
    "Lowers the relative price of both its exports and its imports"
   ],
   "correct": 0,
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
    "The dollar is a vehicle currency, and every trade involves two currencies",
    "The dollar is the only currency allowed for settling interbank FX trades",
    "Most FX trades are US imports and exports, each counted twice in the data",
    "The dollar is a safe-haven currency, and every trade is reported twice"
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
    "$6.6 trillion; the United Kingdom",
    "$600 billion; the United States",
    "$6.6 trillion; the United States",
    "$1.37 trillion; the United Kingdom"
   ],
   "correct": 0,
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
    "Traders buy euros in New York and sell them in London until the gap closes",
    "Traders buy euros in London and sell them in New York until the gap closes",
    "Traders buy dollars in New York and hold them until the London price falls",
    "Central banks in both cities intervene until the two prices are equal"
   ],
   "correct": 0,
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
    "Depreciates the dollar against the euro (E in $/€ rises)",
    "Appreciates the dollar against the euro (E in $/€ falls)",
    "Depreciates the euro against the dollar (E in $/€ falls)",
    "Leaves E unchanged until the dollar rate R$ also adjusts"
   ],
   "correct": 0,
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
    "A 2.5% fall in USDJPY (yen appreciates)",
    "A 2.5% rise in USDJPY (yen depreciates)",
    "A 5% fall in USDJPY (yen appreciates)",
    "A 1.25% fall in USDJPY (yen appreciates)"
   ],
   "correct": 0,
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
    "A par value defended within a band by intervention",
    "A free float with occasional heavy intervention",
    "A currency union with a single central bank",
    "A peg enforced through exchange controls"
   ],
   "correct": 0,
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
    "A credit, since the UK receives payment",
    "A debit, since the UK supplies pounds",
    "A credit in the UK financial account",
    "An official reserve transaction"
   ],
   "correct": 0,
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
   "id": "w6-g5-01",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Harris says every market answers three questions: when can you trade, how is your trade matched, and what do you know while trading. These correspond to:",
   "options": [
    "Trading sessions, execution systems, market information systems",
    "Trading sessions, clearing systems, market regulation systems",
    "Order types, execution systems, market surveillance systems",
    "Trading hours, settlement systems, market information systems"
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
    "Orders accumulate and all execute at once, at one price matching the most traders",
    "Orders execute one by one, as soon as a buyer and a seller agree on a price",
    "Orders accumulate, then a dealer fills each one at its own quoted price",
    "Orders accumulate, then a broker searches for a counterparty for each one"
   ],
   "correct": 0,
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
    "Call markets win on price discovery; continuous markets win on flexibility",
    "Call markets win on flexibility; continuous markets win on price discovery",
    "Call markets win on transparency; continuous markets win on low costs",
    "Call markets win on low costs; continuous markets win on transparency"
   ],
   "correct": 0,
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
    "A broker finds counterparties without risking capital; a dealer trades for itself",
    "A dealer finds counterparties without risking capital; a broker trades for itself",
    "A broker quotes bid and ask prices; a dealer only matches customer orders",
    "A broker works only on exchange floors; a dealer works only over the phone"
   ],
   "correct": 0,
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
    "It executes immediately against the $50.02 sell order",
    "It waits in the book behind the $50.00 buy order",
    "It executes immediately against the $50.10 sell order",
    "It executes at $50.01, halfway between the best orders"
   ],
   "correct": 0,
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
    "Both are hybrids: NYSE mostly order-driven, Nasdaq mostly dealer-based",
    "Both are hybrids: NYSE mostly dealer-based, Nasdaq mostly order-driven",
    "Both are pure order-driven markets with fully automated matching",
    "Both are pure dealer markets in which public orders never interact"
   ],
   "correct": 0,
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
    "Traders can see quotes and orders before a trade happens",
    "Traders can see trade prices only after a trade happens",
    "Regulators can see all quotes and orders before trading",
    "Traders can see who is behind each order before trading"
   ],
   "correct": 0,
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
    "Bond markets are less transparent, which favours dealers",
    "Bond markets are more transparent, which favours dealers",
    "Bond trades are larger, so dealers charge higher fees",
    "Bonds carry more default risk, so spreads must be wider"
   ],
   "correct": 0,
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
    "The risk-adjusted expected present value of all future cash flows",
    "The price at which the instrument last traded in the market",
    "The accounting book value of the firm's assets minus liabilities",
    "The present value of the cash flows expected over the next year"
   ],
   "correct": 0,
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
    "Trading on stale information already reflected in prices",
    "Trading too slowly on new public information",
    "Overestimating the direction of the price change",
    "Trading on inside information obtained from managers"
   ],
   "correct": 0,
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
    "Layers of review check that analysts' assumptions are consistent",
    "Regulations require them to wait for public announcements",
    "They trade only in call markets that open once a day",
    "They wait for technical signals to confirm their estimates"
   ],
   "correct": 0,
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
    "Precise and orthogonal: right exactly when others are not",
    "Fast and aggressive: first to trade on public information",
    "Precise and correlated: right when everyone else is right",
    "Patient and stealthy: always splitting orders into small pieces"
   ],
   "correct": 0,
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
    "Aggressive trading; its large orders signal information and move the price",
    "Stealth trading; its small orders risk the edge leaking before completion",
    "Aggressive trading; its large orders delay execution until the news is out",
    "Stealth trading; its small orders signal information and move the price"
   ],
   "correct": 0,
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
    "Prices aren't always informative, since uninformed trades push them off value",
    "Prices are always informative, so informed traders trade only for liquidity",
    "Fundamental values are well known, so trading is mainly between the uninformed",
    "Informed traders profit only from each other, since the uninformed stop trading"
   ],
   "correct": 0,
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
    "Informed traders learn from their mistakes, so the patterns disappear",
    "Regulators ban strategies that exploit patterns, so traders stop using them",
    "Patterns only exist in call markets, which are becoming less common",
    "Technical traders all use the same charts, so their trades cancel out"
   ],
   "correct": 0,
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
    "It raises informed traders' profits from the uninformed",
    "It makes prices reflect information more quickly",
    "It lowers the cost of becoming an informed trader",
    "It allows prices to become more informative still"
   ],
   "correct": 0,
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
    "The entire limit order book is visible to everyone",
    "Only the best bid and offer are visible to everyone",
    "The entire order book is visible to members only",
    "No orders are visible until after they execute"
   ],
   "correct": 0,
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
   "src": "G8 slides",
   "type": "open",
   "q": "Compare the goods-market, asset-market and microstructure approaches to exchange rates. Which assumptions does microstructure relax?",
   "a": "<ul><li><b>Goods market</b> (pre-1970s): currency demand comes from trade in goods and services.</li><li><b>Asset market</b> (from the 1970s): from purchases and sales of assets; focus on expected returns and public macro fundamentals.</li><li><b>Microstructure</b> (from the 1990s): also asset trades, but focuses on how trading reveals information and sets the price.</li></ul><p><b>Three assumptions relaxed</b> (Lyons 2001):</p><ol><li><b>Information:</b> not all relevant information is public.</li><li><b>Players:</b> participants differ in motives, beliefs and horizons.</li><li><b>Institutions:</b> how trading is organised and observed affects prices.</li></ol><p>Complementary, not competing: the hybrid model ΔP = f(i, m, z) + g(X, I, Z) + ε combines fundamentals with order flow X and dealer inventories I.</p>"
  },
  {
   "id": "w8-g7-02",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "What is the Meese–Rogoff puzzle, and how does the microstructure approach respond to it?",
   "a": "<p><b>Meese & Rogoff (1983):</b> structural macro models (money, interest rates, output) failed to beat a random walk at 1–12 month horizons, even using realised future values of their variables. Meese (1990): the share of monthly or quarterly changes current models explain is \"essentially zero\".</p><p><b>Microstructure response:</b> open the black box between fundamentals and the price. Non-dealers learn about fundamentals, which shapes their trades, so order flow carries the information; dealers infer it from the flow and revise quotes. Order flow is the <b>missing link</b>: the proximate cause, with information as the underlying cause.</p><p><b>Evidence:</b> daily DM/$ changes regressed on interdealer order flow give R² above 60% (May–Aug 1996).</p>"
  },
  {
   "id": "w8-g7-03",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "Distinguish trading volume from signed order flow. A dealer quoting EUR/USD sees A buy €10m, B buy €10m and C sell €5m: compute both and explain why identical orders can carry different information.",
   "a": "<ul><li><b>Volume</b> (unsigned, directionally blind): 10 + 10 + 5 = <b>€25m</b>.</li><li><b>Signed order flow</b> (buyer- minus seller-initiated): +10 + 10 − 5 = <b>+€15m</b>.</li></ul><p>A buys because it expects the euro to appreciate (information about value); B buys to pay a supplier (a liquidity need); C reduces euro exposure. A's and B's orders look identical but differ in information content, so the dealer must infer it from an imperfect signal.</p>"
  },
  {
   "id": "w8-g7-04",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "Why is FX trading volume so large? Explain hot-potato trading.",
   "a": "<p>FX turnover is huge (about $9.6 trillion a day, BIS 2025). After a customer trade, dealers pass the unwanted position from dealer to dealer to manage inventory: a €50m customer sale passes through banks A to D as €50m, €40m, €30m, €20m, recording <b>€140m</b> of volume from one €50m trade (Lyons 2001; Burnham 1991).</p><p><b>Key point:</b> high volume does not mean an equal amount of new information entered the market. Much of it is inventory redistribution, which is why signed order flow, not volume, is the informative measure.</p>"
  },
  {
   "id": "w8-g7-05",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "Define private information in the FX market and give the two types, with examples.",
   "a": "<p><b>Private information</b> is (1) not known by all participants at the same time and (2) a superior forecast: it gives lower conditional variance than public information alone.</p><ul><li><b>Payoff information (about V₁):</b> e.g. a central bank intervening quietly through a commercial dealer; multinationals' commercial flows revealing trade-balance data weeks before official statistics.</li><li><b>Non-payoff interim information (about P₁):</b> divergent interpretations of the same public news, aggregated through order flow; dealers' superior knowledge of their own and others' inventories. Changes in aggregate inventory require a risk premium, so the price must adjust even if expected payoffs are unchanged.</li></ul><p><b>Price = E[V₁] / (1 + d):</b> order flow moves the price either through the numerator (payoff news) or the denominator (discount rate: inventory effects, which are temporary, and portfolio balance, which is persistent).</p>"
  },
  {
   "id": "w8-g7-06",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "What four types of empirical evidence show that order flow is informative?",
   "a": "<ol><li><b>Price effects and persistence:</b> a strong positive relationship between order flow and exchange-rate changes that persists over time.</li><li><b>Spreads:</b> dealers widen bid-ask spreads against certain order flow, protecting themselves from informed traders.</li><li><b>Volatility and trading halts:</b> comparing volatility when trading is halted and when it's open isolates the information revealed by trading itself.</li><li><b>Dealer surveys:</b> dealers say they extract information from the flow they see and update their beliefs about the currency's value.</li></ol><p>Private information is broadcast gradually: customer → dealer → interdealer market → the whole market.</p>"
  },
  {
   "id": "w8-g7-07",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "What did Evans & Lyons (2005) find about customer order flow, and what are the limits of the order-flow approach?",
   "a": "<ul><li><b>Explanatory power:</b> customer order flow models reach R² of 50–60%+ across major pairs, against under 5% for traditional macro models at daily/weekly horizons.</li><li><b>Price impact:</b> a $1bn net customer buy imbalance gives an immediate, permanent appreciation of about 0.5% (no mean reversion in impulse responses).</li><li><b>Leading indicator:</b> today's customer order flow anticipates macro surprises (GDP growth, inflation, money supply) 1–4 quarters ahead, so it carries fundamental payoff signals, not just dealer noise.</li></ul><p><b>Limits:</b> signed order flow is proprietary data held by major desks; it rules short and medium horizons, but in the long run (3–5+ years) rates re-anchor to PPP; and modern high-frequency trading adds automated market-making noise that has to be filtered out.</p>"
  },
  {
   "id": "w1-l1-17",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "The BoP identity is written BP ≡ Current + Capital + Financial + EO = 0. What is EO?",
   "options": [
    "Errors and omissions",
    "Exchange obligations",
    "Equity outflows",
    "Export orders"
   ],
   "correct": 0,
   "explain": "Double-entry bookkeeping makes the BoP sum to zero; errors and omissions absorb measurement gaps (the US 2021 statistical discrepancy was $137bn)."
  },
  {
   "id": "w1-l1-18",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "Why is the current account only approximately equal to net exports X − M?",
   "options": [
    "It also includes net primary income and net transfers",
    "It also includes net capital transfers and reserves",
    "It also includes net purchases of foreign assets",
    "It excludes services and covers goods trade only"
   ],
   "correct": 0,
   "explain": "CA = net exports + net primary income + net current transfers, so CA ≈ X − M = Y − E only when income and transfers are small."
  },
  {
   "id": "w1-l1-19",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "In 2021 the US overall (official settlements) balance was about −$152bn. How was it financed, according to the course table?",
   "options": [
    "Mainly by foreign central banks adding US assets (~$153bn)",
    "Mainly by the US selling its own reserve assets (~$152bn)",
    "Mainly by the statistical discrepancy item (~$137bn)",
    "Mainly by private foreign lending to the US (~$533bn)"
   ],
   "correct": 0,
   "explain": "B + OR = 0. A deficit is matched by a fall in the country's own reserves or by foreign officials accumulating its assets. For the US it was the latter, since foreign central banks hold dollar reserves."
  },
  {
   "id": "w1-l1-20",
   "topics": [
    "w1"
   ],
   "src": "Lecture 1",
   "type": "mcq",
   "q": "From the US international investment position table (1897–2021), when did the US go from net creditor to net debtor?",
   "options": [
    "Between 1980 and 1994",
    "Between 1914 and 1930",
    "Between 1946 and 1960",
    "Between 2008 and 2010"
   ],
   "correct": 0,
   "explain": "Net position: +$296.9bn in 1980, −$110.3bn in 1994, −$18,101bn in 2021. Persistent current-account deficits (borrowing flows) turned the stock negative."
  },
  {
   "id": "w2-g1-21",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "A dealer quotes EUR/USD 1.5474/84. What does this mean?",
   "options": [
    "The dealer buys euros at 1.5474 and sells them at 1.5484: a 10-pip spread",
    "The dealer sells euros at 1.5474 and buys them at 1.5484: a 10-pip spread",
    "The dealer buys euros at 1.5474 and sells them at 1.5484: a 1-pip spread",
    "The dealer buys euros at 1.5484 and sells them at 1.5474: an 84-pip spread"
   ],
   "correct": 0,
   "explain": "Bid = the price the dealer pays for the base currency; offer = the price it sells at. The quote can move by 10 pips (e.g. from 1.5464/74) while the spread stays at 10 pips in normal conditions."
  },
  {
   "id": "w2-g1-22",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Why do retail customers get a worse exchange rate than banks trading with each other?",
   "options": [
    "Interbank rates apply to trades of about $1m+; the gap on small trades pays the bank",
    "Retail trades settle two days later, so they carry a higher interest charge",
    "Retail customers must use the official rate, which central banks set lower",
    "Banks pass on a fixed tax on retail FX trades that interbank trades avoid"
   ],
   "correct": 0,
   "explain": "In the ExxonMobil example the bank converts deposits at the quoted rate; smaller retail trades get less favourable rates."
  },
  {
   "id": "w2-g1-23",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Which group does the course list as safe-haven currencies?",
   "options": [
    "AUD, NZD, CAD",
    "USD, CHF, JPY",
    "SEK, NOK",
    "HKD, SAR, AED"
   ],
   "correct": 1,
   "explain": "AUD, NZD and CAD are commodity currencies; HKD, SAR and AED are managed or pegged."
  },
  {
   "id": "w2-g1-24",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Quotes: $1.20/€, €0.90/£ and $1.10/£. Starting with $1,000, which round trip makes a riskless profit, and about how much?",
   "options": [
    "$ → € → £ → $, about $18.50",
    "$ → £ → € → $, about $18.50",
    "$ → € → £ → $, about $20.00",
    "$ → £ → € → $, about $20.00"
   ],
   "correct": 0,
   "explain": "The implied $/£ cross rate is 1.20 × 0.90 = $1.08, but the market pays $1.10, so the pound is dear: $1,000 → €833.33 → £925.93 → $1,018.52. Triangular arbitrage pushes the quotes back into line."
  },
  {
   "id": "w2-g1-25",
   "topics": [
    "w2"
   ],
   "src": "G1 slides",
   "type": "mcq",
   "q": "Why does the course call the exchange rate an asset price?",
   "options": [
    "Like other assets, its value depends on expected returns and expectations of its future level",
    "Like other assets, it is traded only by banks, funds and other financial institutions",
    "Like other assets, it is set mainly by central banks through official intervention",
    "Like other assets, it moves one-for-one with the domestic stock market index"
   ],
   "correct": 0,
   "explain": "Currency deposits are assets: savers compare their expected returns (interest + expected currency gain), risk and liquidity."
  },
  {
   "id": "w6-g5-20",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "In Harris's Table 5-1, who provides liquidity in an order-driven market?",
   "options": [
    "Public traders, matched by the trading rules and order book",
    "Dealers, who must quote on both sides of the market",
    "Brokers, who search for counterparties for their clients",
    "Public traders, matched by brokers who arrange each trade"
   ],
   "correct": 0,
   "explain": "Quote-driven: dealers. Order-driven: public traders via rules and the order book. Brokered: public traders, with a broker arranging the trade. Hybrid: a mix."
  },
  {
   "id": "w6-g5-21",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Roughly what share of total revenue do many major exchanges earn from selling market data?",
   "options": [
    "About 1%",
    "About 20%",
    "About 50%",
    "About 80%"
   ],
   "correct": 1,
   "explain": "Exchanges profit from reselling the information trades generate, with real-time access paid and delayed (15–20 min) data free. That is price discrimination by time-sensitivity."
  },
  {
   "id": "w6-g5-22",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Besides standing limit orders, an order book can hold stop orders and market-if-touched orders. What is special about them?",
   "options": [
    "They stay inactive until a certain price is reached",
    "They execute immediately at the best available price",
    "They are visible only to dealers, not to the public",
    "They can only be submitted during the opening call"
   ],
   "correct": 0,
   "explain": "Knowing what others intend to do is valuable enough that some traders profit by trading ahead of order flow, one form of informed trading."
  },
  {
   "id": "w6-g5-23",
   "topics": [
    "w6"
   ],
   "src": "G5 slides",
   "type": "mcq",
   "q": "Soybean oil and soybean meal look like different products. Why might an arbitrageur trade them against each other?",
   "options": [
    "Their values depend on common fundamentals such as weather and pests",
    "They are traded on the same exchange with the same tick sizes",
    "Their prices are fixed in a constant ratio by the exchange",
    "They are identical instruments listed under different names"
   ],
   "correct": 0,
   "explain": "Instruments are \"similar\" when their values share fundamentals. Arbitrageurs enforce the law of one price across them."
  },
  {
   "id": "w4-g3-01",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "What is exchange-rate risk? Distinguish hedging from speculating, and explain long and short positions.",
   "a": "<p><b>Exchange-rate risk:</b> the value of your income, wealth or net worth changes when exchange rates change <i>unpredictably</i>. The key is uncertainty about the future rate. Under floating rates, spot rates change minute to minute; under fixed rates they move within a band and can jump on a devaluation or revaluation.</p><p><b>Examples:</b> an American tourist needing yen loses if the yen appreciates. A US investor in Mexican stocks loses dollar value if the peso depreciates more than expected.</p><ul><li><b>Hedging:</b> reduce or eliminate an existing exposure by offsetting a net asset or liability position in the foreign currency.</li><li><b>Speculating:</b> take or keep an exposed position, betting rates move in your favour.</li><li><b>Long</b> = net asset position in a currency; <b>short</b> = net liability position.</li></ul><p>The same person can hedge in one situation and speculate in another.</p>"
  },
  {
   "id": "w4-g3-02",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Explain how a forward contract works and how a firm uses it to hedge. Use the textbook example and the three other hedging situations.",
   "a": "<p><b>Forward contract:</b> an agreement today to exchange currencies on a future date at a rate set today. Banks tailor amount and date; 30, 90 and 180 days are common. Forward rate ≠ future spot rate.</p><p><b>Example:</b> a US firm owes £100,000 in 90 days (a net liability in pounds). It buys £100,000 forward at $1.2380/£, creating a pound asset that offsets the liability: a <b>perfect hedge</b>. It pays $123,800 whatever the future spot rate.</p><ul><li>US firm <b>receives</b> £1m in 60 days → <b>sell</b> pounds forward.</li><li>British firm <b>owes</b> $200k in 30 days → <b>buy</b> dollars forward.</li><li>British individual inherits $2m in 180 days → <b>sell</b> dollars forward.</li></ul><p>Rule: take the forward position opposite to the exposure you already have.</p>"
  },
  {
   "id": "w4-g3-03",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "How can a forward contract be used to speculate? Work through the textbook example in both outcomes, and explain how speculation affects the forward rate.",
   "a": "<p><b>Setup:</b> spot ≈ $1.24/£, 90-day forward $1.2380/£, speculator expects $1.10/£ → <b>sell £10m forward</b>.</p><ul><li><b>Forecast right</b> (spot $1.10): buy £10m spot for $11.00m, deliver at $12.38m → <b>profit $1.38m</b>.</li><li><b>Forecast wrong</b> (spot $1.50): buy £10m for $15.00m, deliver at $12.38m → <b>loss $2.62m</b>. The contract must be honoured anyway.</li></ul><p><b>Effect on the forward rate:</b> if many expect the pound to depreciate, they sell pounds forward, raising forward supply and pushing the forward value of the pound down. Hypothesis: speculation drives the forward rate toward the <b>average expected future spot rate</b>.</p>"
  },
  {
   "id": "w4-g3-04",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Use the \"lake diagram\" to compare investing at home with a covered investment abroad. Define the covered interest differential and its approximation.",
   "a": "<p>A US investor has $1 today and wants dollars in 90 days.</p><ul><li><b>Road A (home):</b> 1 + i<sub>US</sub>.</li><li><b>Road B (Britain, covered):</b> buy £ spot (×1/e), invest (×(1 + i<sub>UK</sub>)), sell the proceeds forward (×f) → (1 + i<sub>UK</sub>) · f/e.</li></ul><p><b>Covered differential:</b> CD = (1 + i<sub>UK</sub>) · f/e − (1 + i<sub>US</sub>). CD > 0 → go via Britain; CD &lt; 0 → stay home.</p><p><b>Approximation:</b> forward premium F = (f − e)/e, so CD ≈ F + (i<sub>UK</sub> − i<sub>US</sub>).</p><p><b>Chapter numbers:</b> e = f = $2.00/£, i<sub>UK</sub> = 4%, i<sub>US</sub> = 3% (90 days) → CD ≈ 0 + 1% = +1%: Britain wins, with no exchange-rate risk because the forward locks in the conversion.</p>"
  },
  {
   "id": "w4-g3-05",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "UK 4%, US 3% (90 days), spot = forward = $2.00/£. Show a covered interest arbitrage \"lap\" with $20 million and compute the profit.",
   "a": "<ol><li>Sell $20m spot → <b>£10m</b>.</li><li>Invest in UK T-bills at 4% → £10.4m in 90 days.</li><li>Sell £10.4m forward at $2.00 → <b>$20.8m</b> in 90 days (vs $20.6m at home).</li><li>Borrow against it at 3%: $20.8m ÷ 1.03 = $20,194,175 today → <b>profit ≈ $194,175 (≈1%)</b>.</li></ol><p>Riskless, since spot, interest and forward rates are all locked in on day one, as long as nobody defaults. Costs: fees and part of a credit line. \"The ultimate in hedging.\"</p>"
  },
  {
   "id": "w4-g3-06",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Same rates (UK 4%, US 3%, spot $2.00/£), but forward sterling is at a 2% discount ($1.96/£). What is the covered differential, which way should the arbitrageur go, and what is the profit on £10 million?",
   "a": "<p><b>CD ≈ F + (i<sub>UK</sub> − i<sub>US</sub>) = −2% + 1% = −1%</b> → Britain is now worse, so lap the other way.</p><ol><li>Borrow £10m in the UK at 4% (repay £10.4m).</li><li>Sell £10m spot at $2.00 → $20m.</li><li>Invest $20m in the US at 3% → $20.6m.</li><li>Buy £10.4m forward at $1.96 → costs $20.384m.</li></ol><p><b>Profit = $20.6m − $20.384m = $216,000 (≈1%)</b> in 90 days. Whichever way the gap points, there is a riskless lap.</p>"
  },
  {
   "id": "w4-g3-07",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Why can a covered interest differential not last? State covered interest parity and what it implies for spot, forward and interest rates.",
   "a": "<p><b>Everyone runs the same lap</b> (CD > 0 case):</p><ul><li>buying £ spot → <b>spot rate rises</b>;</li><li>selling £ forward → <b>forward rate falls</b>;</li><li>money leaves dollar assets → <b>US rates rise</b>;</li><li>money floods into UK bills → <b>UK rates fall</b>.</li></ul><p>Every move shrinks the gap to zero (Keynes, himself an arbitrageur, argued these profits eliminate themselves).</p><p><b>CIP (CD = 0):</b> F = i<sub>US</sub> − i<sub>UK</sub>, or F + i<sub>UK</sub> = i<sub>US</sub>. What you gain on interest you give back on the currency. Example: parity forward ≈ $1.98/£, a 1% discount, so the covered UK return ≈ 4% − 1% = 3% = the US rate.</p><p><b>Four linked rates:</b> move one of e, f, i<sub>US</sub>, i<sub>UK</sub> and another must move. Spot and forward rise and fall together; a currency at a forward discount signals that its interest rate is higher.</p>"
  },
  {
   "id": "w4-g3-08",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "What is an uncovered international investment? Define the expected uncovered differential (EUD), state UIP, and explain why anyone would invest uncovered.",
   "a": "<p><b>Uncovered:</b> no forward contract, so the proceeds are converted at the <i>future spot rate</i>, which is unknown today. The return is expected, not guaranteed.</p><p><b>EUD = (1 + i<sub>UK</sub>) · e<sup>ex</sup>/e − (1 + i<sub>US</sub>) ≈ expected appreciation of the £ + (i<sub>UK</sub> − i<sub>US</sub>)</b>. Same as CD, with the expected future spot rate in place of the forward rate. Example: e = e<sup>ex</sup> = $2.00, 4% vs 3% → EUD ≈ +1%, but uncertain.</p><p><b>UIP (EUD = 0)</b>, also called the international Fisher effect:</p><ul><li><i>Currency view:</i> a currency is expected to appreciate by about as much as its interest rate is lower.</li><li><i>Return view:</i> expected uncovered return abroad = return at home.</li></ul><p>Example: with e<sup>ex</sup> = $2.00, UIP needs spot ≈ $2.02, so the £ is expected to depreciate ~1%, offsetting Britain's 1-point advantage.</p><p><b>Why invest uncovered:</b> a higher expected return may compensate for the risk, and what matters is the contribution to <i>portfolio</i> risk; diversification can reduce overall risk.</p>"
  },
  {
   "id": "w4-g3-09",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Does covered interest parity hold? Discuss the evidence before and after 2007.",
   "a": "<ul><li><b>Earlier deviations</b> were tied to actual or threatened capital controls (e.g. the Mitterrand election in France, 1981).</li><li><b>Normally</b> arbitrage opportunities were small and lasted usually less than a minute; before August 2007 deviations were very small.</li><li><b>After Lehman (Sept 2008)</b> deviations widened sharply: counterparty risk rose, investors fled to ultra-safe positions, and banks were less willing to arbitrage. The pandemic brought renewed deviations.</li><li><b>Regulation:</b> tighter bank capital and liquidity rules after the crisis; banks shrink balance sheets around year-end for regulatory reporting, so arbitrage falls and deviations show a <b>seasonal pattern</b>.</li></ul><p><b>Conclusion:</b> CIP still works reasonably well, but less tightly than before 2007. (Literature from the discussion deck: Du, Tepper & Verdelhan 2018; Du & Schreger 2022.)</p>"
  },
  {
   "id": "w4-g3-10",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Why is uncovered interest parity hard to test, what does the evidence show, and why might it not hold?",
   "a": "<p><b>Hard to test:</b> true expectations of future spot rates are not observable.</p><ul><li><b>Surveys</b> of market participants (Pugel fig. 18.4) often show large expected uncovered differentials, so UIP holds less closely than CIP.</li><li><b>Actual-return studies:</b> uncovered differentials are not completely random and, in some periods, not zero on average.</li></ul><p><b>Why UIP fails:</b> (1) <b>exchange-rate risk</b>: investors want a risk premium; (2) <b>expectation errors</b>: forecasts are systematically biased, often by more than any plausible risk premium.</p><p><b>Why expectations may be biased:</b></p><ol><li><b>Market inefficiency</b>: consistent systematic errors (the most troubling).</li><li><b>Slow learning</b> about how rates behave.</li><li><b>Peso problem</b>: a correctly expected sudden large shift that hasn't happened yet makes forecasts look biased.</li></ol><p><b>Conclusion:</b> UIP is a useful rough approximation that applies imperfectly.</p>"
  },
  {
   "id": "w4-g3-11",
   "topics": [
    "w4"
   ],
   "src": "G3 slides",
   "type": "open",
   "q": "Is the forward rate an unbiased predictor of the future spot rate? Explain how this question links to CIP and UIP.",
   "a": "<p>With substantial speculation, the forward rate should equal the market's <b>average expected future spot rate</b>.</p><ul><li><b>CIP</b> links the interest differential to the current <b>forward</b> rate.</li><li><b>UIP</b> links it to the <b>expected future spot</b> rate.</li></ul><p>The only difference is replacing f with e<sup>ex</sup>. So where CIP holds, testing whether the forward rate predicts the future spot rate <b>is the same test as UIP</b>.</p><p><b>Evidence:</b> Fama (1984) found slopes well below 1, often negative (the forward premium puzzle); Zigraiova et al. (2021) find developed-country slopes of 0.23–0.45 after bias correction, emerging markets ≈ 1. So the forward rate is a biased predictor for major currencies, consistent with UIP holding only roughly.</p>"
  },
  {
   "id": "w8-g8-01",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "Describe the two stages of information processing in the FX market (Lyons 2001).",
   "a": "<ol><li><b>Non-dealers</b> (funds, firms, investors) learn about fundamentals from direct sources and form expectations, so they trade. Their trades are the order flow.</li><li><b>Dealers</b> can't see those sources, but they observe the order flow, infer the underlying information, and <b>revise their quotes</b>, which sets the price.</li></ol><p>Key insight: trading reveals information that isn't directly observable. Order flow is the transmission channel between dispersed information and the exchange rate.</p>"
  },
  {
   "id": "w8-g8-02",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "What are the four key insights of FX microstructure, and which big puzzles does it try to address?",
   "a": "<p><b>Four insights</b> (Lyons 2001, §1.3):</p><ol><li><b>Order flow matters</b>: prices are set by dealers reading real orders, not a Walrasian auctioneer.</li><li><b>Effects can be long-lived</b> when order flow carries information.</li><li><b>Relevant to macroeconomists</b>: micro tools explained the 1987 crash and the Asian crises.</li><li><b>An information perspective</b>: rates depend on how dispersed information is aggregated into price.</li></ol><p><b>Puzzles:</b> <i>determination</i> (macro explains little under ~2 years), <i>excess volatility</i> (rates move more than fundamentals), <i>forward bias</i> (predictable but unexplained excess returns), plus the huge trading volume (~$9.6tn/day, BIS 2025).</p>"
  },
  {
   "id": "w8-g8-03",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "Order flow moves prices through inventory effects and through information or portfolio-balance effects. Explain the difference and why it matters for persistence.",
   "a": "<ul><li><b>Inventory effect (temporary):</b> a large client sell order skews a dealer's inventory; to manage risk the dealer lowers its midquote to attract buyers; once its book is balanced the price usually reverts. Typical of <b>uninformed (liquidity) trades</b>.</li><li><b>Information / portfolio-balance effect (persistent):</b> a large strategic trade (e.g. a global macro fund) signals a change in fundamentals or in the risk premium the market requires; the dealer shifts the rate permanently. Typical of <b>informed trades</b>.</li></ul><p>So whether order-flow effects last depends on the mechanism, not on volume. In price terms: payoff news changes E[V₁] (numerator); inventory and portfolio balance change the discount rate (denominator).</p>"
  },
  {
   "id": "w8-g8-04",
   "topics": [
    "w8"
   ],
   "src": "G8 slides",
   "type": "open",
   "q": "Write out the macro, micro and hybrid models of exchange-rate determination and explain what each assumes.",
   "a": "<ul><li><b>Macro (asset approach):</b> ΔP<sub>t</sub> = f(i, m, z) + ε<sub>t</sub>. Public fundamentals (interest rates i, money m, other macro z) drive the price; order flow plays no role.</li><li><b>Micro:</b> ΔP<sub>t</sub> = g(X, I, Z) + ε<sub>t</sub>. The trading process drives the price: signed order flow X, dealer inventories I, other micro variables Z.</li><li><b>Hybrid:</b> ΔP<sub>t</sub> = f(i, m, z) + g(X, I, Z) + ε<sub>t</sub>. Fundamentals and trading work together.</li></ul><p>Key idea: microstructure does not replace fundamentals; it explains how information about them reaches prices.</p>"
  },
  {
   "id": "w4-exam-01",
   "topics": [
    "w4"
   ],
   "src": "Exam prep",
   "type": "open",
   "q": "Exam-style: \"Covered interest parity is an arbitrage condition, uncovered interest parity is not.\" Discuss, with reference to the empirical evidence.",
   "a": "<p><b>Agree.</b> Structure your answer in four steps:</p><ol><li><b>CIP:</b> F ≈ i<sub>home</sub> − i<sub>foreign</sub>. Any gap can be exploited with no exchange-rate risk (spot, invest, sell forward; all locked in today), so arbitrage (spot↑, forward↓, home rate↑, foreign rate↓) closes it.</li><li><b>UIP:</b> uses the <i>expected</i> future spot rate. The investor bears exchange-rate risk, so it is a risk-return choice, not arbitrage; deviations can persist as a risk premium.</li><li><b>Evidence:</b> CIP held within seconds and fractions of a point for major currencies before 2007, broke down after Lehman (counterparty risk, regulation, year-end effects; Du, Tepper & Verdelhan 2018). UIP holds only roughly: survey expectations show large expected differentials, and Fama (1984) found the forward premium puzzle (high-rate currencies appreciate).</li><li><b>Why UIP fails:</b> risk premia, expectation errors (inefficiency, slow learning, peso problem), funding limits on carry traders (Aug 2024 yen unwind). Recent work makes it conditional: long horizons, regimes, capital controls (Chinn & Meredith; Engel et al. 2022; Aziz 2024).</li></ol><p><b>Conclude:</b> CIP is close to a law (with frictions since 2007); UIP is a benchmark, not a forecast.</p>"
  },
  {
   "id": "w8-exam-01",
   "topics": [
    "w8"
   ],
   "src": "Exam prep",
   "type": "open",
   "q": "Exam-style: \"Order flow, not macroeconomic fundamentals, determines exchange rates.\" Discuss.",
   "a": "<p><b>Partly agree, at short horizons only.</b> Structure your answer in four steps:</p><ol><li><b>The problem:</b> macro models can't beat a random walk at 1–12 months (Meese & Rogoff 1983) and explain under 5% of daily or weekly moves.</li><li><b>Microstructure evidence:</b> order flow explains ~64% of daily DM/$ changes (Evans & Lyons 2002), and customer flow reaches 50–60%+ (Evans & Lyons 2005). A $1bn net purchase moves the rate ~0.5% permanently. It is informative: dealers widen spreads, and trading halts change volatility.</li><li><b>But it is the messenger:</b> order flow aggregates dispersed information about fundamentals (two-stage process) and forecasts macro surprises 1–4 quarters ahead. Fundamentals are the underlying cause, order flow the proximate cause (hybrid model).</li><li><b>Limits:</b> causality runs both ways (stop-loss cascades, Osler 2005); effects can be temporary (inventory) or persistent (information, portfolio balance); the data are proprietary; in the long run rates re-anchor to PPP.</li></ol><p><b>Conclude:</b> order flow explains <i>how</i> fundamentals reach prices; it complements rather than replaces them.</p>"
  },
  {
   "id": "w1-pu16-01",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "A country's national saving is private saving of $806bn minus a government budget deficit of $128bn, and domestic investment is $777bn. Its current account balance is:",
   "options": [
    "+$29bn",
    "−$99bn",
    "+$157bn",
    "−$128bn"
   ],
   "correct": 1,
   "explain": "National saving S = 806 − 128 = 678. CA = S − I_d = 678 − 777 = −$99bn. (Pugel end-of-chapter problem 1.)"
  },
  {
   "id": "w1-pu16-02",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Exports of goods $330, imports of goods $198, service exports $196, service imports $204, net income +$3, net transfers −$8. What are the goods and services balance and the current account balance?",
   "options": [
    "+$124 and +$119",
    "+$132 and +$127",
    "+$124 and +$129",
    "−$124 and −$119"
   ],
   "correct": 0,
   "explain": "G&S = 330 − 198 + 196 − 204 = 124; CA = 124 + 3 − 8 = 119. (Pugel problem 8a.)"
  },
  {
   "id": "w1-pu16-03",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Same country: CA = +$119; residents increase holdings of foreign assets by $202 and foreigners increase holdings of its assets by $102 (both excluding reserves); statistical discrepancy +$4. What happens to its official reserves?",
   "options": [
    "Reserves rise by $23 (official settlements surplus)",
    "Reserves fall by $23 (official settlements deficit)",
    "Reserves rise by $100 (financial account deficit)",
    "Reserves fall by $119 (current account surplus)"
   ],
   "correct": 0,
   "explain": "FA = −202 + 102 = −100. B = CA + FA + discrepancy = 119 − 100 + 4 = +23, so official reserves change by −23 in the accounts (a debit), meaning the country adds $23 to its reserve holdings."
  },
  {
   "id": "w1-pu16-04",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Exports of goods and services $200, imports $160, income received $60, net transfers −$40. For which values of income paid to foreigners (P) is the country a net borrower?",
   "options": [
    "P > 60",
    "P < 60",
    "P > 40",
    "P > 100"
   ],
   "correct": 0,
   "explain": "CA = 200 − 160 + 60 − P − 40 = 60 − P. Net borrower means CA < 0, so P > 60. The goods and services balance is +40 whatever P is. (Pugel problem 10.)"
  },
  {
   "id": "w1-pu16-05",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Which transaction contributes to a US current account surplus?",
   "options": [
    "Boeing barters a $100m plane for $100m of Mexican hotel services",
    "The US borrows $100m long-term from Saudi Arabia to buy $100m of Saudi oil",
    "The US sells a $100m jet to Turkey, paid from Turkey's bank account",
    "A British investor buys $100m of IBM bonds from a US owner"
   ],
   "correct": 2,
   "explain": "The jet is a CA credit with a financial-account debit. Barter nets to zero in the CA; the oil is a CA debit; the bond sale stays entirely in the financial account. (Pugel problem 5.)"
  },
  {
   "id": "w1-pu16-06",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "National expenditure E rises by $150bn and production Y by $100bn, other things equal. The current account balance:",
   "options": [
    "Rises by $50bn",
    "Falls by $50bn",
    "Rises by $250bn",
    "Is unchanged"
   ],
   "correct": 1,
   "explain": "CA ≈ Y − E: the change is 100 − 150 = −50. (Pugel problem 6c.)"
  },
  {
   "id": "w1-pu16-07",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "A country gives a foreign transport authority $500m of equipment it produced, as disaster aid. Its current account balance:",
   "options": [
    "Rises by $500m",
    "Falls by $500m",
    "Is unchanged",
    "Moves to the financial account"
   ],
   "correct": 2,
   "explain": "The export is a credit and the gift is recorded as an equal unilateral-transfer debit, both inside the current account (like Pugel's US wheat aid to Mali)."
  },
  {
   "id": "w1-pu16-08",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "A country with a current account surplus wants to reduce it. Would getting its people to save more and spend less help?",
   "options": [
    "No: higher saving raises S − I_d, so the surplus grows",
    "Yes: higher saving lowers S − I_d, so the surplus shrinks",
    "Yes: lower spending reduces Y − E, so the surplus shrinks",
    "No: saving affects investment, not the current account"
   ],
   "correct": 0,
   "explain": "CA = S − I_d ≈ Y − E. More saving and less spending widen the surplus. (Pugel problem 7.)"
  },
  {
   "id": "w1-pu16-09",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Which of these can finance a country's current account deficit?",
   "options": [
    "Foreigners buying newly issued shares in the country's start-ups",
    "Residents receiving dividends on shares they own in foreign firms",
    "Residents buying newly issued bonds of foreign governments",
    "Residents increasing their deposits held in foreign banks"
   ],
   "correct": 0,
   "explain": "Financing means a financial inflow (credit outside the CA). Selling assets to foreigners or residents selling foreign assets finances the deficit; dividends are a current-account item. (Pugel problem 9.)"
  },
  {
   "id": "w1-pu16-10",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "A country's residents own $30bn of foreign bonds; its central bank holds $20bn of gold and $15bn of foreign-currency reserves; foreign firms own $40bn of direct investment there; foreigners own $25bn of its companies' bonds. Its international investment position is:",
   "options": [
    "Zero: neither creditor nor debtor",
    "+$65bn: a net creditor country",
    "−$65bn: a net debtor country",
    "+$20bn: a net creditor country"
   ],
   "correct": 0,
   "explain": "Assets 30 + 20 + 15 = 65; liabilities 40 + 25 = 65; net = 0. A CA surplus next year would make it a net creditor. (Pugel problem 12.)"
  },
  {
   "id": "w1-pu16-11",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Which assets count as official international reserves?",
   "options": [
    "Gold, FX assets, the IMF reserve position and SDRs held by monetary authorities",
    "Gold, FX assets, and all other foreign assets owned by any government agency",
    "Gold, FX assets, and the foreign assets of residents' commercial banks",
    "Gold and SDRs only, since FX assets are recorded in the financial account"
   ],
   "correct": 0,
   "explain": "\"Official\" means held by monetary-type officials, not all of government. Today most reserves are foreign-exchange assets (for the US: euro and yen; for others often dollars). SDRs are a reserve asset created by the IMF."
  },
  {
   "id": "w1-pu16-12",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "In Pugel's terminology, a foreign resident increasing her holdings of US bonds is, for the US:",
   "options": [
    "A capital export (debit)",
    "A capital import (credit)",
    "A current-account credit",
    "An official reserve transaction"
   ],
   "correct": 1,
   "explain": "Following the funds: money flows into the US now, so it's a credit, often called a capital import. Following the asset, the US is exporting a financial asset. US residents buying foreign assets are capital exports (debits)."
  },
  {
   "id": "w1-pu16-13",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "The US 2021 statistical discrepancy was a credit of $137bn. What does that tell you?",
   "options": [
    "Credits were less fully measured than debits, so some inflows were missed",
    "Debits were less fully measured than credits, so some outflows were missed",
    "The current account was overstated by $137bn through double counting",
    "Official reserves rose by $137bn without being recorded as reserves"
   ],
   "correct": 0,
   "explain": "The discrepancy is the net of errors and omissions on both sides. Pugel suspects undermeasured private capital inflows; in developing countries capital flight is another source."
  },
  {
   "id": "w1-pu16-14",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "A foreign investment in a bond or stock that does not give control of the enterprise is called:",
   "options": [
    "International portfolio investment",
    "International direct investment",
    "Official reserve asset holdings",
    "Capital account asset transfers"
   ],
   "correct": 0,
   "explain": "Direct investment = lending to or ownership in a foreign enterprise largely owned and controlled by the investor (usually a multinational). Portfolio investment = securities held as part of a diversified portfolio."
  },
  {
   "id": "w1-pu16-15",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "According to Pugel, when did the US switch from net creditor to net debtor again?",
   "options": [
    "By early 1989, after the 1980s current account deficits",
    "By early 1946, after the wartime current account deficits",
    "By early 2008, after the 2000s current account deficits",
    "By early 1914, before the First World War began"
   ],
   "correct": 0,
   "explain": "A debtor before WWI, the US became the leading creditor after the war, peaked as a creditor at the end of 1980, and erased 60 years of creditor position in about 9 years."
  },
  {
   "id": "w1-pu16-16",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Pugel's euro-crisis box: what did the international indicators of Greece, Portugal, Spain and Ireland show before the crisis?",
   "options": [
    "Growing CA deficits and investment positions near −100% of GDP",
    "Growing CA surpluses and investment positions near +100% of GDP",
    "Balanced current accounts but rapidly falling official reserves",
    "Growing CA deficits but positive net investment positions"
   ],
   "correct": 0,
   "explain": "Euro entry lowered interest rates and encouraged foreign borrowing to finance spending above income (E > Y). The US net foreign debt in 2009 was only 18% of GDP for comparison."
  },
  {
   "id": "w1-pu16-17",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "Why did Mexico's goods and services balance jump to a surplus of more than 9% of GDP in 1983?",
   "options": [
    "It cut about two-thirds of its imports to service its foreign debt",
    "Its exports roughly tripled after a large devaluation of the peso",
    "Oil prices tripled, raising the value of its exports sharply",
    "It received large aid transfers after the 1982 debt crisis"
   ],
   "correct": 0,
   "explain": "Exports did not grow. Between 1983 and 1987 Mexico ran CA surpluses, reducing its net foreign liabilities."
  },
  {
   "id": "w1-pu16-18",
   "topics": [
    "w1"
   ],
   "src": "Pugel ch. 16",
   "type": "mcq",
   "q": "\"A country whose assets are not held by others as reserves has an official settlements surplus, so its monetary authority must be decreasing its official reserves.\" Is this right?",
   "options": [
    "No: a surplus means its official reserve holdings increase",
    "Yes: a surplus means its official reserve holdings decrease",
    "Yes, but only if the country has a floating exchange rate",
    "No: a surplus leaves its official reserve holdings unchanged"
   ],
   "correct": 0,
   "explain": "B + OR = 0. A surplus means a debit in the official reserves account, i.e. the authority accumulates reserve assets (typically by buying foreign currency in the FX market). (Pugel problem 4.)"
  },
  {
   "id": "w1-kr13-01",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "What is the difference between GNP and GDP?",
   "options": [
    "GNP = GDP plus net factor income received from abroad",
    "GDP = GNP plus net factor income received from abroad",
    "GNP = GDP minus depreciation of the capital stock",
    "GNP = GDP plus net unilateral transfers from abroad"
   ],
   "correct": 0,
   "explain": "GDP measures production within a country's borders. The profits of a Spanish factory with British owners count in Spain's GDP but in Britain's GNP. Krugman uses GNP because it tracks national income more closely."
  },
  {
   "id": "w1-kr13-02",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "Which of these is counted in GNP?",
   "options": [
    "The sale of a used textbook",
    "Paper and ink bought by a publisher to print a book",
    "A $75 visit to the doctor",
    "Buying a share of Microsoft stock"
   ],
   "correct": 2,
   "explain": "Only final goods and services produced in the period count. Intermediate goods are already in the final price (double counting), a used book was counted when first sold, and buying a share is an asset purchase, not investment in the GNP sense."
  },
  {
   "id": "w1-kr13-03",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "How do you get from GNP to national income?",
   "options": [
    "Subtract depreciation, then add net unilateral transfers",
    "Add depreciation, then subtract net unilateral transfers",
    "Subtract depreciation, then subtract net factor income",
    "Subtract government purchases, then add net transfers"
   ],
   "correct": 0,
   "explain": "Depreciation reduces capital owners' income; net unilateral transfers (e.g. foreign aid, pensions paid abroad) are income but not product. Krugman mostly treats GNP and national income as interchangeable."
  },
  {
   "id": "w1-kr13-04",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "Agraria produces 100 bushels of wheat: consumption 75 (55 wheat + 40 gallons of milk at 0.5 bushel each), investment 25, government 10, exports 10, imports 20. Its current account is:",
   "options": [
    "−10",
    "+10",
    "−20",
    "−30"
   ],
   "correct": 0,
   "explain": "CA = EX − IM = 10 − 20 = −10. Domestic spending C + I + G = 110 exceeds output of 100, which is possible only by borrowing 10 from abroad."
  },
  {
   "id": "w1-kr13-05",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "In an open economy, national saving S = Y − C − G equals:",
   "options": [
    "Domestic investment plus the current account",
    "Domestic investment only, as in a closed economy",
    "Domestic investment minus the current account",
    "Domestic investment plus the budget deficit"
   ],
   "correct": 0,
   "explain": "An open economy can save by building domestic capital or by acquiring foreign wealth. A closed economy can only save by investing (S = I)."
  },
  {
   "id": "w1-kr13-06",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "New Zealand builds a hydroelectric plant with materials imported from, and financed by, the US. Other things equal:",
   "options": [
    "NZ investment and its CA deficit both rise; NZ saving need not change",
    "NZ saving and investment both rise; its current account is unchanged",
    "NZ investment rises and its CA improves; NZ saving need not change",
    "NZ saving falls and its CA deficit rises; NZ investment is unchanged"
   ],
   "correct": 0,
   "explain": "From S = I + CA, investment can rise together with foreign borrowing. That is intertemporal trade: NZ imports present output and exports future output."
  },
  {
   "id": "w1-kr13-07",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "Krugman's equation S_p = I + CA + (G − T) says that private saving can be used for:",
   "options": [
    "Domestic investment, buying foreign wealth, and buying new government debt",
    "Domestic investment, buying foreign wealth, and paying the government's taxes",
    "Domestic investment only, since foreign wealth is bought by the government",
    "Buying foreign wealth and government debt only, not domestic investment"
   ],
   "correct": 0,
   "explain": "National saving = private saving (Y − T − C) + government saving (T − G). A larger budget deficit absorbs private saving, other things equal."
  },
  {
   "id": "w1-kr13-08",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "In Krugman's presentation, the fundamental balance of payments identity is:",
   "options": [
    "Current account + capital account = financial account",
    "Current account = financial account + capital account",
    "Financial account + capital account = official reserves",
    "Current account − financial account = capital account"
   ],
   "correct": 0,
   "explain": "Krugman records the financial account as net acquisition of foreign assets minus net incurrence of liabilities, so it is positive when residents accumulate net claims on foreigners. A CA deficit must be matched by negative net financial flows (net borrowing)."
  },
  {
   "id": "w1-kr13-09",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "US 2019: current account −$480.22bn, capital account −$6.24bn, recorded net financial flows −$395.54bn. The statistical discrepancy is:",
   "options": [
    "+$90.92bn",
    "−$90.92bn",
    "+$84.68bn",
    "−$486.46bn"
   ],
   "correct": 0,
   "explain": "Required borrowing was 486.46 but measured borrowing only 395.54, so a balancing credit of 90.92 is added. Services and financial flows are the least reliably measured items."
  },
  {
   "id": "w1-kr13-10",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "A US dealer imports a $20,000 Nissan; Nissan sells the dollar check to the Bank of Japan for yen. How does this show up?",
   "options": [
    "A US CA debit matched by a financial credit as foreign reserves rise",
    "A US CA debit matched by a financial debit as US reserves rise",
    "A US capital-account debit matched by a current-account credit",
    "A US CA debit matched by a financial credit as US reserves fall"
   ],
   "correct": 0,
   "explain": "Foreign central-bank purchases of dollar assets finance the US deficit. Had the Bank of Japan deposited the money through a London bank, the measured US BoP deficit would not rise, which shows the balance must be read with caution."
  },
  {
   "id": "w1-kr13-11",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "Pecunia has a current account deficit of $1bn and a non-reserve financial account surplus of $0.5bn, and foreign central banks don't trade its assets. Its central bank's reserves:",
   "options": [
    "Rise by $0.5bn",
    "Fall by $0.5bn",
    "Fall by $1bn",
    "Are unchanged"
   ],
   "correct": 1,
   "explain": "The official settlements balance is −0.5bn, financed by selling $0.5bn of reserves. If foreign central banks had bought $0.6bn of Pecunian assets, Pecunia's own reserves would instead rise by $0.1bn. (Krugman problem 5.)"
  },
  {
   "id": "w1-kr13-12",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "Why did the US net international investment position fall by $1,376bn in 2019 when net financial flows were only −$395.5bn?",
   "options": [
    "Valuation changes in asset prices and exchange rates on existing positions",
    "A large capital-account deficit from debt forgiveness to other countries",
    "A sharp fall in US official reserve assets during the year",
    "Unrecorded current account deficits captured by the discrepancy"
   ],
   "correct": 0,
   "explain": "The IIP was about −$11,050bn at end-2019, roughly half of GDP. With gross assets ~137% and liabilities ~188% of GDP, valuation effects are huge."
  },
  {
   "id": "w1-kr13-13",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "About 70% of US foreign assets are in foreign currencies, all US liabilities are in dollars, and assets are ~137% of GDP. A 10% dollar depreciation changes US net foreign wealth by about:",
   "options": [
    "+9.6% of GDP",
    "−9.6% of GDP",
    "+7.0% of GDP",
    "−13.7% of GDP"
   ],
   "correct": 0,
   "explain": "10% × 0.7 × 1.37 ≈ 9.6% of GDP, over 4 times the 2019 current account deficit. Liabilities don't change in dollars, while foreign-currency assets gain value."
  },
  {
   "id": "w1-kr13-14",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "Why did Ireland's real GDP jump about 26% in 2015?",
   "options": [
    "Multinationals moving intellectual property to Ireland to book profits there",
    "A boom in Irish factory output and employment after joining the euro",
    "A large devaluation of the Irish currency against the dollar",
    "A surge in tourism and construction spending in Ireland"
   ],
   "correct": 0,
   "explain": "It was largely an accounting artifact of profit shifting. The IP counts as foreign direct investment, and its profits flow into Irish GDP without much new Irish production, which shows GDP's limits as a welfare measure."
  },
  {
   "id": "w1-kr13-15",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "The \"mystery of the missing deficit\": since 2004, the sum of all countries' measured current accounts has been:",
   "options": [
    "Persistently positive (missing debits)",
    "Persistently negative (missing credits)",
    "Exactly zero (as the identity requires)",
    "Alternating each year (random errors)"
   ],
   "correct": 0,
   "explain": "World current accounts should sum to zero. Before 2004 the sum was negative (unreported investment income was suspected); since then it has been positive, possibly due to poorly measured service imports. It was ~$290bn in 2019."
  },
  {
   "id": "w1-kr13-16",
   "topics": [
    "w1"
   ],
   "src": "Krugman ch. 13",
   "type": "mcq",
   "q": "A country's net foreign debt is 50% of GDP and it pays 6% interest on it. The annual drain on GDP is:",
   "options": [
    "0.5%",
    "3%",
    "6%",
    "56%"
   ],
   "correct": 1,
   "explain": "0.5 × 6% = 3% of GDP; at 100% of GDP it would be 6%. (Krugman problem 9.)"
  },
  {
   "id": "w2-pu17-01",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "For standard large trades, a \"spot\" exchange in most currencies is actually delivered:",
   "options": [
    "Two working days after the deal",
    "On the same day as the deal",
    "One week after the deal",
    "Thirty days after the deal"
   ],
   "correct": 0,
   "explain": "The forward rate, by contrast, is agreed today for exchange 30, 90 or 180 days (or more) ahead."
  },
  {
   "id": "w2-pu17-02",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "What form does most of the money traded in the foreign exchange market take?",
   "options": [
    "Demand deposits in banks",
    "Banknotes and coins",
    "Short-term government bills",
    "Central bank reserves"
   ],
   "correct": 0,
   "explain": "A British firm paying a US producer uses its sterling deposit; its bank uses its dollar deposit at a correspondent bank in New York to pay the US producer's bank."
  },
  {
   "id": "w2-pu17-03",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "In 2019 global FX trading was about $6.2tn per day. Which instrument had the largest share?",
   "options": [
    "Spot (32%)",
    "Outright forwards (16%)",
    "FX swaps (52%)",
    "Currency futures"
   ],
   "correct": 2,
   "explain": "An FX swap packages a spot exchange with the reverse forward exchange, which is useful when each side needs the other currency only temporarily."
  },
  {
   "id": "w2-pu17-04",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Where is most foreign exchange trading done (2019)?",
   "options": [
    "The UK (43%), then the US (17%)",
    "The US (43%), then the UK (17%)",
    "The UK (43%), then Japan (17%)",
    "Singapore (43%), then the UK (17%)"
   ],
   "correct": 0,
   "explain": "Then Singapore and Hong Kong (8% each), Japan (5%), Switzerland (3%). London is the centre even though the pound is involved in only ~13% of trades."
  },
  {
   "id": "w2-pu17-05",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Which is NOT a function of the interbank part of the FX market?",
   "options": [
    "Giving banks continuous information on market conditions",
    "Letting a bank quickly offload a large position taken with a customer",
    "Letting traders take short-term speculative positions",
    "Setting official par values for currencies"
   ],
   "correct": 3,
   "explain": "Interbank trading is about 38% of the market. Speculative interbank positions are usually closed by the end of the day. Par values are set by governments, not the market."
  },
  {
   "id": "w2-pu17-06",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "A US insurance company sells dollar bonds to buy pound-denominated bonds. In the FX market this is:",
   "options": [
    "A demand for pounds and a supply of dollars",
    "A supply of pounds and a demand for dollars",
    "A demand for pounds and a demand for dollars",
    "A supply of pounds and a supply of dollars"
   ],
   "correct": 0,
   "explain": "US capital outflows and US imports create demand for foreign currency; US exports and capital inflows create supply of foreign currency (demand for dollars)."
  },
  {
   "id": "w2-pu17-07",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Which of these creates a SUPPLY of yen in the foreign exchange market?",
   "options": [
    "A Japanese firm sells US Treasuries to buy real estate in Japan",
    "A US importer pays a Japanese glassware producer",
    "A Japanese importer pays a US orange cooperative",
    "A US pension fund buys shares on the Tokyo stock exchange"
   ],
   "correct": 2,
   "explain": "The Japanese importer sells yen to get dollars. The other three all need yen, so they are demand for yen. (Pugel problem 7.)"
  },
  {
   "id": "w2-pu17-08",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "The spot rate moves from 100 yen/$ to 111 yen/$. The dollar has:",
   "options": [
    "Depreciated",
    "Appreciated",
    "Been devalued",
    "Stayed the same"
   ],
   "correct": 1,
   "explain": "Each dollar buys more yen. Likewise $0.010/yen → $0.009/yen is a dollar appreciation, while $1.25/SFr → $1.30/SFr is a dollar depreciation. Always ask which currency is in the denominator. (Pugel problem 3.)"
  },
  {
   "id": "w2-pu17-09",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Quotes: $0.01/yen, $0.20/krone and 25 yen/krone. Starting with $1, what does triangular arbitrage earn?",
   "options": [
    "$0.25: buy krone with $, sell krone for yen, sell yen for $",
    "$0.25: buy yen with $, buy krone with yen, sell krone for $",
    "$0.20: buy krone with $, sell krone for yen, sell yen for $",
    "$0.05: buy yen with $, buy krone with yen, sell krone for $"
   ],
   "correct": 0,
   "explain": "The consistent cross rate is 0.20/0.01 = 20 yen/krone, but the market pays 25, so krone are dear in yen: $1 → 5 krone → 125 yen → $1.25. The pressure pushes the cross rate toward 20. (Pugel problem 8.)"
  },
  {
   "id": "w2-pu17-10",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Bank A trades at $1.50 per Swiss franc; Bank B trades at 0.50 francs per dollar. Is there an arbitrage profit?",
   "options": [
    "Yes: buy francs from A at $1.50, sell them to B at $2.00",
    "Yes: buy francs from B at $0.50, sell them to A at $1.50",
    "Yes: buy francs from B at $2.00, sell them to A at $1.50",
    "No: both banks value the franc at the same $1.50"
   ],
   "correct": 0,
   "explain": "0.50 SFr/$ means $2.00/SFr at Bank B. Arbitrage between the two would quickly close the gap. (Pugel problem 11.)"
  },
  {
   "id": "w2-pu17-11",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "The pound's par value is $2.00 with support at $1.98, but the market-clearing rate is $1.60. To defend the peg, British officials must:",
   "options": [
    "Buy £50bn, paying $99bn of reserves",
    "Sell £50bn, receiving $99bn of reserves",
    "Buy £50bn, paying $80bn of reserves",
    "Sell £50bn, receiving $80bn of reserves"
   ],
   "correct": 0,
   "explain": "They fill the gap between private supply and demand at $1.98 (£50bn × $1.98 = $99bn). An overvalued peg drains reserves and may not be sustainable. With an undervalued franc (Pugel's example), officials must instead sell francs and accumulate dollars."
  },
  {
   "id": "w2-pu17-12",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Why does the demand curve for pounds slope downward?",
   "options": [
    "A cheaper pound makes UK goods cheaper for Americans, who need more pounds",
    "A cheaper pound makes US goods cheaper for Britons, who supply more pounds",
    "A cheaper pound lowers UK interest rates, so investors need more pounds",
    "A cheaper pound forces the Bank of England to buy more pounds itself"
   ],
   "correct": 0,
   "explain": "The curve shifts right when US demand moves toward UK goods or US willingness to invest in the UK rises, raising the pound's value under floating."
  },
  {
   "id": "w2-pu17-13",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "A trader buys £10m at $1.2372 after a minute's shopping instead of accepting $1.2373. What has she gained for her bank?",
   "options": [
    "$1,000",
    "$100",
    "$10,000",
    "$1,237"
   ],
   "correct": 0,
   "explain": "10,000,000 × $0.0001 = $1,000 in one minute. Interbank quotes apply to $1m+ trades, so tiny margins matter."
  },
  {
   "id": "w2-pu17-14",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "Which group of currencies does Pugel list as fixing their exchange rate to the euro?",
   "options": [
    "Denmark, Serbia and former French colonies in Africa",
    "Hong Kong, Saudi Arabia and the United Arab Emirates",
    "Sweden, Norway and the former British colonies in Africa",
    "Switzerland, Poland and the Czech Republic"
   ],
   "correct": 0,
   "explain": "Hong Kong and Saudi Arabia peg to the US dollar; the dollar, euro, yen, pound, Canadian and Australian dollars and Swedish krona float against each other."
  },
  {
   "id": "w2-pu17-15",
   "topics": [
    "w2"
   ],
   "src": "Pugel ch. 17",
   "type": "mcq",
   "q": "About what share of global FX trading did the five largest dealers handle in 2021 (JPMorgan, UBS, Deutsche Bank, XTX Markets, Citi)?",
   "options": [
    "About 10%",
    "About 43%",
    "About 75%",
    "About 90%"
   ],
   "correct": 1,
   "explain": "Several thousand traders at a few hundred banks handle the market: the business is capital-intensive with few decision-makers. XTX is a non-bank electronic market-maker."
  },
  {
   "id": "w2-kr14-01",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "A haircut costs 135 rupees in Delhi and 15 Singapore dollars in Singapore. At 50 INR/SGD, what is the price of an Indian haircut in Singapore haircuts, and what happens if the rupee depreciates to 55 INR/SGD?",
   "options": [
    "0.18; falls to about 0.16, so Singapore haircuts get relatively dearer",
    "0.18; rises to about 0.20, so Singapore haircuts get relatively cheaper",
    "5.6; rises to about 6.1, so Singapore haircuts get relatively dearer",
    "0.18; falls to about 0.16, so Singapore haircuts get relatively cheaper"
   ],
   "correct": 0,
   "explain": "135/50 = 2.70 SGD = 0.18 Singapore haircuts; at 55 INR/SGD, 135/55 = 2.45 SGD ≈ 0.16. A rupee depreciation makes Indian goods relatively cheaper. (Krugman problem 1.)"
  },
  {
   "id": "w2-kr14-02",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "A £10,000 deposit earns 2% while the €/£ rate falls from €1.36 to €1.17 per pound. The euro rate of return is about:",
   "options": [
    "+2%",
    "−12%",
    "−14%",
    "+16%"
   ],
   "correct": 1,
   "explain": "1.02 × 1.17/1.36 − 1 ≈ −12.3%: the pound's 14% fall swamps the 2% interest. Returns must be compared in the same currency. (Krugman problem 5c.)"
  },
  {
   "id": "w2-kr14-03",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "Mexican and Indian interest rates are both 5%. India's rate rises to 10%, while the Mexican rate and the expected future rate (3.40 INR per peso) stay the same. The new equilibrium spot rate is about:",
   "options": [
    "3.24 INR per peso: the rupee appreciates today",
    "3.57 INR per peso: the rupee depreciates today",
    "3.40 INR per peso: the rate is unchanged today",
    "3.06 INR per peso: the rupee appreciates today"
   ],
   "correct": 0,
   "explain": "Interest parity: 5% + (3.40 − E)/E = 10%, so E = 3.40/1.05 ≈ 3.24. Equal rates initially mean the expected and current rates were equal. (Krugman problem 7.)"
  },
  {
   "id": "w2-kr14-04",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "Traders suddenly learn that dollar interest rates will fall in the near future; current rates don't change. Today the dollar:",
   "options": [
    "Depreciates now, because its expected future value falls",
    "Appreciates now, because current rates are unchanged",
    "Stays unchanged until the interest rate actually falls",
    "Depreciates later, on the day the rate actually falls"
   ],
   "correct": 0,
   "explain": "Lower future dollar rates mean a weaker expected future dollar (higher Eᵉ in $/€), which raises the expected return on euro deposits today, so E rises now. (Krugman problem 8.)"
  },
  {
   "id": "w2-kr14-05",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "In 1979 the Fed announced it would do less to limit fluctuations in dollar interest rates. What does the asset approach predict for the dollar?",
   "options": [
    "More volatile exchange rates, as R$ swings shift the equilibrium",
    "Less volatile exchange rates, as markets set R$ more freely",
    "A permanently stronger dollar, as average R$ would rise",
    "A permanently weaker dollar, as average R$ would fall"
   ],
   "correct": 0,
   "explain": "With R$ moving more, the equilibrium E moves more. The dollar's exchange rates did become more volatile after the change. (Krugman problem 13.)"
  },
  {
   "id": "w2-kr14-06",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "What distinguishes a currency futures contract from a forward contract?",
   "options": [
    "A futures contract can be sold on an exchange before delivery; a forward must be kept",
    "A futures contract gives a right but not an obligation; a forward is an obligation",
    "A futures contract is customised by a bank; a forward is standardised on an exchange",
    "A futures contract settles on the spot date; a forward settles on a later value date"
   ],
   "correct": 0,
   "explain": "An option gives the right but not the obligation to buy or sell at a set price up to expiry. All three, plus swaps, are derivatives."
  },
  {
   "id": "w2-kr14-07",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "In a forward contract, what is the \"value date\"?",
   "options": [
    "The future date on which the currencies are exchanged",
    "The date on which the forward contract is signed",
    "The date on which the forward rate is quoted publicly",
    "The last date on which the contract can be cancelled"
   ],
   "correct": 0,
   "explain": "E.g. agreeing on April 1 to exchange £100,000 for $155,000 on May 1: May 1 is the value date and $1.55/£ the one-month forward rate."
  },
  {
   "id": "w2-kr14-08",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "Wine bought for $100 is worth $125 a year later while all dollar prices rise 10%. Its approximate real rate of return is:",
   "options": [
    "25%",
    "15%",
    "10%",
    "35%"
   ],
   "correct": 1,
   "explain": "Real return ≈ nominal return − inflation = 25% − 10% = 15%. Savers care about real returns; for comparing currency deposits it's enough to compare expected returns in one currency."
  },
  {
   "id": "w2-kr14-09",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "In a carry trade, investors:",
   "options": [
    "Borrow low-interest currencies (e.g. yen) and invest in high-interest ones",
    "Borrow high-interest currencies and invest in low-interest ones (e.g. yen)",
    "Borrow low-interest currencies (e.g. yen) and hedge them with forwards",
    "Borrow high-interest currencies and hedge them with forward contracts"
   ],
   "correct": 0,
   "explain": "Interest parity says it shouldn't pay systematically, yet it often has, until abrupt crashes: the Australian dollar fell from ¥100 to ¥65 between July and December 2008."
  },
  {
   "id": "w2-kr14-10",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "Investors expect the Australian dollar to appreciate 1% a year with 90% probability or crash 40% with 10% probability. What is the expected appreciation, and how likely is a crash within six years?",
   "options": [
    "−3.1% a year; about 47%",
    "+0.5% a year; about 10%",
    "−3.1% a year; about 10%",
    "+0.5% a year; about 47%"
   ],
   "correct": 0,
   "explain": "0.9 × 1 − 0.1 × 40 = −3.1%, consistent with interest parity on average. But the chance of a crash in 6 years is 1 − 0.9⁶ ≈ 47%, so the strategy can look profitable for years before it crashes (Krugman's \"peso-problem\" logic)."
  },
  {
   "id": "w2-kr14-11",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "Why do carry-trade crashes often hit during financial crises, making them especially painful?",
   "options": [
    "Losses come when other wealth is falling and cash is scarce, forcing fire sales",
    "Interest rates go to zero in crises, so funding costs jump for all carry traders",
    "Central banks ban carry trades in crises, forcing traders to unwind at a loss",
    "Funding currencies always weaken in crises, wiping out the interest earned"
   ],
   "correct": 0,
   "explain": "Funding currencies tend to appreciate abruptly and investment currencies to crash (Brunnermeier, Nagel & Pedersen 2008). Build-ups of carry positions worry policymakers because they raise volatility and contagion risk."
  },
  {
   "id": "w2-kr14-12",
   "topics": [
    "w2"
   ],
   "src": "Krugman ch. 14",
   "type": "mcq",
   "q": "Krugman explains the 43% rise of the dollar from its July 2011 low to April 2020 using the asset approach. Which statement fits the chapter's logic?",
   "options": [
    "As an asset price, it reacts at once to news about future rates and expectations",
    "As a goods price, it reacts slowly to changes in US and foreign trade flows",
    "As an asset price, it reacts only to current, not expected, interest rates",
    "As a goods price, it reacts mainly to changes in US unemployment"
   ],
   "correct": 0,
   "explain": "Today's rate is tied to expectations of its future level, just as a stock price jumps on good news about the company. US unemployment was actually at a post-Depression high in April 2020."
  },
  {
   "id": "w4-pu18-01",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Compare forward contracts with currency futures. What are the four differences Pugel lists?",
   "a": "<p>Both lock in today the rate for a future currency exchange. Differences:</p><ol><li><b>Standardisation:</b> futures are standard contracts traded on organised exchanges (e.g. ¥12.5m for March delivery on the CME); forwards are customised by the bank.</li><li><b>Margin:</b> futures require a margin deposit; forwards usually don't.</li><li><b>Settlement:</b> futures are <b>marked to market daily</b> (gains and losses accrue daily, with margin calls); forward gains or losses come at maturity.</li><li><b>Access:</b> almost anyone who can post margin can trade futures; banks write forwards only for large amounts with creditworthy customers.</li></ol><p>Drawback of both: you must honour them, so losses on an open position can be very large.</p>"
  },
  {
   "id": "w4-pu18-02",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "How does a currency option differ from a forward contract? Use Pugel's Swiss franc example (spot $1.20, 30-day forward $1.21, you expect $1.26).",
   "a": "<p><b>Option:</b> the right but not the obligation to buy (<b>call</b>) or sell (<b>put</b>) foreign currency at the <b>exercise (strike) price</b>; the buyer pays a <b>premium</b> to the writer.</p><ul><li><b>Forward, long francs at $1.21:</b> profit if spot ends above $1.21; if it ends at $1.14 you must still buy at $1.21, a large loss, and the loss grows as spot falls.</li><li><b>Call option, strike $1.21:</b> above $1.21 you exercise (profit minus premium); below it you let it expire and lose <b>only the premium</b>.</li></ul><p>Trade-off: the option costs a premium (a forward has no upfront charge) but caps the downside.</p>"
  },
  {
   "id": "w4-pu18-03",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "What is a currency swap, and why might Microsoft use one to finance its dollar business with euro bonds?",
   "a": "<p><b>Currency swap:</b> two parties exchange flows of different currencies over a period, basically a package of spot and forward exchanges in one contract. Microsoft: (1) delivers euros for dollars now, (2) pays dollar interest and receives euro interest every quarter, (3) at the end returns the dollars and gets the euros back.</p><p><b>Why:</b> Microsoft can issue euro bonds cheaply (EU investors want them) but needs dollars and wants dollar interest costs. Euro bonds plus the swap: the euro interest received offsets what it pays its bondholders, leaving dollar payments, so it gets <b>lower financing cost without euro exposure</b>.</p><p><b>Advantages over separate contracts:</b> lower transaction costs, and less risk, since a default by the other side cancels all future obligations.</p><p>First major swap: World Bank–IBM, 1981. Swaps in force: $28.7tn (June 2021).</p>"
  },
  {
   "id": "w4-pu18-04",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "For each case, say whether the US party is long or short yen and how it hedges with a 60-day forward at $0.009/yen: (a) a firm receives ¥1m in 60 days; (b) a student holds ¥10m of Japanese bonds maturing in 60 days; (c) a firm must repay a ¥100m loan in 60 days.",
   "a": "<ul><li><b>(a)</b> Yen asset → <b>long yen</b> → <b>sell ¥1m forward</b>, locking in $9,000.</li><li><b>(b)</b> Yen asset → <b>long yen</b> → <b>sell ¥10m forward</b>, locking in $90,000.</li><li><b>(c)</b> Yen liability → <b>short yen</b> → <b>buy ¥100m forward</b>, locking in a cost of $900,000.</li></ul><p>Rule: hedge by taking the opposite forward position to your net exposure. (Pugel problems 3–4.)</p>"
  },
  {
   "id": "w4-pu18-05",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Speculating with forwards: (a) spot $0.50/SFr, 180-day forward $0.52, you expect $0.51; (b) spot $1.20/€, 90-day forward $1.18, you expect $1.22. What do you do, and what happens to the forward rate if many speculate like you?",
   "a": "<ul><li><b>(a)</b> The forward ($0.52) is above your expected spot ($0.51), so <b>sell francs forward</b>: you expect to buy them later at $0.51 and deliver at $0.52, earning ~$0.01 per franc.</li><li><b>(b)</b> The forward ($1.18) is below your expected spot ($1.22), so <b>buy euros forward</b>: you expect to sell them at $1.22, earning ~$0.04 per euro.</li></ul><p><b>Pressure:</b> in (b), heavy forward buying of euros raises the forward rate toward the average expected future spot rate; in (a), forward selling lowers it. If the forecast is wrong you still must honour the contract. (Pugel problems 5–6.)</p>"
  },
  {
   "id": "w4-pu18-06",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Spot $0.0100/yen, 180-day forward $0.0105/yen, 180-day US rate 6.05%, Japanese rate 1.00% (not annualised). Compute both ways around the lake to turn $1 now into dollars in 180 days. What do you conclude?",
   "a": "<ul><li><b>Stay home:</b> $1 × 1.0605 = <b>$1.0605</b>.</li><li><b>Via Japan, covered:</b> $1 → ¥100 spot → ¥101 at 1% → sell forward at $0.0105 → <b>$1.0605</b>.</li></ul><p>The two roads are equal: <b>covered interest parity holds</b>. The yen's 5% forward premium exactly offsets the 5.05-point interest gap (exactly, 1.0605 = 1.01 × 1.05). Similarly, $1 → yen in 180 days gives ¥101 either way. (Pugel problem 7.)</p>"
  },
  {
   "id": "w4-pu18-07",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Spot $1.000/SFr, 30-day forward $1.010/SFr, 30-day rates: US 1.0%, Swiss 0.5%. Is the franc at a premium or discount? Should a US investor invest covered in Switzerland? What does arbitrage do, and where must the forward go if only it adjusts?",
   "a": "<p><b>Forward premium on the franc</b> = (1.010 − 1.000)/1.000 = <b>+1%</b>.</p><p><b>Covered Swiss return</b> = 1.005 × 1.010 = 1.01505 (≈ 0.5% + 1% = 1.5%) vs 1.0% at home → <b>yes</b>, a covered differential of ≈ +0.5% in favour of Switzerland.</p><p><b>Arbitrage pressures:</b> spot franc ↑ (buying francs), forward franc ↓ (selling francs forward), US rates ↑, Swiss rates ↓.</p><p><b>If only the forward adjusts:</b> 1.005 × F = 1.010 → <b>F ≈ $1.005/SFr</b>, a 0.5% premium equal to the interest gap. (Pugel problem 8.)</p>"
  },
  {
   "id": "w4-pu18-08",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Spot $1.80/£; 90-day rates: US 2%, UK 3%; investors expect $1.77/£ in 90 days. Should a US investor invest uncovered in pounds? Should a UK investor invest uncovered in dollars? What happens to the spot rate?",
   "a": "<p>Expected pound change = (1.77 − 1.80)/1.80 ≈ <b>−1.67%</b>.</p><ul><li><b>US investor:</b> expected uncovered UK return ≈ 3% − 1.67% ≈ 1.3% (exactly 1.03 × 1.77/1.80 − 1 = 1.28%) &lt; 2% at home → <b>no</b>.</li><li><b>UK investor:</b> expected £ return on dollar bonds = 1.02 × 1.80/1.77 − 1 ≈ <b>3.7%</b> > 3% → <b>yes</b>, invest in dollars.</li></ul><p><b>Pressure:</b> funds move from pounds to dollars, so selling pounds spot pushes the <b>spot pound down</b> today, which reduces the expected further depreciation until UIP roughly holds. (Pugel problem 9.)</p>"
  },
  {
   "id": "w4-pu18-09",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Spot 3.20 zloty/$, 6-month forward 3.24, you expect 3.26 and take a forward position. \"If the actual spot in 6 months is 3.25, you will profit.\" True? Explain.",
   "a": "<p>You expect the dollar to be worth more than the forward price, so you <b>buy dollars forward</b> at 3.24 zloty.</p><p>If spot ends at 3.25: buy $ at 3.24 through the forward, sell at 3.25 spot → <b>profit of 0.01 zloty per dollar</b>. So the statement is <b>true</b>, though the profit is smaller than the 0.02 you expected. You profit whenever the future spot ends above 3.24; below it you lose. (Pugel problem 10.)</p>"
  },
  {
   "id": "w4-pu18-10",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Spot $1.400/€, 90-day forward $1.427/€; annualised 90-day rates: euro 8% (2% per 90 days), US 16% (4%). Investors expect 0.7100 €/$ in 90 days. Is the euro expected to appreciate? Which way will uncovered investment flow? Does CIP hold?",
   "a": "<p>0.7100 €/$ = <b>$1.4085/€</b> > $1.400 → the euro is expected to <b>appreciate ≈ 0.6%</b>.</p><ul><li>US investor in euro bonds: 1.02 × 1.4085/1.400 − 1 ≈ <b>2.6%</b> &lt; 4% in dollars.</li><li>Euro investor in dollar bonds: 1.04 × 1.400/1.4085 − 1 ≈ <b>3.4%</b> > 2% in euros.</li></ul><p>→ Uncovered investment flows <b>toward dollar bonds</b> (from the euro area to the US).</p><p><b>CIP check:</b> covered euro return = 1.02 × 1.427/1.400 − 1 ≈ 3.97% ≈ 4%, so covered parity roughly holds while the uncovered differential is non-zero. (Pugel problem 11.)</p>"
  },
  {
   "id": "w4-pu18-11",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "What is the Eurocurrency market, why did it grow, and what are its pros and cons?",
   "a": "<p><b>Definition:</b> a Eurocurrency deposit is a bank deposit <b>not subject to the usual regulations</b> of the country whose currency it's in (traditionally: denominated in a currency other than that of the country where the bank sits). \"Euro\" means little or no regulation, not geography; Eurobonds likewise.</p><p><b>Size:</b> ≈ $24tn (2021), about ⅔ Eurodollars and ⅐ euro Eurodeposits.</p><p><b>Why it grew</b> (from the late 1950s): European firms holding trade dollars; the Soviet Union and later Arab oil exporters keeping dollars out of US reach; and above all <b>avoiding regulation</b>: UK limits on lending pounds abroad, 1960s US capital-outflow controls, and no reserve requirements or deposit-insurance premiums.</p><p><b>Pros:</b> somewhat higher deposit rates and lower loan rates, more competition, more efficient international finance. <b>Cons:</b> riskier for depositors if a bank fails, and beyond easy government control.</p>"
  },
  {
   "id": "w4-pu18-12",
   "topics": [
    "w4"
   ],
   "src": "Pugel ch. 18",
   "type": "open",
   "q": "Why is it harder to test uncovered than covered interest parity, and what data would you need to test CIP for one-year US and UK government bonds?",
   "a": "<p><b>CIP test:</b> all four inputs are observable: one-year US and UK government bond yields, the spot $/£ rate and the one-year forward rate, all at the same moment. Compute the covered differential (1 + i<sub>UK</sub>) · f/e − (1 + i<sub>US</sub>) and check that it is ≈ 0 (within transaction costs).</p><p><b>UIP</b> replaces f with the <b>expected</b> future spot rate, which is not observable. Tests must use surveys of expectations, or actual future spot rates, which mixes UIP with forecast errors and risk premia.</p><p>So the forward rate is a rough but biased predictor of the future spot rate, partly from risk premia and partly from biased forecasts, and its errors are often large. (Pugel problems 2 and 12.)</p>"
  },
  {
   "id": "w6-h5-01",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "How do physically convened markets differ from distributed access markets?",
   "options": [
    "Convened: traders meet on a floor; distributed: they trade from their offices",
    "Convened: traders trade from their offices; distributed: they meet on a floor",
    "Convened: trades happen at one daily call; distributed: trading is continuous",
    "Convened: dealers quote all prices; distributed: brokers match all orders"
   ],
   "correct": 0,
   "explain": "Some countries require all trades in an instrument to be arranged at one exchange (e.g. CBOT corn futures in the CBOT pit)."
  },
  {
   "id": "w6-h5-02",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Which instruments do governments most commonly sell through call market auctions?",
   "options": [
    "Their bonds, notes and bills",
    "Their foreign currency reserves",
    "Shares in state-owned firms",
    "Their gold and SDR holdings"
   ],
   "correct": 0,
   "explain": "Some stock markets (e.g. Deutsche Börse, Euronext Paris) also use calls for their least active securities, and continuous order-driven exchanges use calls to open and to restart after halts. Open-outcry futures exchanges start continuous trading immediately."
  },
  {
   "id": "w6-h5-03",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Which change have national equity exchanges made, according to Harris?",
   "options": [
    "From call rotations to continuous trading with an opening call",
    "From continuous trading to exclusive call market auctions",
    "From electronic order books back to open-outcry trading floors",
    "From order-driven trading to quote-driven dealer markets"
   ],
   "correct": 0,
   "explain": "This suggests traders prefer continuous markets with opening calls: they get flexibility for impatient traders plus the call's focused liquidity at the open."
  },
  {
   "id": "w6-h5-04",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Traders' limit prices cluster on round numbers. How do clever traders exploit this?",
   "options": [
    "They place orders just above or below the round number",
    "They place their orders exactly at the round number",
    "They wait for the round number to trade, then follow",
    "They switch to market orders near round numbers"
   ],
   "correct": 0,
   "explain": "Clustering is strongest when the minimum price increment is a small fraction of price, the market is volatile, and the instrument is thinly traded."
  },
  {
   "id": "w6-h5-05",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "A bookie takes $10 bets that pay $10 if you win but cost $11 if you lose (the \"vigorish\"). With a perfectly balanced book, what does the bookie earn?",
   "options": [
    "$1 for every $20 bet",
    "$1 for every $10 bet",
    "$2 for every $20 bet",
    "$1 for every $11 bet"
   ],
   "correct": 0,
   "explain": "The vigorish is essentially a bid/ask spread. Bookies balance their books (laying off risk with other bookies if lopsided), so their main remaining risk is clients who don't pay, which is why dealers screen clients' credit."
  },
  {
   "id": "w6-h5-06",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Which description of a pure quote-driven dealer market is correct?",
   "options": [
    "Dealers take part in every trade; public traders can't trade with each other",
    "Public traders trade with each other; dealers only post reference quotes",
    "Dealers take part in every trade; prices are set by an opening call auction",
    "Public traders trade with each other; brokers arrange every single trade"
   ],
   "correct": 0,
   "explain": "Almost all bond and currency markets and many stock markets are quote-driven. Dealers choose their clients and avoid well-informed traders; interdealer brokers let dealers trade among themselves anonymously."
  },
  {
   "id": "w6-h5-07",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "In an order-driven market, why do traders need elaborate settlement guarantees (e.g. clearing)?",
   "options": [
    "Rules, not traders, pick counterparties, so credit can't be screened",
    "Dealers take the other side of every trade and bear all the risk",
    "Trades are settled only at the end of each month by the exchange",
    "Brokers set the prices, so traders cannot verify the trade terms"
   ],
   "correct": 0,
   "explain": "In dealer markets, dealers pick creditworthy clients. Order-driven markets need mechanisms to make sure all traders are trustworthy and creditworthy."
  },
  {
   "id": "w6-h5-08",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "In brokered markets, who are \"latent traders\"?",
   "options": [
    "Traders who don't want to trade until a broker shows them an opportunity",
    "Traders who want to trade but won't expose their orders to the public",
    "Traders who post standing limit orders and wait for them to execute",
    "Dealers who quote prices but rarely trade with public customers"
   ],
   "correct": 0,
   "explain": "Concealed traders know they want to trade but won't expose orders publicly. Brokered markets arise when items are unique or large and dealers won't hold inventory: block trades, real estate, whole businesses."
  },
  {
   "id": "w6-h5-09",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "What kind of market is a typical eBay auction?",
   "options": [
    "An order-driven call auction: buyers submit limit orders, top bid wins at close",
    "A quote-driven dealer market: eBay buys items and resells them at a markup",
    "An order-driven continuous auction: each bid trades as soon as it arrives",
    "A brokered market: eBay staff search for a buyer for every listed item"
   ],
   "correct": 0,
   "explain": "eBay doesn't guarantee settlement, so it offers a rating system and escrow services."
  },
  {
   "id": "w6-h5-10",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Which pattern of transparency does Harris report for US markets?",
   "options": [
    "Stocks transparent; futures only ex post; OTC corporate bonds opaque",
    "Stocks transparent; futures only ex ante; OTC corporate bonds transparent",
    "Stocks only ex post; futures transparent; OTC corporate bonds opaque",
    "Stocks opaque; futures only ex post; OTC corporate bonds transparent"
   ],
   "correct": 0,
   "explain": "In futures oral auctions quotes don't stand long enough to be reported. FX markets report trades generally not at all; government bonds are more transparent thanks to interdealer brokers."
  },
  {
   "id": "w6-h5-11",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Who generally favours market transparency?",
   "options": [
    "Those who know least about market conditions",
    "Those who know most about market conditions",
    "Dealers who supply liquidity in the market",
    "Large traders who want to hide their orders"
   ],
   "correct": 0,
   "explain": "Traders like seeing others' orders but dislike revealing their own. Customers who know market conditions negotiate better prices, one reason dealers profit more in opaque bond markets."
  },
  {
   "id": "w6-h5-12",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Why do floor traders have an advantage over off-floor traders?",
   "options": [
    "They see and react to events before data systems relay them",
    "They pay lower commissions than traders trading off the floor",
    "They are legally entitled to trade ahead of off-floor orders",
    "They receive company announcements before the public does"
   ],
   "correct": 0,
   "explain": "Even the best data systems took seconds to report and routing systems seconds to deliver orders, enough for floor traders to act first."
  },
  {
   "id": "w6-h5-13",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "What has each innovation in telecommunications (telegraph, telephone, electronic networks) done to markets?",
   "options": [
    "More competition and consolidation into fewer, more liquid markets",
    "Less competition and a spread of trading to more regional exchanges",
    "More competition and a spread of trading to more regional exchanges",
    "Less competition and consolidation into fewer, less liquid markets"
   ],
   "correct": 0,
   "explain": "Before the telegraph, prices for the same instrument differed across cities. Liquid markets attracted more orders and became more liquid, while smaller ones failed or merged."
  },
  {
   "id": "w6-h5-14",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "In open-outcry pits, a trader shouts \"6 for 20\". What does that mean?",
   "options": [
    "A bid: she will buy 20 contracts at 6",
    "An offer: she will sell 20 contracts at 6",
    "A bid: she will buy 6 contracts at 20",
    "An offer: she will sell 6 contracts at 20"
   ],
   "correct": 0,
   "explain": "Bids are \"price for quantity\"; offers are \"quantity at price\" (e.g. \"40 at a quarter\"). Fixed formats and hand signals (palm in = buy, palm out = sell) reduce errors, but out-trades can still reach ~4% in large futures pits."
  },
  {
   "id": "w6-h5-15",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 5",
   "type": "mcq",
   "q": "Nasdaq Level I, II and III quotation services differ in that:",
   "options": [
    "I: inside quotes; II: all dealer quotes; III: adds quote entry for market makers",
    "I: all dealer quotes; II: inside quotes; III: adds quote entry for market makers",
    "I: inside quotes; II: all dealer quotes; III: adds full data free for the public",
    "I: inside quotes; II: trade reports only; III: adds all dealer quotes for brokers"
   ],
   "correct": 0,
   "explain": "Exchanges sell real-time data and give delayed data for free, price-discriminating by time-sensitivity. Members often see more than the public (e.g. Toronto members see the full book; the public sees the best five prices)."
  },
  {
   "id": "w6-h10-01",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "How does a fundamental value differ from a perfect-foresight value?",
   "options": [
    "It uses only information available now; perfect foresight uses future information too",
    "It uses future information too; perfect foresight uses only information available now",
    "It ignores risk; perfect-foresight value adjusts all future cash flows for risk",
    "It equals the market price; perfect-foresight value is an analyst's estimate"
   ],
   "correct": 0,
   "explain": "The difference between fundamental value and price is noise. Because fundamental values already reflect all available information, their changes are unpredictable, hence random-walk prices in efficient markets."
  },
  {
   "id": "w6-h10-02",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Fischer Black (1986) famously suggested that stock prices should be considered informative if they are:",
   "options": [
    "Between one-half and twice their fundamental values",
    "Within 10% above or below their fundamental values",
    "Between their book value and twice their book value",
    "Within one standard deviation of their 1-year average"
   ],
   "correct": 0,
   "explain": "Most economists think actively traded securities are well within these bounds, but no one can know for sure, since fundamental values are not observed."
  },
  {
   "id": "w6-h10-03",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Two equally accurate analysts forecast a value of 30 and 50. What is your best estimate, and what does this illustrate about markets?",
   "options": [
    "40: the market averages many value estimates",
    "30: the market trusts the more cautious estimate",
    "50: the market follows the more optimistic one",
    "45: the market weights recent estimates more"
   ],
   "correct": 0,
   "explain": "The market price is roughly an average of informed traders' forecasts, more accurate than any single one if errors are independent. Wealthier (usually better-informed) traders take bigger positions, so prices weight their estimates more."
  },
  {
   "id": "w6-h10-04",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "When do informed traders want prices to move toward their value estimates?",
   "options": [
    "Only after they have established their positions",
    "Before they trade, to confirm their value estimates",
    "While they trade, to attract other traders to follow",
    "Only once the information has been publicly announced"
   ],
   "correct": 0,
   "explain": "Their own price impact is a transaction cost. So they profit most in liquid markets where prices differ significantly from values."
  },
  {
   "id": "w6-h10-05",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "When should an informed trader trade aggressively rather than by stealth?",
   "options": [
    "When the information will soon be public or many others will act on it",
    "When the information will stay private and few others will act on it",
    "When the market is illiquid and its price impact will be very large",
    "When it wants to hide that it is informed from the other traders"
   ],
   "correct": 0,
   "explain": "In a race, the first to trade profits most, though the flood of orders may alert others and raise price impact. With a lasting advantage, trade slowly so others can't infer you're informed."
  },
  {
   "id": "w6-h10-06",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "A value trader's auto analyst assumes 10% future interest rates and its aviation analyst 5%. What is the danger?",
   "options": [
    "Ford is undervalued relative to Boeing, so it may sell Ford and buy Boeing",
    "Boeing is undervalued relative to Ford, so it may sell Boeing and buy Ford",
    "Both are undervalued equally, so it may buy both stocks at too high prices",
    "Both are overvalued equally, so it may sell both stocks at too low prices"
   ],
   "correct": 0,
   "explain": "Inconsistent assumptions bias relative valuations. Pyramid organisations review analysts to enforce comparable assumptions and complete information, which makes value traders slow."
  },
  {
   "id": "w6-h10-07",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Greasy Earth Oil trades at 90; it is worth 100 if it finds oil, 80 if not. Well-informed traders push it to 100. When the find is announced, pseudo-informed traders buy and push it to 110. What happens next?",
   "options": [
    "Value traders sell and it falls back toward 100",
    "Value traders buy and it rises further above 110",
    "News traders buy and it stays at 110 for good",
    "Value traders sell and it falls back toward 80"
   ],
   "correct": 0,
   "explain": "The news was stale: already in the price. Trading on stale information is the most common trading mistake."
  },
  {
   "id": "w6-h10-08",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "The day after Armand Hammer (Occidental Petroleum's 92-year-old CEO) died, OXY rose 10%, then fell back the next day. Why?",
   "options": [
    "His death was expected, so the news was stale",
    "His death was unexpected, so it was material news",
    "His death triggered a takeover bid for the firm",
    "His death was announced only on the second day"
   ],
   "correct": 0,
   "explain": "The only uncertainty was the date, which wasn't material to the firm's value: a textbook case of pseudo-informed trading."
  },
  {
   "id": "w6-h10-09",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "In Harris's Table 10-1, what follows when news traders underreact to material news?",
   "options": [
    "A continuation, as value traders trade on the news",
    "A reversal, as value traders trade against the move",
    "A continuation, as technical traders trade against it",
    "A reversal, as news traders realise they overreacted"
   ],
   "correct": 0,
   "explain": "Overreaction is followed by a reversal (value traders trade against it). Underreaction is followed by a continuation. Momentum strategies exploit underreaction."
  },
  {
   "id": "w6-h10-10",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Losers in one year tend to rise at the start of the next. Which explanation and trading response does Harris give?",
   "options": [
    "Tax-loss selling at year-end; buy losers then, but the pattern fades",
    "Insider trading at year-end; sell losers then, but the pattern grows",
    "January dividend payments; buy winners then, and the pattern persists",
    "Window dressing by funds; sell winners then, and the pattern persists"
   ],
   "correct": 0,
   "explain": "Information-oriented technical traders are \"scavengers\" picking up predictable mistakes. Their profits disappear as other traders learn."
  },
  {
   "id": "w6-h10-11",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Technical traders who front-run predictable trades by uninformed traders are called:",
   "options": [
    "Sentiment-oriented technical traders; prices become less informative",
    "Information-oriented technical traders; prices become more informative",
    "Sentiment-oriented technical traders; prices become more informative",
    "Information-oriented technical traders; prices become less informative"
   ],
   "correct": 0,
   "explain": "If instead they supply liquidity to the uninformed, they effectively act as dealers."
  },
  {
   "id": "w6-h10-12",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "The price of one instrument rises but a similar instrument's price doesn't. When is an arbitrage trade (sell the first, buy the second) profitable?",
   "options": [
    "If no specific factor changed and they were priced consistently before",
    "If a factor specific to the first instrument caused its price to rise",
    "If the first price rise corrected an earlier mispricing between them",
    "If both instruments are identical and trade on the same exchange"
   ],
   "correct": 0,
   "explain": "If an instrument-specific factor changed, or the move corrected a prior mispricing, the pair is now correctly priced and the trade only generates transaction costs. Successful arbitrageurs must tell these three cases apart."
  },
  {
   "id": "w6-h10-13",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "In Harris's Iowa Electronic Markets example, which earns more: a slightly informed trader (probability estimate 40% vs a 30% price) in a very liquid market, or a perfectly informed trader (100%) in an illiquid one?",
   "options": [
    "The slightly informed trader in the liquid market",
    "The perfectly informed trader in the illiquid market",
    "Both earn the same expected profit in Harris's numbers",
    "Neither, since price impact removes all the profit"
   ],
   "correct": 0,
   "explain": "Profits depend on both information quality and liquidity (price impact). Being a little informed in a deep market can beat being very well informed in a thin one."
  },
  {
   "id": "w6-h10-14",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Harris's microstructure definition of an efficient market is one where prices reflect:",
   "options": [
    "All information that traders can acquire and profitably trade on",
    "All public and private information, as soon as it is known",
    "All information contained in past prices and trading volumes",
    "All publicly available information, but no private information"
   ],
   "correct": 0,
   "explain": "It accounts for the costs of acquiring and acting on information and for price impact. Strong-form efficiency exists only where values are common knowledge (e.g. trading five $1 bills for a $5 bill)."
  },
  {
   "id": "w6-h10-15",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Many stock markets halt trading before a firm releases material information. What is the trade-off?",
   "options": [
    "Protects liquidity suppliers but briefly makes prices less informative",
    "Makes prices more informative but exposes liquidity suppliers more",
    "Raises informed traders' profits but makes prices more informative",
    "Protects news traders but briefly makes markets less liquid"
   ],
   "correct": 0,
   "explain": "Harris judges the net benefit probably positive. Similarly the USDA now releases its orange crop report before the market opens (the \"Trading Places\" scene)."
  },
  {
   "id": "w6-h10-16",
   "topics": [
    "w6"
   ],
   "src": "Harris ch. 10",
   "type": "mcq",
   "q": "Why does publishing fundamental information (e.g. mandatory financial reporting, government statistics) improve both liquidity and price efficiency?",
   "options": [
    "Prices adjust faster and informed traders profit less from the uninformed",
    "Prices adjust slower and informed traders profit more from the uninformed",
    "Prices adjust faster but informed traders profit more from the uninformed",
    "Prices adjust slower but informed traders profit less from the uninformed"
   ],
   "correct": 0,
   "explain": "Firms also publish voluntarily because investors pay more for stocks with lower risk of losing to informed traders."
  },
  {
   "id": "w8-ev05-01",
   "topics": [
    "w8"
   ],
   "src": "Evans 2005",
   "type": "open",
   "q": "How is the spot exchange rate determined in micro-based models (Evans 2005)? Why do all dealers quote the same price, and how do they use private information?",
   "a": "<ul><li>The spot rate is <b>not a black box</b>: it is simply the price dealers quote. Information affects the rate only when, and if, it changes dealer quotes.</li><li>Quotes are public and good for any amount, so any difference between dealers would be <b>arbitraged</b>. Out of this \"fear of arbitrage\", all dealers quote the same price, based only on information <b>common to all dealers</b>: s<sub>t</sub> = (1 − b) Σ b<sup>i</sup> E[f<sub>t+i</sub> | Ω<sup>D</sup><sub>t</sub>], a present value of expected fundamentals (money supplies, consumption, Taylor-rule variables, a risk premium).</li><li>Dealers do <b>not</b> quote on their private information (their own customer order flow). They use it to <b>trade with other dealers</b>, and that interdealer trading spreads the information across the market.</li></ul>"
  },
  {
   "id": "w8-ev05-02",
   "topics": [
    "w8"
   ],
   "src": "Evans 2005",
   "type": "open",
   "q": "Through which two channels does news about fundamentals reach exchange rates (Evans 2005)? How important is each, including for macro announcements?",
   "a": "<ul><li><b>Direct channel: common-knowledge (CK) news</b>, observed by all dealers and unambiguous, so it goes straight into quotes. In practice CK news is <b>rare</b>: macro announcements seldom contain unambiguous information.</li><li><b>Indirect channel: dispersed information via order flow</b>, micro-level information correlated with fundamentals (firms' sales and orders, consumer market research, banks' private research). It reaches individual dealers as <b>customer order flow</b> (private), then spreads through <b>interdealer trading</b>. This is <b>information aggregation</b>.</li></ul><p><b>Macro announcements</b> work through both, because people interpret the same release differently: about <b>⅔</b> of their effect on $/DM goes through order flow and <b>⅓</b> directly (Evans & Lyons). Macro news then explains <b>over ⅓</b> of daily depreciation variance, far more than earlier studies (Andersen et al. 2003).</p>"
  },
  {
   "id": "w8-ev05-03",
   "topics": [
    "w8"
   ],
   "src": "Evans 2005",
   "type": "open",
   "q": "Summarise the empirical evidence for micro-based exchange-rate models in Evans (2005).",
   "a": "<ul><li><b>Explanatory power:</b> daily interdealer order flow explains <b>64%</b> of the $/DM depreciation (Evans & Lyons 2002), against under 1% for macro models. This holds across currencies (Payne 2003; Froot & Ramadorai 2005).</li><li><b>Persistence:</b> daily depreciation has little serial correlation, so order flow's price impact <b>persists</b>, consistent with information rather than temporary inventory effects.</li><li><b>Customer flows:</b> a single large bank's customer flows also explain depreciation, and more so at a monthly than a daily horizon, as they become a better proxy for market-wide information.</li><li><b>Forecasting fundamentals:</b> customer order flow forecasts output, inflation and money supply <b>beyond</b> all common information, including past spot rates and the fundamentals themselves. That is direct evidence that it carries information about fundamentals.</li></ul>"
  },
  {
   "id": "w8-ev05-04",
   "topics": [
    "w8"
   ],
   "src": "Evans 2005",
   "type": "open",
   "q": "How fast is dispersed information aggregated into exchange rates, and how can this help explain the exchange-rate disconnect puzzle (Evans 2005)?",
   "a": "<p><b>Slowly.</b> The inference problem facing dealers is complex: each order is only slightly informative, and the conditions for fast aggregation are stringent (Evans & Lyons 2004a). Evidence: last month's customer flows forecast about <b>16%</b> of next month's depreciation <b>out of sample</b>, against 2–4% (in sample) for interest differentials. So it takes <b>weeks, not minutes</b>, for dispersed information to be fully reflected.</p><p><b>Disconnect (Meese–Rogoff):</b> fundamentals change before the market as a whole recognises it, so over short horizons measured fundamentals are a poor proxy for the information actually driving quotes, and the link is masked. In simulations, fundamentals explain only about <b>50%</b> of spot-rate variation at a <b>two-year</b> horizon even though aggregation takes at most four months.</p><p>It also means micro-based models forecast an order of magnitude better than usual exchange-rate models.</p>"
  },
  {
   "id": "w8-ev05-05",
   "topics": [
    "w8"
   ],
   "src": "Evans 2005",
   "type": "open",
   "q": "Does order flow cause exchange-rate changes, or could the correlation reflect feedback trading? What does Evans (2005) conclude?",
   "a": "<p><b>The worry:</b> stop-loss orders are <b>positive feedback trading</b>, where a price fall triggers customer selling. Near stop-loss clusters this can create self-reinforcing <b>price cascades</b> with causation running from quotes to order flow (Osler 2005). The daily contemporaneous correlation alone cannot tell the two directions apart.</p><p><b>Evans's answer:</b> order flow <b>forecasts</b> both future depreciation and future fundamentals, so it must be carrying dispersed information. Feedback trading of a <i>known</i> form doesn't confuse dealers, since it reflects old information; feedback of <i>unknown</i> form makes inference noisier and may be one reason information aggregation is slow.</p><p><b>Future research:</b> the FX risk premium, the efficacy of intervention, and financial contagion.</p>"
  },
  {
   "id": "w8-ly97-01",
   "topics": [
    "w8"
   ],
   "src": "Lyons 1997",
   "type": "open",
   "q": "What three features make the FX market distinctive at the microstructure level, according to Lyons (1997)?",
   "a": "<ol><li><b>Huge volume</b> that dwarfs other financial markets.</li><li><b>About 80% of trading is interdealer</b> (≈20% with customers), a much higher share than in other multiple-dealer markets such as Nasdaq or SEAQ.</li><li><b>Low transparency of order flow:</b> FX trades have no disclosure requirement (Nasdaq trades must be reported within minutes). Customer–dealer trades are unobserved by others; interdealer trades are only partly observable, mainly through brokers.</li></ol><p>Consequence: each dealer has sole knowledge of his own customer order flow, a source of <b>private information</b>, so prices aggregate information in two stages, with interdealer trading as the crucial second stage.</p>"
  },
  {
   "id": "w8-ly97-02",
   "topics": [
    "w8"
   ],
   "src": "Lyons 1997",
   "type": "open",
   "q": "Explain hot-potato trading in Lyons's (1997) model. Why doesn't price simply adjust to clear each dealer's imbalance?",
   "a": "<p><b>Setup:</b> n risk-averse dealers receive customer orders that other dealers can't see, then trade simultaneously with each other (they can't condition on market-clearing prices). Interdealer order flow drives the next period's price.</p><p><b>Hot potato:</b> an unwanted inventory position is passed from dealer to dealer, whether or not it offsets the receiving dealer's imbalance: \"the tedious task of passing undesired positions along until they happen upon a marketmaker whose inventory discrepancy they neutralize\" (Flood 1994; Burnham 1991).</p><p><b>Why price doesn't clear it:</b> quotes are public and good for large amounts, so arbitrage keeps all dealers' prices the same. A common price can absorb only the <b>average</b> imbalance; <b>idiosyncratic</b> imbalances remain and get passed around, generating volume.</p>"
  },
  {
   "id": "w8-ly97-03",
   "topics": [
    "w8"
   ],
   "src": "Lyons 1997",
   "type": "open",
   "q": "What is the main result of Lyons (1997) about hot-potato trading and the informativeness of prices? What is the \"information externality\"?",
   "a": "<p><b>Result:</b> hot-potato trading <b>reduces the information content of interdealer order flow</b>, so the next period's price is <b>less informative</b>, even if dealers behave competitively. Passing liquidity-driven inventory adds noise to order flow, and dealers extract the signal less precisely.</p><p><b>Strategic behaviour makes it worse:</b> dealers know their orders move later prices and distort their trades to profit from that.</p><p><b>Information externality:</b> dealers play two roles, risk-averse <b>speculator</b> and <b>information intermediary</b>. The speculator motive distorts the intermediation, lowering price efficiency. Higher risk aversion worsens it.</p>"
  },
  {
   "id": "w8-ly97-04",
   "topics": [
    "w8"
   ],
   "src": "Lyons 1997",
   "type": "open",
   "q": "What are the main lessons of Lyons (1997) for understanding FX trading, and how does the model differ from rational-expectations models?",
   "a": "<p><b>Institutional lessons:</b> (1) customer bases create private information at the dealer level; (2) brokered interdealer trades give the only market-wide signal of order flow; (3) since ~80% of volume is interdealer, FX models must model interdealer trading.</p><p><b>Lessons on price formation:</b> (1) trading and price adjustment happen even without news (\"hours of frenzied spot trading with no apparent change in fundamentals\"); (2) risk aversion and strategic market-making create an information externality; (3) hot-potato trading is consistent with rational optimising dealers.</p><p><b>Key difference:</b> in rational-expectations models <b>price precedes orders</b> (everyone conditions on the market-clearing price, so no leftover imbalances). In Lyons, <b>orders precede price</b>: private information reaches price only through order flow (\"strict precedence of orders\").</p>"
  },
  {
   "id": "w8-ly01-01",
   "topics": [
    "w8"
   ],
   "src": "Lyons 2001 ch. 2",
   "type": "open",
   "q": "Why do traditional macro asset models leave no role for order flow, and which assumptions must be relaxed to give it one (Lyons 2001, §2.1)?",
   "a": "<p>In asset-approach models ΔP<sub>t</sub> = f(i, m, z) + ε<sub>t</sub>, macro news is announced publicly and goes straight into price, so order flow plays no role. Private information about interest rates, money or output seems implausible (\"an enlightening conversation with the Fed chairman? Doubtful\").</p><p>But the models rest on <b>two assumptions</b>:</p><ol><li><b>All information relevant for exchange rates is publicly known.</b></li><li><b>The mapping from that information to prices is also publicly known.</b></li></ol><p><b>Relax either and order flow carries information.</b></p><ul><li><b>Relaxing (2):</b> two bank traders see the same announcement, but I don't know how you interpret it, so I watch your trade, which both moves price and teaches me something. This is uncontroversial, since there is no consensus macro model (Isard 1995: economists know very little about how equilibrium rates relate to fundamentals).</li><li><b>Relaxing (1):</b> many relevant facts aren't public, e.g. uncertainty about other investors' demand curves, endowments and preferences (Rubinstein 2000).</li></ul><p>So even if exchange rates depend only on public information, order flow can still matter.</p>"
  },
  {
   "id": "w8-ly01-02",
   "topics": [
    "w8"
   ],
   "src": "Lyons 2001 ch. 2",
   "type": "open",
   "q": "Lyons (2001, §2.2) gives four empirical methodologies showing order flow is informative. Give the specific evidence for each.",
   "a": "<ol><li><b>Persistent price effects:</b> VARs (Hasbrouck 1991) show order-flow innovations have <b>long-run</b> effects on FX prices (Evans 2001; Payne 1999). Transitory effects are \"pricing errors\"; permanent ones reflect information. Daily aggregated order flow also stays strongly related to daily price changes (Evans & Lyons 1999; Rime 2000).</li><li><b>Adverse selection in spreads:</b> dealers widen spreads to protect against better-informed counterparties they can't identify. Lyons (1995): his dealer widened the spread by about <b>one pip per $5m</b> of incoming order size. Yao (1998) finds the same; Naranjo & Nimalendran (2000) link it to unexpected central-bank intervention.</li><li><b>Volatility and trading halts:</b> French & Roll (1986) found lower NYSE volatility in weeks with Wednesday closures (order backlogs, no change in public news). In FX, Ito, Lyons & Melvin (1998) found that when Tokyo lifted its lunch-time trading ban (Dec 1994), $/yen volatility over lunch <b>doubled</b>.</li><li><b>Dealer surveys:</b> about <b>50%</b> of dealers surveyed (Cheung & Yuk-Pang) say large players have an advantage from \"better information\" and a \"large customer base\"; Goodhart (1988) and Heere (1999) report the same.</li></ol><p>That four different methods agree shows the evidence is robust.</p>"
  },
  {
   "id": "w8-ly01-03",
   "topics": [
    "w8"
   ],
   "src": "Lyons 2001 ch. 2",
   "type": "open",
   "q": "Define private information as Lyons (2001) does, distinguish its two types in the two-period model (P₀, P₁, V), and explain why Lyons emphasises the second type for FX.",
   "a": "<p><b>Definition:</b> information is private if it (1) is not known by all people and (2) produces a better price forecast than public information alone. That is broad: a dealer's privileged view of order flow counts.</p><ul><li><b>Payoff information</b> (about the terminal value V): e.g. the dealer who receives a central bank's intervention order (Peiers 1997); FX orders from real trade revealing the trade balance before official statistics.</li><li><b>Non-payoff information</b> (about interim prices P₀, P₁ via the risk premium: risk preferences, trading constraints, asset supply). E.g. dealers know their own and others' inventories better than the public (low transparency), which helps forecast <b>transitory</b> risk premia; if aggregate positions are big, it also helps forecast <b>persistent</b> risk premia.</li></ul><p><b>Why stress type 2:</b> it is especially relevant in FX; sceptics who deny private information in FX only think of type 1 (private knowledge of future interest differentials); and earlier models and empirical work neglected it.</p><p>Lyons calls both types \"fundamentals\". None of his examples needs bubbles, \"greater fools\" or irrationality.</p>"
  },
  {
   "id": "w8-ly01-04",
   "topics": [
    "w8"
   ],
   "src": "Lyons 2001 ch. 2",
   "type": "open",
   "q": "Using P₀ = E[V]/(1 + d), explain Lyons's three types of information that order flow can convey. What are the \"payoffs\" in FX, and what are \"backed-by-money expectational votes\"?",
   "a": "<ol><li><b>Payoff information</b> (numerator E[V]). In FX the payoffs are <b>future short-term interest differentials</b> (foreign minus domestic), like dividends on a stock. Examples: intervention orders revealing future rates; more importantly, each trader's own expectation E[V | Ω<sub>i</sub>] shows up in their orders, so order flow aggregates people's dispersed expectations. Orders are <b>\"backed-by-money expectational votes\"</b> that the market counts when setting price.</li><li><b>Discount-rate information: inventory effects</b> (denominator d, transitory). Risk-averse dealers need compensation for absorbing temporary supply–demand mismatches; once the position is spread to the market (within a day in FX) the effect fades: \"microstructure effects fizzle quickly\".</li><li><b>Discount-rate information: portfolio-balance effects</b> (persistent). Even after positions are spread through the whole market, the risk is undiversifiable, so a lasting risk premium (price change) is needed.</li></ol><p>Order flow is the <b>proximate determinant of price in all standard microstructure models</b>, so its causal role doesn't depend on the exact market structure.</p>"
  },
  {
   "id": "w8-ly01-05",
   "topics": [
    "w8"
   ],
   "src": "Lyons 2001 ch. 2",
   "type": "open",
   "q": "Explain the portfolio-balance effect with Lyons's IBM example, and use short- and long-run supply curves to show how the three information types differ.",
   "a": "<p><b>IBM example:</b> IBM sells $3bn of equipment in Britain, is paid in pounds, and sells them spot for dollars, permanently and unrelated to future fundamentals V. Someone must hold those pounds indefinitely. If demand for pounds is not perfectly elastic (<b>imperfect substitutability</b>), the $/£ price must fall to induce others to hold them: S = D₁(E[V], P) + D₂(IBM). It works like sterilised intervention, except that part of the public, not the central bank, forces the position on the rest.</p><p><b>Supply curves</b> (price impact of an order):</p><ul><li><b>Inventory effects only:</b> the short-run curve S<sub>SR</sub> slopes up (dealer needs a discount to absorb the order); the long-run curve S<sub>LR</sub> is <b>flat</b>, so the impact is fully temporary.</li><li><b>Plus portfolio balance:</b> S<sub>LR</sub> slopes <b>up</b>, so part of the impact is permanent, and S<sub>SR</sub> is steeper still.</li><li><b>Plus payoff information:</b> the long-run curve is steeper again, adding more permanent impact.</li></ul><p>Because transitory and persistent effects behave differently, they can be told apart empirically. And since FX order flows are enormous, <b>even nearly flat supply curves can produce large price impact</b>.</p>"
  },
  {
   "id": "w8-ly01-06",
   "topics": [
    "w8"
   ],
   "src": "Lyons 2001 ch. 2",
   "type": "open",
   "q": "Exam-style: \"There is no private information in the foreign exchange market, so order flow cannot matter for exchange rates.\" Discuss, using Lyons (2001) and the empirical evidence.",
   "a": "<p><b>Disagree.</b> Structure your answer in four steps:</p><ol><li><b>Why the claim seems plausible:</b> macro fundamentals (interest rates, money, output) are announced publicly, and in asset-approach models news goes straight into price.</li><li><b>Why it fails:</b> the models also assume everyone knows how information maps to prices, which is false (no consensus model; Isard 1995), and not all relevant information is public. Private information includes <b>non-payoff information</b>: dealers' knowledge of customer flows and inventories, risk premia, hedging demands, and differing interpretations of announcements. In the IBM example a large liquidity trade moves the rate through portfolio balance.</li><li><b>Evidence:</b> persistent price effects of order flow; adverse-selection widening of spreads (1 pip per $5m, Lyons 1995); Tokyo lunch-hour volatility doubling once trading was allowed (Ito, Lyons & Melvin 1998); dealer surveys; Evans & Lyons (2002): order flow explains ~64% of daily DM/$ changes vs &lt;1% for macro variables; financial institutions' orders have a larger price impact than corporations'.</li><li><b>Interpretation:</b> order flow aggregates dispersed information (Hayek 1945), as \"backed-by-money expectational votes\". It complements fundamentals rather than replacing them; inventory effects are temporary, while payoff and portfolio-balance effects persist.</li></ol>"
  }
 ]
};
