# TradeDesk Risk Calculator

Offline USD position sizing for educational use. Open index.html in a modern browser.
No installation, external libraries, tracking, broker access or account required.

1. Select Long or Short and enter balance, risk percentage and price levels.
2. Enter round-trip costs per lot. Set the tick size, USD tick value for one lot, minimum lots and lot increment from your broker.
3. Review the size, stop distance and projected net results. Prices must be multiples of the tick size.

For example, a $10,000 balance at 1% risk gives a $100 budget. With a 500-tick stop at $1 per tick per lot and zero fees, the size is 0.20 lots. With $7 fees per lot and a 0.01 increment, the size drops to 0.19.

The engine uses fixed-point BigInt arithmetic with up to eight decimal places. It selects the largest minimum-plus-increments size within the budget. Loss display rounds up to cents, budget and profit round down. The model assumes positive prices, constant tick value, linear fees and exact fills. It does not check available margin, maximum volume, spread, financing, FX changes or slippage. Actual losses may exceed estimates.

Run tests with Node.js 18+ using `node test.cjs`. For contributions, include a reproducible example and a regression test. MIT licensed.
