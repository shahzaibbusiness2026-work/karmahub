# AccoMarket — Payment Setup

Checkout currently **simulates** payment locally: card, crypto and PayPal all
record an order and unlock the delivery vault without charging anything.
To take real payments, add your own keys in Vercel. **Never commit real keys
to the repo** — put them in Vercel → Project → Settings → Environment Variables.

## 1. Stripe (cards)

1. Create / open your account at https://dashboard.stripe.com
2. Get your keys: Developers → API keys
   - Publishable key → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - Secret key → `STRIPE_SECRET_KEY`
3. In Vercel, add both variables (Production + Preview).
4. In code, replace the demo card form in `src/app/checkout/page.tsx` with a
   Stripe Payment Element / Checkout Session that calls a server route using
   `STRIPE_SECRET_KEY`. Until then, card payments stay in demo mode.

## 2. PayPal

1. Create / open your account at https://developer.paypal.com
2. Apps & Credentials → create an app → copy the Client ID
   - Client ID → `NEXT_PUBLIC_PAYPAL_CLIENT_ID`
3. In Vercel, add the variable (Production + Preview).
4. In code, replace the PayPal placeholder in `src/app/checkout/page.tsx`
   with the PayPal JS SDK (`@paypal/react-paypal-js`) using that Client ID.
   Until then, PayPal stays in demo mode.

## 3. Crypto (USDT / USDC / BTC / ETH)

Crypto checkout shows a deposit escrow address in
`src/app/checkout/page.tsx`. Replace the placeholder address with your own
wallet address per network (TRC20 / ERC20 / Polygon / Arbitrum) and add
server-side confirmation checking before releasing escrow.

## 4. Local development

```bash
cp .env.example .env.local
# fill in the values above, then:
npm install
npm run dev
```

## 5. Escrow flow (already in the UI)

Payment is held in escrow until the buyer confirms receipt. If the buyer
does not confirm within 3 days and there is no dispute, receipt
auto-confirms. Every order includes 15-day insurance and a 48-hour
inspection window — mismatched credentials are refunded automatically.
