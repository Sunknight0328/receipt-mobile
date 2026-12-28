# Receipt Pantry

An Expo and React Native prototype for turning a grocery receipt into a temporary inventory. The user reviews every line before adding it. Marking an item **Used** removes it and updates the value of the remaining groceries.

## Try the review flow

1. Open **Add via receipt**. The sample has three grocery lines worth £3.60.
2. Change the total to £3.50. The app shows the discrepancy and disables confirmation.
3. Correct the total, confirm, then mark the milk as used. The remaining value is £2.20.

The [parser](lib/receipt.ts) accepts one name and a GBP line price with two decimal places per row. It keeps repeated items separate and adds integer pence to avoid floating-point rounding. An optional `Total` line checks the sum. Use final item prices only. Taxes, discounts, payment lines and quantity calculations are outside the input format.

## Run locally

Use Node.js 24, npm and an Android or iOS environment compatible with Expo SDK 54. The native-only lockfile includes optional web peer dependencies, so use the installation flag below.

```sh
npm ci --legacy-peer-deps
npm run typecheck
npm test
npm start
```

The [four parser tests](tests/receipt.test.mjs) can also run without installing dependencies via `node --experimental-strip-types --test tests/receipt.test.mjs`.

## Scope

This portfolio edition extends an early Expo Router scaffold. AI assistance was used to implement the text parser, review flow, in-memory state, tests and documentation. Receipt text stays in the running app. Reloading clears the list. There is no image OCR, account system or persistent storage.
