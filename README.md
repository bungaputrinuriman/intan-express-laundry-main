# ekatalog-faraway

Storefront template for **fashion / mini-ecommerce** (UMKM catalog). Customers browse a catalog
grid, add items, and check out via **manual bank transfer + WhatsApp confirmation** — no payment
gateway. After transferring, the customer taps a WhatsApp button that opens a pre-filled order message.

## What an intern usually edits

| Goal                     | File                                            |
| ------------------------ | ----------------------------------------------- |
| Brand / WhatsApp / bank  | [config/site.config.ts](config/site.config.ts)  |
| Catalog products         | [data/products.ts](data/products.ts)            |
| Sections / layout        | [components/](components/)                       |
| Storefront features      | [features/](features/)                           |

You normally do **not** touch `app/admin/*`, `middleware.ts`, or the cart logic in `lib/`.

## Routes

- `/` — catalog grid (home)
- `/cart` — keranjang
- `/checkout` — total + bank transfer info + WhatsApp confirmation button
- `/admin` — CMS admin (provided by `@linkusaha/cms`)

## Run

```bash
pnpm --filter ekatalog-faraway dev   # http://localhost:3002
```
